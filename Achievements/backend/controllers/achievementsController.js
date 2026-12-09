import { Achievement } from '../../../backend/src/models/Achievement.js';
import { StudentAchievement } from '../../../backend/src/models/StudentAchievement.js';
import { XPTransaction } from '../../../backend/src/models/XPTransaction.js';
import { StreakRecord } from '../../../backend/src/models/StreakRecord.js';
import { evaluateAndUnlockAchievements } from '../../../backend/src/services/achievementEngine.js';

export async function getStudentAchievements(req, res) {
  try {
    const studentId = req.user.studentId;

    // Reconcile & evaluate all achievements from real DB activity
    const { newlyUnlocked, metrics } = await evaluateAndUnlockAchievements(studentId);

    const [definitions, unlocks, xpRows, streak] = await Promise.all([
      Achievement.find({ active: true }).sort({ category: 1, targetCount: 1 }).lean(),
      StudentAchievement.find({ studentId }).sort({ unlockedAt: -1 }).lean(),
      XPTransaction.find({ studentId }).lean(),
      StreakRecord.findOne({ studentId }).lean(),
    ]);

    const unlockMap = new Map(unlocks.map((u) => [String(u.achievementId), u]));
    const totalXp = xpRows.reduce((sum, x) => sum + (x.amount || 0), 0);
    const currentLevel = Math.floor(totalXp / 500) + 1;

    const achievements = definitions.map((def) => {
      const u = unlockMap.get(String(def._id));
      const rawCurrent = metrics[def.metricKey] ?? 0;
      const currentProgress = u ? def.targetCount : Math.min(def.targetCount, rawCurrent);
      const progressPct =
        def.targetCount > 0 ? Math.round((currentProgress / def.targetCount) * 100) : 0;

      return {
        ...def,
        unlocked: Boolean(u),
        unlockedAt: u?.unlockedAt || null,
        currentProgress,
        progressPct,
      };
    });

    const unlockedList = achievements.filter((a) => a.unlocked);
    const recentUnlocks = [...unlockedList]
      .sort((a, b) => new Date(b.unlockedAt) - new Date(a.unlockedAt))
      .slice(0, 6);

    const featured = recentUnlocks[0] || null;
    const totalAchievements = achievements.length;
    const unlockedCount = unlockedList.length;

    res.json({
      overview: {
        totalAchievements,
        unlockedCount,
        lockedCount: Math.max(0, totalAchievements - unlockedCount),
        completionPct:
          totalAchievements > 0 ? Math.round((unlockedCount / totalAchievements) * 100) : 0,
        totalXp,
        currentLevel,
        achievementPoints: unlockedList.reduce((sum, a) => sum + (a.xpReward || 0), 0),
        currentStreak: streak?.currentStreak || 0,
        longestStreak: streak?.longestStreak || 0,
      },
      featured,
      recentUnlocks,
      newlyUnlocked,
      achievements,
    });
  } catch (err) {
    console.error('getStudentAchievements error:', err);
    res.status(500).json({ error: 'Failed to load achievements.' });
  }
}
