import { Achievement } from '../models/Achievement.js';
import { StudentAchievement } from '../models/StudentAchievement.js';
import { XPTransaction } from '../models/XPTransaction.js';
import { StreakRecord } from '../models/StreakRecord.js';
import { LessonProgress } from '../models/LessonProgress.js';
import { Course } from '../models/Course.js';
import { User } from '../models/User.js';
import { InvestigationProgress } from '../../../Investigation/backend/models/InvestigationProgress.js';
import { CtfProgress } from '../models/CtfProgress.js';
import { ToolActivity } from '../../../SecurityTools/backend/models/ToolActivity.js';
import { StudentProject } from '../../../Projects/backend/models/StudentProject.js';

export async function getStudentMetrics(studentId) {
  const [
    lessonsCompleted,
    investigationsCompleted,
    ctfSolved,
    toolAct,
    projectsStarted,
    projectsSubmitted,
    streak,
  ] = await Promise.all([
    LessonProgress.countDocuments({ studentId, completed: true }),
    InvestigationProgress.countDocuments({ studentId, status: 'completed' }),
    CtfProgress.countDocuments({ studentId, solved: true }),
    ToolActivity.findOne({ studentId }).lean(),
    StudentProject.countDocuments({ studentId }),
    StudentProject.countDocuments({
      studentId,
      status: { $in: ['submitted', 'under_review', 'approved'] },
    }),
    StreakRecord.findOne({ studentId }).lean(),
  ]);

  return {
    lessons_completed: lessonsCompleted,
    investigations_completed: investigationsCompleted,
    ctf_solved: ctfSolved,
    tools_used: toolAct?.recentTools?.length || 0,
    tool_exercises_completed: toolAct?.completedExercises?.length || 0,
    projects_started: projectsStarted,
    projects_submitted: projectsSubmitted,
    streak_current: streak?.currentStreak || 0,
    streak_longest: streak?.longestStreak || 0,
  };
}

export async function updateStudentStreak(studentId) {
  const streak = await StreakRecord.findOne({ studentId });
  if (!streak) return null;

  const todayStr = new Date().toISOString().slice(0, 10);
  const lastStr = streak.lastActiveDate
    ? new Date(streak.lastActiveDate).toISOString().slice(0, 10)
    : null;

  if (lastStr === todayStr) return streak;

  const yesterday = new Date();
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  const yesterdayStr = yesterday.toISOString().slice(0, 10);

  if (lastStr === yesterdayStr) {
    streak.currentStreak += 1;
  } else {
    streak.currentStreak = 1;
  }
  if (streak.currentStreak > streak.longestStreak) {
    streak.longestStreak = streak.currentStreak;
  }
  streak.lastActiveDate = new Date();
  await streak.save();
  return streak;
}

export async function evaluateAndUnlockAchievements(studentId) {
  const [metrics, definitions, existingUnlocks, user, course] = await Promise.all([
    getStudentMetrics(studentId),
    Achievement.find({ active: true }).lean(),
    StudentAchievement.find({ studentId }).lean(),
    User.findOne({ studentId }).select('_id').lean(),
    Course.findOne({}).select('_id').lean(),
  ]);

  if (!user) return { newlyUnlocked: [], metrics };

  const unlockedSet = new Set(existingUnlocks.map((u) => String(u.achievementId)));
  const newlyUnlocked = [];

  for (const def of definitions) {
    const current = metrics[def.metricKey] ?? 0;
    if (current >= def.targetCount && !unlockedSet.has(String(def._id))) {
      try {
        await StudentAchievement.create({
          userId: user._id,
          studentId,
          achievementId: def._id,
          unlockedAt: new Date(),
        });

        if (course && def.xpReward > 0) {
          await XPTransaction.findOneAndUpdate(
            { studentId, sourceType: 'achievement', sourceId: def.code },
            {
              $setOnInsert: {
                userId: user._id,
                studentId,
                courseId: course._id,
                sourceType: 'achievement',
                sourceId: def.code,
                amount: def.xpReward,
                description: `Achievement unlocked: ${def.title}`,
              },
            },
            { upsert: true }
          );
        }

        newlyUnlocked.push(def);
      } catch (err) {
        // Ignore duplicate key race conditions
        if (err.code !== 11000) console.error('Achievement unlock error:', err);
      }
    }
  }

  return { newlyUnlocked, metrics };
}
