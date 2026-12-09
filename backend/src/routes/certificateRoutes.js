import { Router } from 'express';
import crypto from 'crypto';
import { requireAuth } from '../middleware/authMiddleware.js';
import { User } from '../models/User.js';
import { CourseProgress } from '../models/CourseProgress.js';
import { Certificate } from '../models/Certificate.js';

const router = Router();

const REQUIRED_MODULES = Array.from({ length: 23 }, (_, i) =>
  String(i + 1).padStart(2, '0')
);

function isCourseCompleted(progress) {
  if (!progress) return false;
  const completedModules = progress.completedModules || [];
  if (REQUIRED_MODULES.every((m) => completedModules.includes(m))) {
    return true;
  }
  return progress.overallProgress >= 100 || progress.overallLearningStatus === 'Completed';
}

function resolveUserName(user) {
  const raw = (user?.fullName || user?.name || '').trim();
  return raw;
}

router.get('/status', requireAuth, async (req, res) => {
  try {
    const courseId = req.query.courseId || 'cybersecurity';
    const [user, progress, certificate] = await Promise.all([
      User.findById(req.user.id).select('fullName name email').lean(),
      CourseProgress.findOne({ studentId: req.user.id, courseId }).lean(),
      Certificate.findOne({ studentId: req.user.id, courseId }).lean(),
    ]);

    const studentName = resolveUserName(user);
    const eligible = isCourseCompleted(progress);

    res.json({
      eligible,
      hasProfileName: Boolean(studentName),
      studentName,
      certificate: certificate || null,
    });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to check certificate status' });
  }
});

router.post('/claim', requireAuth, async (req, res) => {
  try {
    const courseId = req.body?.courseId || 'cybersecurity';
    const [user, progress] = await Promise.all([
      User.findById(req.user.id).select('fullName name email').lean(),
      CourseProgress.findOne({ studentId: req.user.id, courseId }).lean(),
    ]);

    const studentName = resolveUserName(user);
    if (!studentName) {
      return res.status(400).json({
        error: 'Please complete your profile name before claiming your certificate.',
        code: 'PROFILE_NAME_MISSING',
      });
    }

    if (!isCourseCompleted(progress)) {
      return res.status(403).json({
        error: 'Complete all required modules (M01–M23) to claim your certificate.',
      });
    }

    const existing = await Certificate.findOne({ studentId: req.user.id, courseId }).lean();
    if (existing) {
      return res.json({ certificate: existing, alreadyClaimed: true });
    }

    const year = new Date().getFullYear();
    const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
    const certificateId = `CP-CS-${year}-${suffix}`;

    const created = await Certificate.create({
      studentId: req.user.id,
      courseId,
      certificateId,
      studentName,
      courseTitle: 'CareerPlus Master Program in Cybersecurity & Ethical Hacking',
      issuedAt: new Date(),
    });

    res.status(201).json({ certificate: created, alreadyClaimed: false });
  } catch (err) {
    if (err.code === 11000) {
      const existing = await Certificate.findOne({
        studentId: req.user.id,
        courseId: req.body?.courseId || 'cybersecurity',
      }).lean();
      return res.json({ certificate: existing, alreadyClaimed: true });
    }
    res.status(500).json({ error: err.message || 'Failed to claim certificate' });
  }
});

export default router;
