import { Router } from 'express';
import { authenticateStudent } from '../services/authService.js';
import { getStudentProfile } from '../services/studentService.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body || {};
    if (!username || !password) {
      return res
        .status(400)
        .json({ error: 'Username and password are required.' });
    }

    const result = await authenticateStudent(username, password);
    if (!result) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    return res.json(result);
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Authentication failed.' });
  }
});

router.get('/me', requireAuth, async (req, res) => {
  try {
    const student = await getStudentProfile(req.user.studentId);
    if (!student) {
      return res.status(404).json({ error: 'Student not found.' });
    }
    return res.json({ student });
  } catch (err) {
    console.error('Session fetch error:', err);
    return res.status(500).json({ error: 'Failed to load session.' });
  }
});

export default router;
