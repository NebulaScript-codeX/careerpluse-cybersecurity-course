import mongoose from 'mongoose';

const studentAchievementSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    studentId: { type: String, required: true },
    achievementId: { type: mongoose.Schema.Types.ObjectId, ref: 'Achievement', required: true },
    unlockedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

studentAchievementSchema.index({ studentId: 1, achievementId: 1 }, { unique: true });

export const StudentAchievement = mongoose.model('StudentAchievement', studentAchievementSchema);
