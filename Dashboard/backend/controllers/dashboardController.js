import { XPTransaction } from '../../../backend/src/models/XPTransaction.js';
import { StreakRecord } from '../../../backend/src/models/StreakRecord.js';
import { LessonProgress } from '../../../backend/src/models/LessonProgress.js';
import { Module } from '../../../backend/src/models/Module.js';
import { Lesson } from '../../../backend/src/models/Lesson.js';
import { Course } from '../../../backend/src/models/Course.js';
import { User } from '../../../backend/src/models/User.js';
import { StudentAchievement } from '../../../backend/src/models/StudentAchievement.js';
import { InvestigationProgress } from '../../../Investigation/backend/models/InvestigationProgress.js';
import { InvestigationCase } from '../../../Investigation/backend/models/InvestigationCase.js';
import { CtfProgress } from '../../../backend/src/models/CtfProgress.js';
import { CtfChallenge } from '../../../backend/src/models/CtfChallenge.js';
import { StudentProject } from '../../../Projects/backend/models/StudentProject.js';
import { Project } from '../../../Projects/backend/models/Project.js';

export async function getDashboardSummary(req, res) {
  try {
    const studentId = req.user.studentId;
    const todayStr = new Date().toISOString().slice(0, 10);

    const [
      xpRows,
      streak,
      completedLessons,
      totalLessons,
      totalModules,
      invCompleted,
      invTotal,
      ctfSolved,
      ctfTotal,
      projCompleted,
      projTotal,
      recentUnlocks,
      dailyQuestTx,
    ] = await Promise.all([
      XPTransaction.find({ studentId }).sort({ createdAt: -1 }).lean(),
      StreakRecord.findOne({ studentId }).lean(),
      LessonProgress.countDocuments({ studentId, completed: true }),
      Lesson.countDocuments({}),
      Module.countDocuments({}),
      InvestigationProgress.countDocuments({ studentId, status: 'completed' }),
      InvestigationCase.countDocuments({}),
      CtfProgress.countDocuments({ studentId, solved: true }),
      CtfChallenge.countDocuments({}),
      StudentProject.countDocuments({ studentId, status: { $in: ['submitted', 'approved'] } }),
      Project.countDocuments({ published: true }),
      StudentAchievement.find({ studentId })
        .populate('achievementId')
        .sort({ unlockedAt: -1 })
        .limit(4)
        .lean(),
      XPTransaction.findOne({
        studentId,
        sourceType: 'daily_quest',
        sourceId: `QUEST-${todayStr}`,
      }).lean(),
    ]);

    const totalXp = xpRows.reduce((sum, x) => sum + (x.amount || 0), 0);
    const currentLevel = Math.floor(totalXp / 500) + 1;
    const nextLevelXp = currentLevel * 500;
    const xpInLevel = totalXp % 500;

    const recentActivity = xpRows.slice(0, 6).map((x) => ({
      id: String(x._id),
      type: x.sourceType,
      title: x.description || `${x.sourceType} completed`,
      xp: x.amount,
      timestamp: x.createdAt,
    }));

    const achievements = recentUnlocks
      .filter((u) => u.achievementId)
      .map((u) => ({
        code: u.achievementId.code,
        title: u.achievementId.title,
        description: u.achievementId.description,
        xpReward: u.achievementId.xpReward,
        unlockedAt: u.unlockedAt,
      }));

    res.json({
      xp: {
        totalXp,
        currentLevel,
        nextLevelXp,
        xpInLevel,
      },
      streak: {
        currentStreak: streak?.currentStreak || 0,
        longestStreak: streak?.longestStreak || 0,
        streakFreezeAvailable: streak?.streakFreezeAvailable ?? 1,
        lastActiveDate: streak?.lastActiveDate || null,
      },
      course: {
        completedLessons,
        totalLessons,
        totalModules,
        completionPct: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
      },
      modules: {
        investigations: { completed: invCompleted, total: invTotal },
        ctf: { solved: ctfSolved, total: ctfTotal },
        projects: { completed: projCompleted, total: projTotal },
      },
      dailyQuest: {
        questId: `QUEST-${todayStr}`,
        title: 'Daily Security Practice',
        description: 'Complete at least 1 lesson, lab, investigation, or CTF challenge today.',
        xpReward: 50,
        claimed: Boolean(dailyQuestTx),
      },
      recentActivity,
      achievements,
    });
  } catch (err) {
    console.error('getDashboardSummary error:', err);
    res.status(500).json({ error: 'Failed to load dashboard summary.' });
  }
}

export async function claimDailyQuest(req, res) {
  try {
    const studentId = req.user.studentId;
    const todayStr = new Date().toISOString().slice(0, 10);
    const questId = `QUEST-${todayStr}`;

    const existing = await XPTransaction.findOne({
      studentId,
      sourceType: 'daily_quest',
      sourceId: questId,
    }).lean();

    if (existing) {
      return res.status(409).json({ error: 'Daily quest already claimed today.' });
    }

    const [user, course] = await Promise.all([
      User.findOne({ studentId }).select('_id').lean(),
      Course.findOne({}).select('_id').lean(),
    ]);

    if (!user || !course) {
      return res.status(404).json({ error: 'Student or course not found.' });
    }

    await XPTransaction.create({
      userId: user._id,
      studentId,
      courseId: course._id,
      sourceType: 'daily_quest',
      sourceId: questId,
      amount: 50,
      description: 'Daily Quest Reward',
    });

    res.json({ ok: true, xpAwarded: 50 });
  } catch (err) {
    console.error('claimDailyQuest error:', err);
    res.status(500).json({ error: 'Failed to claim daily quest.' });
  }
}

export async function useStreakFreeze(req, res) {
  try {
    const studentId = req.user.studentId;
    const streak = await StreakRecord.findOne({ studentId });
    if (!streak || streak.streakFreezeAvailable <= 0) {
      return res.status(400).json({ error: 'No streak freezes available.' });
    }
    streak.streakFreezeAvailable -= 1;
    await streak.save();
    res.json({ streakFreezeAvailable: streak.streakFreezeAvailable });
  } catch (err) {
    console.error('useStreakFreeze error:', err);
    res.status(500).json({ error: 'Failed to use streak freeze.' });
  }
}
