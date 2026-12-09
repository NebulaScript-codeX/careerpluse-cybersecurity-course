import { User } from '../../../backend/src/models/User.js';
import { StudentProfile } from '../../../backend/src/models/StudentProfile.js';
import { XPTransaction } from '../../../backend/src/models/XPTransaction.js';
import { StreakRecord } from '../../../backend/src/models/StreakRecord.js';
import { StudentAchievement } from '../../../backend/src/models/StudentAchievement.js';
import { getStudentMetrics } from '../../../backend/src/services/achievementEngine.js';
import { hashPassword, verifyPassword } from '../../../backend/src/services/authService.js';

export async function getFullProfile(req, res) {
  try {
    const studentId = req.user.studentId;
    const [user, student, xpRows, streak, metrics, unlocks] = await Promise.all([
      User.findOne({ studentId }).select('username email accountStatus createdAt role').lean(),
      StudentProfile.findOne({ studentId }).lean(),
      XPTransaction.find({ studentId }).sort({ createdAt: -1 }).lean(),
      StreakRecord.findOne({ studentId }).lean(),
      getStudentMetrics(studentId),
      StudentAchievement.find({ studentId }).populate('achievementId').sort({ unlockedAt: -1 }).limit(6).lean(),
    ]);

    if (!student) return res.status(404).json({ error: 'Student profile not found.' });

    const totalXp = xpRows.reduce((sum, x) => sum + (x.amount || 0), 0);
    const currentLevel = Math.floor(totalXp / 500) + 1;

    res.json({
      user,
      student,
      stats: {
        totalXp,
        currentLevel,
        currentStreak: streak?.currentStreak || 0,
        longestStreak: streak?.longestStreak || 0,
        ...metrics,
      },
      achievements: unlocks
        .filter((u) => u.achievementId)
        .map((u) => ({
          code: u.achievementId.code,
          title: u.achievementId.title,
          rarity: u.achievementId.rarity,
          xpReward: u.achievementId.xpReward,
          unlockedAt: u.unlockedAt,
        })),
      recentActivity: xpRows.slice(0, 8).map((x) => ({
        id: String(x._id),
        type: x.sourceType,
        title: x.description || x.sourceType,
        xp: x.amount,
        timestamp: x.createdAt,
      })),
    });
  } catch (err) {
    console.error('getFullProfile error:', err);
    res.status(500).json({ error: 'Failed to load profile.' });
  }
}

export async function updateProfileDetails(req, res) {
  try {
    const studentId = req.user.studentId;
    const allowed = [
      'fullName',
      'bio',
      'avatarUrl',
      'location',
      'collegeUniversity',
      'careerGoals',
      'interests',
      'careerLinks',
      'preferences',
      'profileVisibility',
    ];

    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    const updated = await StudentProfile.findOneAndUpdate(
      { studentId },
      { $set: updates },
      { new: true }
    ).lean();

    if (!updated) return res.status(404).json({ error: 'Student profile not found.' });
    res.json({ student: updated });
  } catch (err) {
    console.error('updateProfileDetails error:', err);
    res.status(500).json({ error: 'Failed to update profile.' });
  }
}

export async function changePassword(req, res) {
  try {
    const studentId = req.user.studentId;
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword || newPassword.length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 characters.' });
    }

    const user = await User.findOne({ studentId });
    if (!user) return res.status(404).json({ error: 'User not found.' });

    const valid = verifyPassword(currentPassword, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: 'Current password is incorrect.' });
    }

    user.passwordHash = hashPassword(newPassword);
    await user.save();

    res.json({ ok: true, message: 'Password updated successfully.' });
  } catch (err) {
    console.error('changePassword error:', err);
    res.status(500).json({ error: 'Failed to change password.' });
  }
}
