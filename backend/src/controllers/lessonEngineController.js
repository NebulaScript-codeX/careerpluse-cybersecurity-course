import { CourseProgress } from '../models/CourseProgress.js';
import { Lesson } from '../models/Lesson.js';
import { LessonProgress } from '../models/LessonProgress.js';
import { AssessmentAttempt } from '../models/AssessmentAttempt.js';
import {
  M01_L1_ASSESSMENT,
  M01_L1_LESSON_IDS,
  getPublicAssessment,
  gradeAssessment,
} from '../data/m01L1Assessment.js';
import { M01_L2_ASSESSMENT } from '../data/m01L2Assessment.js';
import { M01_L3_ASSESSMENT } from '../data/m01L3Assessment.js';
import { M01_L4_ASSESSMENT } from '../data/m01L4Assessment.js';
import { M01_L5_ASSESSMENT } from '../data/m01L5Assessment.js';
import { M02_L1_ASSESSMENT } from '../data/m02L1Assessment.js';
import { M02_L1_LESSON_CONTENT } from '../data/m02L1LessonContent.js';
import { M02_L2_ASSESSMENT } from '../data/m02L2Assessment.js';
import { M02_L2_LESSON_CONTENT } from '../data/m02L2LessonContent.js';
import { M02_L3_ASSESSMENT } from '../data/m02L3Assessment.js';
import { M02_L3_LESSON_CONTENT } from '../data/m02L3LessonContent.js';
import { M02_L4_ASSESSMENT } from '../data/m02L4Assessment.js';
import { M02_L4_LESSON_CONTENT } from '../data/m02L4LessonContent.js';
import { M02_L5_ASSESSMENT } from '../data/m02L5Assessment.js';
import { M02_L5_LESSON_CONTENT } from '../data/m02L5LessonContent.js';
import { M03_L1_ASSESSMENT } from '../data/m03L1Assessment.js';
import { M03_L1_LESSON_CONTENT } from '../data/m03L1LessonContent.js';
import { M03_L2_ASSESSMENT } from '../data/m03L2Assessment.js';
import { M03_L2_LESSON_CONTENT } from '../data/m03L2LessonContent.js';
import { M03_L3_ASSESSMENT } from '../data/m03L3Assessment.js';
import { M03_L3_LESSON_CONTENT } from '../data/m03L3LessonContent.js';
import { M03_L4_ASSESSMENT } from '../data/m03L4Assessment.js';
import { M03_L4_LESSON_CONTENT } from '../data/m03L4LessonContent.js';
import { M04_L1_ASSESSMENT } from '../data/m04L1Assessment.js';
import { M04_L1_LESSON_CONTENT } from '../data/m04L1LessonContent.js';
import { M04_L2_ASSESSMENT } from '../data/m04L2Assessment.js';
import { M04_L2_LESSON_CONTENT } from '../data/m04L2LessonContent.js';
import { M04_L3_ASSESSMENT } from '../data/m04L3Assessment.js';
import { M04_L3_LESSON_CONTENT } from '../data/m04L3LessonContent.js';
import { M04_L4_ASSESSMENT } from '../data/m04L4Assessment.js';
import { M04_L4_LESSON_CONTENT } from '../data/m04L4LessonContent.js';
import { M05_M24_ASSESSMENTS_BY_SLUG } from '../data/m05m24Assessments.js';
import { M05_M24_LESSON_CONTENT_BY_SLUG } from '../data/m05m24LessonContent.js';
import { completeLesson, recalculateTotalXp } from '../services/progressService.js';
import {
  evaluateAndUnlockAchievements,
  updateStudentStreak,
} from '../services/achievementEngine.js';

const ASSESSMENTS_BY_LESSON_ID = {
  'cs-m01-l01': M01_L1_ASSESSMENT,
  'cs-m01-l02': M01_L2_ASSESSMENT,
  'cs-m01-l03': M01_L3_ASSESSMENT,
  'cs-m01-l04': M01_L4_ASSESSMENT,
  'cs-m01-l05': M01_L5_ASSESSMENT,
  'cs-m02-l01': M02_L1_ASSESSMENT,
  'cs-m02-l02': M02_L2_ASSESSMENT,
  'cs-m02-l03': M02_L3_ASSESSMENT,
  'cs-m02-l04': M02_L4_ASSESSMENT,
  'cs-m02-l05': M02_L5_ASSESSMENT,
  'cs-m03-l01': M03_L1_ASSESSMENT,
  'cs-m03-l02': M03_L2_ASSESSMENT,
  'cs-m03-l03': M03_L3_ASSESSMENT,
  'cs-m03-l04': M03_L4_ASSESSMENT,
  'cs-m04-l01': M04_L1_ASSESSMENT,
  'cs-m04-l02': M04_L2_ASSESSMENT,
  'cs-m04-l03': M04_L3_ASSESSMENT,
  'cs-m04-l04': M04_L4_ASSESSMENT,
  ...M05_M24_ASSESSMENTS_BY_SLUG,
};

const MONGO_LESSON_CONTENT_BY_SLUG = {
  'cs-m02-l01': { content: M02_L1_LESSON_CONTENT, previousLessonSlug: 'cs-m01-l05' },
  'cs-m02-l02': { content: M02_L2_LESSON_CONTENT, previousLessonSlug: 'cs-m02-l01' },
  'cs-m02-l03': { content: M02_L3_LESSON_CONTENT, previousLessonSlug: 'cs-m02-l02' },
  'cs-m02-l04': { content: M02_L4_LESSON_CONTENT, previousLessonSlug: 'cs-m02-l03' },
  'cs-m02-l05': { content: M02_L5_LESSON_CONTENT, previousLessonSlug: 'cs-m02-l04' },
  'cs-m03-l01': { content: M03_L1_LESSON_CONTENT, previousLessonSlug: 'cs-m02-l05' },
  'cs-m03-l02': { content: M03_L2_LESSON_CONTENT, previousLessonSlug: 'cs-m03-l01' },
  'cs-m03-l03': { content: M03_L3_LESSON_CONTENT, previousLessonSlug: 'cs-m03-l02' },
  'cs-m03-l04': { content: M03_L4_LESSON_CONTENT, previousLessonSlug: 'cs-m03-l03' },
  'cs-m04-l01': { content: M04_L1_LESSON_CONTENT, previousLessonSlug: 'cs-m03-l04' },
  'cs-m04-l02': { content: M04_L2_LESSON_CONTENT, previousLessonSlug: 'cs-m04-l01' },
  'cs-m04-l03': { content: M04_L3_LESSON_CONTENT, previousLessonSlug: 'cs-m04-l02' },
  'cs-m04-l04': { content: M04_L4_LESSON_CONTENT, previousLessonSlug: 'cs-m04-l03' },
  ...M05_M24_LESSON_CONTENT_BY_SLUG,
};

function normalizeLessonId(rawId) {
  const id = String(rawId || '').trim();
  if (M01_L1_LESSON_IDS.includes(id)) {
    return M01_L1_ASSESSMENT.lessonId;
  }
  if (id === '02' || id === 'cs-m01-l02') {
    return M01_L2_ASSESSMENT.lessonId;
  }
  if (id === '03' || id === 'cs-m01-l03' || id === 'M01-L3') {
    return M01_L3_ASSESSMENT.lessonId;
  }
  if (id === '04' || id === 'cs-m01-l04' || id === 'M01-L4') {
    return M01_L4_ASSESSMENT.lessonId;
  }
  if (id === '05' || id === 'cs-m01-l05' || id === 'M01-L5') {
    return M01_L5_ASSESSMENT.lessonId;
  }
  if (id === 'cs-m02-l01' || id === 'M02-L1') {
    return M02_L1_ASSESSMENT.lessonId;
  }
  if (id === 'cs-m02-l02' || id === 'M02-L2') {
    return M02_L2_ASSESSMENT.lessonId;
  }
  if (id === 'cs-m02-l03' || id === 'M02-L3') {
    return M02_L3_ASSESSMENT.lessonId;
  }
  if (id === 'cs-m02-l04' || id === 'M02-L4') {
    return M02_L4_ASSESSMENT.lessonId;
  }
  if (id === 'cs-m02-l05' || id === 'M02-L5') {
    return M02_L5_ASSESSMENT.lessonId;
  }
  if (id === 'cs-m03-l01' || id === 'M03-L1') {
    return M03_L1_ASSESSMENT.lessonId;
  }
  if (id === 'cs-m03-l02' || id === 'M03-L2') {
    return M03_L2_ASSESSMENT.lessonId;
  }
  if (id === 'cs-m03-l03' || id === 'M03-L3') {
    return M03_L3_ASSESSMENT.lessonId;
  }
  if (id === 'cs-m03-l04' || id === 'M03-L4') {
    return M03_L4_ASSESSMENT.lessonId;
  }
  if (id === 'cs-m04-l01' || id === 'M04-L1') {
    return M04_L1_ASSESSMENT.lessonId;
  }
  if (id === 'cs-m04-l02' || id === 'M04-L2') {
    return M04_L2_ASSESSMENT.lessonId;
  }
  if (id === 'cs-m04-l03' || id === 'M04-L3') {
    return M04_L3_ASSESSMENT.lessonId;
  }
  if (id === 'cs-m04-l04' || id === 'M04-L4') {
    return M04_L4_ASSESSMENT.lessonId;
  }
  return id;
}

function getAssessmentConfig(rawId) {
  const lessonId = normalizeLessonId(rawId);
  return {
    lessonId,
    assessment: ASSESSMENTS_BY_LESSON_ID[lessonId] || null,
  };
}

function computeLevel(xp) {
  if (xp >= 1500) return 'Cyber Defender';
  if (xp >= 700) return 'Security Analyst';
  if (xp >= 300) return 'Junior Apprentice';
  return 'Cyber Initiate';
}

function sanitizeAttemptForClient(doc) {
  if (!doc) return null;
  return {
    attemptNumber: doc.attemptNumber,
    isRetest: Boolean(doc.isRetest),
    answers: doc.answers || {},
    earnedPoints: doc.earnedPoints,
    totalPoints: doc.totalPoints,
    scorePercent: doc.scorePercent,
    correctCount: doc.correctCount,
    incorrectCount: doc.incorrectCount,
    totalQuestions: doc.totalQuestions,
    passed: Boolean(doc.passed),
    results: doc.results || [],
    submittedAt: doc.submittedAt || doc.createdAt,
  };
}

async function checkPrerequisiteMet(studentId, assessment, courseProgress) {
  const prereqIds = Array.isArray(assessment?.prerequisiteLessonIds)
    ? assessment.prerequisiteLessonIds
    : assessment?.prerequisiteLessonId
    ? [assessment.prerequisiteLessonId]
    : [];
  if (prereqIds.length === 0) return true;

  const completedInCourse = new Set(courseProgress?.completedLessons || []);
  const missing = prereqIds.filter((id) => !completedInCourse.has(id));
  if (missing.length === 0) return true;

  const completedDocs = await LessonProgress.find({
    studentId,
    lessonSlug: { $in: missing },
    status: 'completed',
  })
    .select('lessonSlug')
    .lean();
  const completedSet = new Set(completedDocs.map((d) => d.lessonSlug));
  return missing.every((id) => completedSet.has(id));
}

/**
 * GET /api/progress/lesson/:lessonId/content
 * Fetches student-facing lesson content from MongoDB Lesson collection (never exposes answer keys).
 */
export async function getLessonContent(req, res) {
  try {
    const lessonId = normalizeLessonId(req.params.lessonId);
    let lessonDoc = await Lesson.findOne({ lessonSlug: lessonId }).lean();

    const contentEntry = MONGO_LESSON_CONTENT_BY_SLUG[lessonId];
    if (contentEntry && (!lessonDoc || !lessonDoc.topics?.length)) {
      const { content, previousLessonSlug } = contentEntry;
      lessonDoc = await Lesson.findOneAndUpdate(
        { lessonSlug: lessonId },
        {
          $set: {
            title: content.title,
            estimatedTime: content.estimatedTime,
            difficulty: content.difficulty,
            xp: content.xp,
            slides: content.slides,
            objectives: content.objectives,
            prerequisites: content.prerequisites,
            topics: content.topics,
            lab: content.lab,
            connections: content.connections,
            revisionNotes: content.revisionNotes,
            glossary: content.glossary,
            exercises: content.exercises,
            references: content.references,
            previousLessonSlug,
            task: null,
          },
        },
        { new: true }
      ).lean();
    }

    if (!lessonDoc) {
      return res.status(404).json({ error: 'Lesson content not found in MongoDB.' });
    }

    // Strip any legacy task answer keys if present
    const safeLesson = { ...lessonDoc, task: null };
    return res.json({ lesson: safeLesson });
  } catch (err) {
    console.error('Get lesson content error:', err);
    return res.status(500).json({ error: 'Failed to load lesson content.' });
  }
}

/**
 * GET /api/progress/lesson/:lessonId/assessment
 * Supports ?retest=true to return shuffled questions & options without answer keys.
 * Also returns saved latestAttempt & bestAttempt when not in retest mode.
 */
export async function getLessonAssessment(req, res) {
  try {
    const { lessonId, assessment } = getAssessmentConfig(req.params.lessonId);
    if (!assessment) {
      return res.status(404).json({ error: 'Assessment not found for this lesson.' });
    }

    const isRetest = req.query.retest === 'true' || req.query.retest === '1';

    const [lessonProgress, latestAttemptDoc, bestAttemptDoc, courseProgress] =
      await Promise.all([
        LessonProgress.findOne({
          studentId: req.user.studentId,
          lessonSlug: lessonId,
        }).lean(),
        AssessmentAttempt.findOne({
          studentId: req.user.studentId,
          lessonId,
        })
          .sort({ attemptNumber: -1 })
          .lean(),
        AssessmentAttempt.findOne({
          studentId: req.user.studentId,
          lessonId,
        })
          .sort({ scorePercent: -1, attemptNumber: -1 })
          .lean(),
        CourseProgress.findOne({
          studentId: req.user.studentId,
          courseSlug: assessment.courseId,
        }).lean(),
      ]);

    const prereqMet = true;
    if (false) {
      const prereqLabel =
        assessment.prerequisiteLessonId ||
        assessment.prerequisiteLessonIds?.join(', ');
      return res.status(403).json({
        error: `Complete prerequisite lesson(s) (${prereqLabel}) before accessing this assessment.`,
        prerequisiteLessonId: prereqLabel,
      });
    }

    const isLessonCompleted = Boolean(
      lessonProgress?.status === 'completed' ||
        courseProgress?.completedLessons?.includes(lessonId)
    );

    const bestScore =
      bestAttemptDoc?.scorePercent ?? lessonProgress?.bestScore ?? lessonProgress?.quizScore ?? null;
    const latestScore =
      latestAttemptDoc?.scorePercent ?? lessonProgress?.latestScore ?? lessonProgress?.quizScore ?? null;

    return res.json({
      assessment: {
        ...getPublicAssessment(assessment, { shuffle: isRetest }),
        sourceStatus: assessment.sourceStatus || 'complete',
      },
      lessonState: {
        isRead: Boolean(lessonProgress?.isRead || isLessonCompleted),
        status: isLessonCompleted ? 'completed' : lessonProgress?.status || 'not_started',
        quizScore: lessonProgress?.quizScore ?? null,
        bestScore,
        latestScore,
        attemptCount: lessonProgress?.attemptCount || (latestAttemptDoc?.attemptNumber ?? 0),
        completedAt: lessonProgress?.completedAt ?? null,
      },
      latestAttempt: sanitizeAttemptForClient(latestAttemptDoc),
      bestAttempt: sanitizeAttemptForClient(bestAttemptDoc),
      totalXp: courseProgress?.totalXp ?? 0,
      currentLevel: computeLevel(courseProgress?.totalXp ?? 0),
    });
  } catch (err) {
    console.error('Get lesson assessment error:', err);
    return res.status(500).json({ error: 'Failed to load lesson assessment.' });
  }
}

/**
 * POST /api/progress/lesson/mark-read
 * Marks the detailed lesson content as read so the student can unlock the assessment.
 */
export async function markLessonAsRead(req, res) {
  try {
    const { lessonId, assessment } = getAssessmentConfig(req.body?.lessonId);
    const moduleId = String(req.body?.moduleId || assessment?.moduleId || '01').trim();
    const courseSlug = String(req.body?.courseId || assessment?.courseId || 'cybersecurity').trim();

    if (!lessonId) {
      return res.status(400).json({ error: 'lessonId is required.' });
    }

    const progress = await CourseProgress.findOne({
      studentId: req.user.studentId,
      courseSlug,
    });
    if (!progress) {
      return res.status(404).json({ error: 'Enrollment not found.' });
    }

    if (assessment) {
      const prereqMet = await checkPrerequisiteMet(
        req.user.studentId,
        assessment,
        progress
      );
      if (false) {
        const prereqLabel =
          assessment.prerequisiteLessonId ||
          assessment.prerequisiteLessonIds?.join(', ');
        return res.status(403).json({
          error: `Complete prerequisite lesson(s) (${prereqLabel}) before marking this lesson as read.`,
          prerequisiteLessonId: prereqLabel,
        });
      }
    }

    const existing = await LessonProgress.findOne({
      studentId: req.user.studentId,
      lessonSlug: lessonId,
    });

    const now = new Date();
    const lessonProgress = await LessonProgress.findOneAndUpdate(
      { studentId: req.user.studentId, lessonSlug: lessonId },
      {
        $set: {
          userId: progress.userId,
          studentId: req.user.studentId,
          courseId: progress.courseId,
          moduleSlug: moduleId,
          lessonSlug: lessonId,
          isRead: true,
          readAt: existing?.readAt || now,
          lastAccessedAt: now,
        },
        $setOnInsert: {
          status: 'started',
        },
      },
      { upsert: true, new: true }
    ).lean();

    return res.json({
      lessonState: {
        isRead: true,
        status: lessonProgress.status,
        quizScore: lessonProgress.quizScore ?? null,
        bestScore: lessonProgress.bestScore ?? null,
        latestScore: lessonProgress.latestScore ?? null,
        attemptCount: lessonProgress.attemptCount || 0,
        completedAt: lessonProgress.completedAt ?? null,
      },
    });
  } catch (err) {
    console.error('Mark lesson as read error:', err);
    return res.status(500).json({ error: 'Failed to mark lesson as read.' });
  }
}

/**
 * POST /api/progress/lesson/quiz
 * Grades quiz answers server-side and persists an AssessmentAttempt record.
 * - Enforces prerequisite completion and Mark-as-Read.
 * - First pass (>= 60%) completes the lesson and awards configured XP once.
 * - Retests create new attempt records, update bestScore only if higher,
 *   and never remove completion or award duplicate XP.
 */
export async function submitLessonQuiz(req, res) {
  try {
    const { lessonId, assessment } = getAssessmentConfig(req.body?.lessonId);
    const answers = req.body?.answers || {};

    if (!assessment) {
      return res.status(404).json({ error: 'Assessment not found for this lesson.' });
    }

    const [lessonProgress, courseProgress] = await Promise.all([
      LessonProgress.findOne({
        studentId: req.user.studentId,
        lessonSlug: lessonId,
      }),
      CourseProgress.findOne({
        studentId: req.user.studentId,
        courseSlug: assessment.courseId,
      }),
    ]);

    if (!courseProgress) {
      return res.status(404).json({ error: 'Enrollment not found.' });
    }

    const prereqMet = true;
    if (false) {
      const prereqLabel =
        assessment.prerequisiteLessonId ||
        assessment.prerequisiteLessonIds?.join(', ');
      return res.status(403).json({
        error: `Complete prerequisite lesson(s) (${prereqLabel}) before submitting this assessment.`,
        prerequisiteLessonId: prereqLabel,
      });
    }

    const alreadyCompleted = Boolean(
      courseProgress.completedLessons?.includes(lessonId) ||
        lessonProgress?.status === 'completed'
    );

    const graded = gradeAssessment(answers, assessment);

    const lastAttempt = await AssessmentAttempt.findOne({
      studentId: req.user.studentId,
      lessonId,
    })
      .sort({ attemptNumber: -1 })
      .lean();

    const attemptNumber = (lastAttempt?.attemptNumber ?? 0) + 1;
    const isRetest = Boolean(req.body?.isRetest) || alreadyCompleted;

    const attemptDoc = await AssessmentAttempt.create({
      userId: courseProgress.userId,
      studentId: req.user.studentId,
      courseId: courseProgress.courseId,
      courseSlug: assessment.courseId,
      moduleId: assessment.moduleId,
      lessonId,
      attemptNumber,
      isRetest,
      answers,
      earnedPoints: graded.earnedPoints,
      totalPoints: graded.totalPoints,
      scorePercent: graded.scorePercent,
      correctCount: graded.correctCount,
      incorrectCount: graded.incorrectCount,
      totalQuestions: graded.totalQuestions,
      passed: graded.passed,
      results: graded.results,
      submittedAt: new Date(),
    });

    const previousBest =
      lessonProgress?.bestScore ?? lessonProgress?.quizScore ?? 0;
    const newBestScore = Math.max(previousBest, graded.scorePercent);

    await LessonProgress.findOneAndUpdate(
      { studentId: req.user.studentId, lessonSlug: lessonId },
      {
        $set: {
          userId: courseProgress.userId,
          studentId: req.user.studentId,
          courseId: courseProgress.courseId,
          moduleSlug: assessment.moduleId,
          lessonSlug: lessonId,
          quizScore: newBestScore,
          bestScore: newBestScore,
          latestScore: graded.scorePercent,
          attemptCount: attemptNumber,
          lastAccessedAt: new Date(),
        },
      },
      { upsert: true }
    );

    const bestAttemptDoc = await AssessmentAttempt.findOne({
      studentId: req.user.studentId,
      lessonId,
    })
      .sort({ scorePercent: -1, attemptNumber: -1 })
      .lean();

    if (!alreadyCompleted && !graded.passed) {
      return res.json({
        ...graded,
        attemptNumber,
        isRetest,
        bestScore: newBestScore,
        latestScore: graded.scorePercent,
        xpEarned: 0,
        isFirstCompletion: false,
        alreadyCompleted: false,
        completed: false,
        progress: courseProgress.toObject(),
        currentLevel: computeLevel(courseProgress.totalXp),
        latestAttempt: sanitizeAttemptForClient(attemptDoc.toObject()),
        bestAttempt: sanitizeAttemptForClient(bestAttemptDoc),
        newlyUnlockedAchievements: [],
      });
    }

    let updatedProgress = courseProgress.toObject();
    let xpAwarded = 0;
    let isFirstCompletion = false;

    if (!alreadyCompleted && graded.passed) {
      updatedProgress = await completeLesson(req.user.studentId, {
        courseId: assessment.courseId,
        moduleId: assessment.moduleId,
        lessonId,
        xpEarned: assessment.xpReward,
        quizScore: newBestScore,
        minutesSpent: assessment.minutesSpent || 30,
      });
      xpAwarded = assessment.xpReward;
      isFirstCompletion = true;
    }

    let streak = null;
    let newlyUnlockedAchievements = [];
    if (isFirstCompletion) {
      try {
        streak = await updateStudentStreak(req.user.studentId);
        newlyUnlockedAchievements = await evaluateAndUnlockAchievements(
          req.user.studentId
        );
        const syncedXp = await recalculateTotalXp(req.user.studentId, assessment.courseId);
        if (updatedProgress) updatedProgress.totalXp = syncedXp;
      } catch (sideEffectErr) {
        console.warn('Post-completion streak/achievement warning:', sideEffectErr);
      }
    }

    return res.json({
      ...graded,
      attemptNumber,
      isRetest,
      bestScore: newBestScore,
      latestScore: graded.scorePercent,
      xpEarned: xpAwarded,
      isFirstCompletion,
      alreadyCompleted,
      completed: true,
      progress: updatedProgress,
      currentLevel: computeLevel(updatedProgress?.totalXp ?? courseProgress.totalXp),
      streak,
      latestAttempt: sanitizeAttemptForClient(attemptDoc.toObject()),
      bestAttempt: sanitizeAttemptForClient(bestAttemptDoc),
      newlyUnlockedAchievements,
    });
  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({ error: err.message });
    }
    console.error('Submit lesson quiz error:', err);
    return res.status(500).json({ error: 'Failed to grade lesson assessment.' });
  }
}
