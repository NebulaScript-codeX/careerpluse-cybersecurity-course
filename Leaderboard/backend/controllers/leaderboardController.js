import { XPTransaction } from '../../../backend/src/models/XPTransaction.js';
import { StudentProfile } from '../../../backend/src/models/StudentProfile.js';
import { StudentAchievement } from '../../../backend/src/models/StudentAchievement.js';

function getPeriodStart(period) {
  const now = new Date();
  if (period === 'weekly') {
    const day = now.getUTCDay(); // 0 = Sun, 1 = Mon
    const diff = day === 0 ? 6 : day - 1;
    const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - diff, 0, 0, 0));
    return start;
  }
  if (period === 'monthly') {
    return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1, 0, 0, 0));
  }
  return null;
}

export async function getLeaderboard(req, res) {
  try {
    const studentId = req.user.studentId;
    const period = ['weekly', 'monthly', 'allTime'].includes(req.query.period)
      ? req.query.period
      : 'allTime';
    const search = String(req.query.search || '').trim().toLowerCase();
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(5, Number(req.query.limit) || 20));

    const start = getPeriodStart(period);
    const matchStage = start ? { createdAt: { $gte: start } } : {};

    const agg = await XPTransaction.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$studentId',
          xp: { $sum: '$amount' },
          lastTxAt: { $max: '$createdAt' },
        },
      },
      { $sort: { xp: -1, lastTxAt: 1, _id: 1 } },
    ]);

    const studentIds = agg.map((a) => a._id);
    const [profiles, achCounts] = await Promise.all([
      StudentProfile.find({ studentId: { $in: studentIds } })
        .select('studentId fullName')
        .lean(),
      StudentAchievement.aggregate([
        { $match: { studentId: { $in: studentIds } } },
        { $group: { _id: '$studentId', count: { $sum: 1 } } },
      ]),
    ]);

    const profileMap = new Map(profiles.map((p) => [p.studentId, p.fullName]));
    const achMap = new Map(achCounts.map((a) => [a._id, a.count]));

    const allRanked = agg.map((row, idx) => ({
      rank: idx + 1,
      studentId: row._id,
      name: profileMap.get(row._id) || row._id,
      xp: row.xp,
      level: Math.floor(row.xp / 500) + 1,
      achievements: achMap.get(row._id) || 0,
      isCurrentUser: row._id === studentId,
    }));

    const myEntry = allRanked.find((r) => r.isCurrentUser) || null;
    const nextAbove = myEntry && myEntry.rank > 1 ? allRanked[myEntry.rank - 2] : null;
    const xpToNextRank = nextAbove ? Math.max(0, nextAbove.xp - myEntry.xp) : 0;

    const filtered = search
      ? allRanked.filter((r) => r.name.toLowerCase().includes(search))
      : allRanked;

    const total = filtered.length;
    const paginated = filtered.slice((page - 1) * limit, page * limit);

    res.json({
      period,
      totalRankedStudents: allRanked.length,
      podium: allRanked.slice(0, 3),
      rankings: paginated,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
      currentUser: myEntry
        ? {
            ...myEntry,
            xpToNextRank,
          }
        : {
            rank: null,
            studentId,
            xp: 0,
            level: 1,
            achievements: 0,
            xpToNextRank: allRanked.length ? allRanked[allRanked.length - 1].xp : 0,
          },
    });
  } catch (err) {
    console.error('getLeaderboard error:', err);
    res.status(500).json({ error: 'Failed to load leaderboard.' });
  }
}
