import { CtfChallenge } from '../../../backend/src/models/CtfChallenge.js';
import { CtfProgress } from '../../../backend/src/models/CtfProgress.js';
import { CtfSubmission } from '../../../backend/src/models/CtfSubmission.js';
import { StudentProfile } from '../../../backend/src/models/StudentProfile.js';

export async function listCtfChallenges(req, res) {
  try {
    const studentId = req.user.studentId;
    const [challenges, progresses, solveCountsAgg, allStudentTotals] = await Promise.all([
      CtfChallenge.find({}).sort({ challengeId: 1 }).lean(),
      CtfProgress.find({ studentId }).lean(),
      CtfProgress.aggregate([
        { $match: { solved: true } },
        { $group: { _id: '$challengeId', count: { $sum: 1 } } },
      ]),
      CtfProgress.aggregate([
        { $group: { _id: '$studentId', totalPoints: { $sum: '$pointsEarned' } } },
        { $sort: { totalPoints: -1 } },
      ]),
    ]);

    const progressMap = new Map(progresses.map((p) => [p.challengeId, p]));
    const solveCountMap = new Map(solveCountsAgg.map((s) => [s._id, s.count]));
    const rankIndex = allStudentTotals.findIndex((s) => s._id === studentId);
    const studentRank = rankIndex >= 0 ? rankIndex + 1 : null;

    const enriched = challenges.map((ch) => {
      const p = progressMap.get(ch.challengeId);
      const unlockedSet = new Set(p?.unlockedHints || []);
      return {
        challengeId: ch.challengeId,
        title: ch.title,
        category: ch.category,
        difficulty: ch.difficulty,
        description: ch.description,
        instructions: ch.instructions,
        points: ch.points,
        xpReward: ch.xpReward,
        flagFormat: ch.flagFormat,
        files: (ch.files || []).map((f) => ({
          fileName: f.fileName,
          description: f.description,
          content: f.content,
        })),
        solveCount: solveCountMap.get(ch.challengeId) || 0,
        hints: (ch.hints || []).map((h) => ({
          hintId: h.hintId,
          penaltyPoints: h.penaltyPoints,
          unlocked: unlockedSet.has(h.hintId),
          text: unlockedSet.has(h.hintId) ? h.text : null,
        })),
        solved: Boolean(p?.solved),
        solvedAt: p?.solvedAt || null,
        attempts: p?.attempts || 0,
        pointsEarned: p?.pointsEarned || 0,
        xpEarned: p?.xpEarned || 0,
      };
    });

    const totalPoints = progresses.reduce((sum, p) => sum + (p.pointsEarned || 0), 0);
    const totalXp = progresses.reduce((sum, p) => sum + (p.xpEarned || 0), 0);
    const solvedCount = progresses.filter((p) => p.solved).length;

    const now = new Date();
    const endOfMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1, 0, 0, 0));

    res.json({
      challenges: enriched,
      tournament: {
        title: 'CareerPlus Monthly CTF Championship',
        description: 'Solve real-world security challenges, earn XP, and climb the live cohort scoreboard.',
        endsAt: endOfMonth.toISOString(),
      },
      stats: {
        totalChallenges: challenges.length,
        solvedCount,
        remainingCount: Math.max(0, challenges.length - solvedCount),
        totalPoints,
        totalXp,
        studentRank,
        totalParticipants: allStudentTotals.length,
      },
    });
  } catch (err) {
    console.error('listCtfChallenges error:', err);
    res.status(500).json({ error: 'Failed to load CTF challenges.' });
  }
}

export async function submitCtfFlag(req, res) {
  try {
    const { challengeId } = req.params;
    const studentId = req.user.studentId;
    const rawFlag = typeof req.body?.flag === 'string' ? req.body.flag.trim() : '';

    if (!rawFlag) {
      return res.status(400).json({ error: 'Flag cannot be empty.' });
    }

    const challenge = await CtfChallenge.findOne({ challengeId }).select('+flag').lean();
    if (!challenge) {
      return res.status(404).json({ error: 'Challenge not found.' });
    }

    let progress = await CtfProgress.findOne({ studentId, challengeId });
    if (progress?.solved) {
      return res.status(409).json({
        error: 'Challenge already solved. Duplicate points cannot be awarded.',
        solved: true,
      });
    }

    if (challenge.maxAttempts > 0 && (progress?.attempts || 0) >= challenge.maxAttempts) {
      return res.status(429).json({ error: 'Maximum attempt limit reached for this challenge.' });
    }

    const isCorrect = challenge.caseSensitive
      ? rawFlag === challenge.flag
      : rawFlag.toLowerCase() === challenge.flag.toLowerCase();

    if (!progress) {
      progress = new CtfProgress({ studentId, challengeId });
    }
    progress.attempts += 1;

    let pointsAwarded = 0;
    let xpAwarded = 0;

    if (isCorrect) {
      const unlockedSet = new Set(progress.unlockedHints || []);
      const penalty = (challenge.hints || [])
        .filter((h) => unlockedSet.has(h.hintId))
        .reduce((sum, h) => sum + (h.penaltyPoints || 0), 0);

      pointsAwarded = Math.max(10, challenge.points - penalty);
      xpAwarded = challenge.xpReward;
      progress.solved = true;
      progress.solvedAt = new Date();
      progress.pointsEarned = pointsAwarded;
      progress.xpEarned = xpAwarded;
    }

    await Promise.all([
      progress.save(),
      CtfSubmission.create({
        studentId,
        challengeId,
        submittedFlag: isCorrect ? '[REDACTED_CORRECT]' : rawFlag,
        isCorrect,
        pointsAwarded,
      }),
    ]);

    if (!isCorrect) {
      return res.status(400).json({
        correct: false,
        error: 'Incorrect flag. Try again!',
        attempts: progress.attempts,
      });
    }

    res.json({
      correct: true,
      pointsAwarded,
      xpAwarded,
      attempts: progress.attempts,
      message: `Correct flag! +${pointsAwarded} pts (+${xpAwarded} XP)`,
    });
  } catch (err) {
    console.error('submitCtfFlag error:', err);
    res.status(500).json({ error: 'Failed to validate flag.' });
  }
}

export async function unlockCtfHint(req, res) {
  try {
    const { challengeId, hintId } = req.params;
    const studentId = req.user.studentId;

    const challenge = await CtfChallenge.findOne({ challengeId }).lean();
    if (!challenge) {
      return res.status(404).json({ error: 'Challenge not found.' });
    }

    const hint = (challenge.hints || []).find((h) => h.hintId === hintId);
    if (!hint) {
      return res.status(404).json({ error: 'Hint not found.' });
    }

    const progress = await CtfProgress.findOneAndUpdate(
      { studentId, challengeId },
      { $addToSet: { unlockedHints: hintId } },
      { upsert: true, new: true }
    );

    res.json({
      hintId: hint.hintId,
      text: hint.text,
      penaltyPoints: hint.penaltyPoints,
      unlockedHints: progress.unlockedHints,
    });
  } catch (err) {
    console.error('unlockCtfHint error:', err);
    res.status(500).json({ error: 'Failed to unlock hint.' });
  }
}

export async function downloadCtfFile(req, res) {
  try {
    const { challengeId, fileName } = req.params;
    const challenge = await CtfChallenge.findOne({ challengeId }).lean();
    if (!challenge) {
      return res.status(404).json({ error: 'Challenge not found.' });
    }

    const file = (challenge.files || []).find((f) => f.fileName === fileName);
    if (!file) {
      return res.status(404).json({ error: 'Challenge file not found.' });
    }

    res.setHeader('Content-Disposition', `attachment; filename="${file.fileName}"`);
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(file.content);
  } catch (err) {
    console.error('downloadCtfFile error:', err);
    res.status(500).json({ error: 'Failed to download challenge file.' });
  }
}

export async function getCtfLeaderboard(req, res) {
  try {
    const agg = await CtfProgress.aggregate([
      {
        $group: {
          _id: '$studentId',
          totalPoints: { $sum: '$pointsEarned' },
          totalXp: { $sum: '$xpEarned' },
          solvedCount: {
            $sum: { $cond: [{ $eq: ['$solved', true] }, 1, 0] },
          },
        },
      },
      { $sort: { totalPoints: -1, solvedCount: -1 } },
      { $limit: 25 },
    ]);

    const studentIds = agg.map((a) => a._id);
    const profiles = await StudentProfile.find({ studentId: { $in: studentIds } })
      .select('studentId fullName')
      .lean();
    const profileMap = new Map(profiles.map((p) => [p.studentId, p.fullName]));

    const leaderboard = agg.map((row, idx) => ({
      rank: idx + 1,
      studentId: row._id,
      name: profileMap.get(row._id) || row._id,
      totalPoints: row.totalPoints,
      totalXp: row.totalXp,
      solvedCount: row.solvedCount,
    }));

    res.json({ leaderboard });
  } catch (err) {
    console.error('getCtfLeaderboard error:', err);
    res.status(500).json({ error: 'Failed to load CTF leaderboard.' });
  }
}
