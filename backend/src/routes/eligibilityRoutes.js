import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { getStudentProfile } from '../services/studentService.js';
import { evaluateEligibility } from '../services/eligibilityService.js';

const router = Router();

router.post('/check', requireAuth, async (req, res) => {
  try {
    const courseId = req.body?.courseId || 'cybersecurity';
    const student = await getStudentProfile(req.user.studentId);
    if (!student) {
      return res.status(404).json({ error: 'Student profile not found.' });
    }
    const result = evaluateEligibility(student, courseId);
    return res.json(result);
  } catch (err) {
    console.error('Eligibility check error:', err);
    return res.status(500).json({ error: 'Failed to evaluate eligibility.' });
  }
});

export default router;
