import { Course } from '../models/Course.js';
import { CourseProgress } from '../models/CourseProgress.js';
import { LessonProgress } from '../models/LessonProgress.js';
import { XPTransaction } from '../models/XPTransaction.js';
import { StreakRecord } from '../models/StreakRecord.js';
import { ActivityLog } from '../models/ActivityLog.js';

const TOTAL_MODULES = 23;
const MODULE_01_LESSON_IDS = [
  'cs-m01-l01',
  'cs-m01-l02',
  'cs-m01-l03',
  'cs-m01-l04',
  'cs-m01-l05',
];

function computeLevel(xp) {
  if (xp >= 1500) return 'Cyber Defender';
  if (xp >= 700) return 'Security Analyst';
  if (xp >= 300) return 'Junior Apprentice';
  return 'Cyber Initiate';
}

export async function recalculateTotalXp(studentId, courseSlug = 'cybersecurity') {
  const agg = await XPTransaction.aggregate([
    { $match: { studentId } },
    { $group: { _id: null, total: { $sum: '$amount' } } },
  ]);
  const authoritativeTotal = agg[0]?.total || 0;
  await CourseProgress.updateOne(
    { studentId, courseSlug },
    { $set: { totalXp: authoritativeTotal } }
  );
  return authoritativeTotal;
}

export async function getStudentProgress(studentId, courseSlug = 'cybersecurity') {
  const progress = await CourseProgress.findOne({ studentId, courseSlug }).lean();
  if (!progress) return null;

  const streak = await StreakRecord.findOne({ studentId }).lean();
  return {
    ...progress,
    xp: progress.totalXp || 0,
    level: computeLevel(progress.totalXp || 0),
    learningStreak: streak?.currentStreak || 0,
  };
}

export async function recordLessonVisit(
  studentId,
  { courseId: courseSlug = 'cybersecurity', moduleId = '01', lessonId = 'cs-m01-l01' }
) {
  const progress = await CourseProgress.findOneAndUpdate(
    { studentId, courseSlug },
    {
      $set: {
        currentModule: moduleId,
        currentLesson: lessonId,
        lastActivity: new Date(),
        overallLearningStatus: 'In Progress',
      },
    },
    { new: true }
  ).lean();

  if (!progress) return null;

  await LessonProgress.findOneAndUpdate(
    { studentId, lessonSlug: lessonId },
    {
      $setOnInsert: {
        userId: progress.userId,
        studentId,
        courseId: progress.courseId,
        moduleSlug: `cybersecurity-module-${moduleId}`,
        lessonSlug: lessonId,
        status: 'started',
      },
      $set: { lastAccessedAt: new Date() },
    },
    { upsert: true }
  );

  return getStudentProgress(studentId, courseSlug);
}

export async function completeLesson(
  studentId,
  {
    courseId: courseSlug = 'cybersecurity',
    moduleId = '01',
    lessonId,
    xpEarned = 150,
    quizScore = null,
    minutesSpent = 20,
  }
) {
  const progress = await CourseProgress.findOne({ studentId, courseSlug });
  if (!progress) {
    const err = new Error('Enrollment not found.');
    err.status = 404;
    throw err;
  }

  const isM24 = moduleId === '24' || (lessonId && lessonId.startsWith('cs-m24-'));
  const effectiveXp = isM24 ? 0 : Math.max(0, Number(xpEarned) || 0);

  const alreadyCompleted = progress.completedLessons.includes(lessonId);
  if (!alreadyCompleted && lessonId && !isM24) {
    progress.completedLessons.push(lessonId);
    progress.learningMinutes += minutesSpent;

    if (effectiveXp > 0) {
      await XPTransaction.findOneAndUpdate(
        { studentId, sourceType: 'lesson', sourceId: lessonId },
        {
          $setOnInsert: {
            userId: progress.userId,
            studentId,
            courseId: progress.courseId,
            sourceType: 'lesson',
            sourceId: lessonId,
            amount: effectiveXp,
            description: `Completed lesson ${lessonId}`,
          },
        },
        { upsert: true }
      );
    }

    await ActivityLog.create({
      userId: progress.userId,
      studentId,
      courseId: progress.courseId,
      activityType: 'lesson_completed',
      title: `Completed lesson ${lessonId}`,
      metadata: { xpEarned: effectiveXp, moduleId },
    });
  }

  let nextModule = moduleId;
  if (
    moduleId === '01' &&
    MODULE_01_LESSON_IDS.every((id) => progress.completedLessons.includes(id))
  ) {
    if (!progress.completedModules.includes('01')) {
      progress.completedModules.push('01');
    }
    nextModule = '02';
  }

  progress.overallProgress = Math.min(
    100,
    Math.round((progress.completedLessons.length / (TOTAL_MODULES * 5)) * 100)
  );
  progress.currentModule = nextModule;
  progress.currentLesson = lessonId;
  progress.lastActivity = new Date();
  progress.overallLearningStatus =
    progress.overallProgress >= 100 ? 'Completed' : 'In Progress';

  await progress.save();
  progress.totalXp = await recalculateTotalXp(studentId, courseSlug);

  await LessonProgress.findOneAndUpdate(
    { studentId, lessonSlug: lessonId },
    {
      $set: {
        status: 'completed',
        quizScore,
        completedAt: new Date(),
        lastAccessedAt: new Date(),
      },
    },
    { upsert: true }
  );

  return getStudentProgress(studentId, courseSlug);
}

export async function updateStudyPlan(
  studentId,
  { courseId: courseSlug = 'cybersecurity', dailyCommitment, weeklyPace }
) {
  const progress = await CourseProgress.findOneAndUpdate(
    { studentId, courseSlug },
    {
      $set: {
        'studyPlan.dailyCommitment': dailyCommitment || '20 min',
        'studyPlan.weeklyPace': weeklyPace || 'Steady',
        lastActivity: new Date(),
      },
    },
    { new: true }
  );

  if (!progress) {
    const err = new Error('Enrollment not found.');
    err.status = 404;
    throw err;
  }

  return getStudentProgress(studentId, courseSlug);
}


export async function getLabProgress(studentId, courseSlug = 'cybersecurity') {
  const progress = await CourseProgress.findOne({ studentId, courseSlug }).lean();
  if (!progress) {
    return {
      solvedLabs: [],
      attemptedLabs: [],
      currentLabId: null,
      unlockedHints: {},
      submissions: [],
      totalLabXp: 0,
    };
  }
  return (
    progress.labProgress || {
      solvedLabs: [],
      attemptedLabs: [],
      currentLabId: null,
      unlockedHints: {},
      submissions: [],
      totalLabXp: 0,
    }
  );
}

export async function recordLabAttempt(studentId, { courseSlug = 'cybersecurity', labId, hintIndex } = {}) {
  if (!labId) {
    const err = new Error('labId is required.');
    err.status = 400;
    throw err;
  }

  const update = {
    $addToSet: { 'labProgress.attemptedLabs': labId },
    $set: { 'labProgress.currentLabId': labId, lastActivity: new Date() },
  };

  if (typeof hintIndex === 'number') {
    update.$addToSet[`labProgress.unlockedHints.${labId}`] = hintIndex;
  }

  await CourseProgress.findOneAndUpdate({ studentId, courseSlug }, update, { new: true });
  return getLabProgress(studentId, courseSlug);
}

export async function submitLabSolution(
  studentId,
  { courseSlug = 'cybersecurity', labId, flag, xpReward = 50, passed = true } = {}
) {
  if (!labId) {
    const err = new Error('labId is required.');
    err.status = 400;
    throw err;
  }

  const existing = await CourseProgress.findOne({ studentId, courseSlug }).lean();
  const alreadySolved = existing?.labProgress?.solvedLabs?.includes(labId);

  const submissionRecord = {
    labId,
    flag: flag || '',
    passed: Boolean(passed),
    submittedAt: new Date().toISOString(),
  };

  const update = {
    $addToSet: {
      'labProgress.attemptedLabs': labId,
      ...(passed ? { 'labProgress.solvedLabs': labId } : {}),
    },
    $push: {
      'labProgress.submissions': {
        $each: [submissionRecord],
        $slice: -100,
      },
    },
    $set: {
      'labProgress.currentLabId': labId,
      lastActivity: new Date(),
    },
  };

  if (passed && !alreadySolved) {
    update.$inc = {
      'labProgress.totalLabXp': xpReward,
      totalXp: xpReward,
    };
  }

  await CourseProgress.findOneAndUpdate({ studentId, courseSlug }, update, { new: true });

  if (passed && !alreadySolved) {
    await XPTransaction.create({
      studentId,
      courseSlug,
      amount: xpReward,
      source: 'lab_completion',
      referenceId: labId,
    }).catch(() => {});
  }

  return getLabProgress(studentId, courseSlug);
}
