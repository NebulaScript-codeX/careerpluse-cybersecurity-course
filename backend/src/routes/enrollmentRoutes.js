import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import {
  getEnrollmentStatus,
  enrollFreeCourse,
} from '../services/enrollmentService.js';

const router = Router();

router.get('/status', requireAuth, async (req, res) => {
  try {
    const courseId = req.query.courseId || 'cybersecurity';
    const enrollment = await getEnrollmentStatus(req.user.studentId, courseId);
    return res.json({
      enrolled: Boolean(enrollment && enrollment.enrollmentStatus === 'Enrolled'),
      enrollment: enrollment || null,
    });
  } catch (err) {
    console.error('Enrollment status error:', err);
    return res.status(500).json({ error: 'Failed to fetch enrollment status.' });
  }
});

router.post('/enroll', requireAuth, async (req, res) => {
  try {
    const courseId = req.body?.courseId || 'cybersecurity';
    const result = await enrollFreeCourse(req.user.studentId, courseId);
    return res.json(result);
  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({
        error: err.message,
        eligibility: err.eligibility || null,
      });
    }
    console.error('Enrollment error:', err);
    return res.status(500).json({ error: 'Failed to complete enrollment.' });
  }
});

export default router;
