import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import {
  getStudentProgress,
  recordLessonVisit,
  completeLesson,
  updateStudyPlan,
  getLabProgress,
  recordLabAttempt,
  submitLabSolution,
} from '../services/progressService.js';
import {
  getDashboardSummary,
  claimDailyQuest,
  useStreakFreeze,
} from '../../../Dashboard/backend/controllers/dashboardController.js';
import {
  getLessonContent,
  getLessonAssessment,
  markLessonAsRead,
  submitLessonQuiz,
} from '../controllers/lessonEngineController.js';

const router = Router();

router.get('/dashboard-summary', requireAuth, getDashboardSummary);
router.post('/daily-quest/claim', requireAuth, claimDailyQuest);
router.post('/streak/freeze', requireAuth, useStreakFreeze);

router.get('/', requireAuth, async (req, res) => {
  try {
    const courseId = req.query.courseId || 'cybersecurity';
    const progress = await getStudentProgress(req.user.studentId, courseId);
    if (!progress) {
      return res.status(404).json({ error: 'Enrollment not found.' });
    }
    return res.json({ progress });
  } catch (err) {
    console.error('Progress fetch error:', err);
    return res.status(500).json({ error: 'Failed to fetch progress.' });
  }
});

router.post('/lesson/visit', requireAuth, async (req, res) => {
  try {
    const progress = await recordLessonVisit(req.user.studentId, req.body || {});
    if (!progress) {
      return res.status(404).json({ error: 'Enrollment not found.' });
    }
    return res.json({ progress });
  } catch (err) {
    console.error('Lesson visit error:', err);
    return res.status(500).json({ error: 'Failed to record lesson visit.' });
  }
});

router.get('/lesson/:lessonId/content', requireAuth, getLessonContent);
router.get('/lesson/:lessonId/assessment', requireAuth, getLessonAssessment);
router.post('/lesson/mark-read', requireAuth, markLessonAsRead);
router.post('/lesson/quiz', requireAuth, submitLessonQuiz);

router.post('/lesson/complete', requireAuth, async (req, res) => {
  try {
    const requestedLessonId = String(req.body?.lessonId || '').trim();
    if (
      requestedLessonId === 'cs-m01-l01' ||
      requestedLessonId === '01' ||
      requestedLessonId === 'cs-m01-l02' ||
      requestedLessonId === '02' ||
      requestedLessonId === 'cs-m01-l03' ||
      requestedLessonId === '03' ||
      requestedLessonId === 'cs-m01-l04' ||
      requestedLessonId === '04' ||
      requestedLessonId === 'cs-m01-l05' ||
      requestedLessonId === '05' ||
      requestedLessonId === 'cs-m02-l01' ||
      requestedLessonId === 'cs-m02-l02' ||
      requestedLessonId === 'cs-m02-l03' ||
      requestedLessonId === 'cs-m02-l04' ||
      requestedLessonId === 'cs-m02-l05' ||
      requestedLessonId === 'cs-m03-l01' ||
      requestedLessonId === 'cs-m03-l02' ||
      requestedLessonId === 'cs-m03-l03' ||
      requestedLessonId === 'cs-m03-l04' ||
      requestedLessonId === 'cs-m04-l01' ||
      requestedLessonId === 'cs-m04-l02' ||
      requestedLessonId === 'cs-m04-l03' ||
      requestedLessonId === 'cs-m04-l04' ||
      /^cs-m(0[5-9]|1[0-9]|2[0-4])-l0[1-4]$/.test(requestedLessonId)
    ) {
      return res.status(403).json({
        error: 'Complete this lesson by passing the assessment (>= 60%) via /api/progress/lesson/quiz.',
      });
    }
    const progress = await completeLesson(req.user.studentId, req.body || {});
    return res.json({ progress });
  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({ error: err.message });
    }
    console.error('Lesson complete error:', err);
    return res.status(500).json({ error: 'Failed to complete lesson.' });
  }
});

router.put('/study-plan', requireAuth, async (req, res) => {
  try {
    const progress = await updateStudyPlan(req.user.studentId, req.body || {});
    return res.json({ progress });
  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({ error: err.message });
    }
    console.error('Study plan update error:', err);
    return res.status(500).json({ error: 'Failed to update study plan.' });
  }
});

router.get('/labs', requireAuth, async (req, res) => {
  try {
    const courseSlug = req.query.courseId || 'cybersecurity';
    const labProgress = await getLabProgress(req.user.studentId, courseSlug);
    return res.json({ labProgress });
  } catch (err) {
    console.error('Lab progress fetch error:', err);
    return res.status(500).json({ error: 'Failed to fetch lab progress.' });
  }
});

router.post('/labs/attempt', requireAuth, async (req, res) => {
  try {
    const labProgress = await recordLabAttempt(req.user.studentId, req.body || {});
    return res.json({ labProgress });
  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({ error: err.message });
    }
    console.error('Lab attempt error:', err);
    return res.status(500).json({ error: 'Failed to record lab attempt.' });
  }
});

router.post('/labs/submit', requireAuth, async (req, res) => {
  try {
    const labProgress = await submitLabSolution(req.user.studentId, req.body || {});
    return res.json({ labProgress });
  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({ error: err.message });
    }
    console.error('Lab submit error:', err);
    return res.status(500).json({ error: 'Failed to submit lab solution.' });
  }
});

export default router;
