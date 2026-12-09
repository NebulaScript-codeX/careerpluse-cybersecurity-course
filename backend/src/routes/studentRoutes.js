import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import {
  getStudentProfile,
  updateStudentProfile,
} from '../services/studentService.js';
import {
  getFullProfile,
  updateProfileDetails,
  changePassword,
} from '../../../Profile/backend/controllers/profileController.js';

const router = Router();

router.get('/profile', requireAuth, async (req, res) => {
  try {
    const student = await getStudentProfile(req.user.studentId);
    if (!student) {
      return res.status(404).json({ error: 'Student profile not found.' });
    }
    return res.json({ student });
  } catch (err) {
    console.error('Profile fetch error:', err);
    return res.status(500).json({ error: 'Failed to fetch student profile.' });
  }
});

router.put('/profile', requireAuth, async (req, res) => {
  try {
    const updated = await updateStudentProfile(req.user.studentId, req.body || {});
    if (!updated) {
      return res.status(404).json({ error: 'Student profile not found.' });
    }
    return res.json({ student: updated });
  } catch (err) {
    console.error('Profile update error:', err);
    return res.status(500).json({ error: 'Failed to update student profile.' });
  }
});

router.get('/full', requireAuth, getFullProfile);
router.put('/details', requireAuth, updateProfileDetails);
router.post('/password', requireAuth, changePassword);

export default router;
