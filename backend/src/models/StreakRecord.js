import mongoose from 'mongoose';

const streakRecordSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    studentId: { type: String, required: true, unique: true },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    streakFreezeAvailable: { type: Number, default: 1 },
    lastActiveDate: { type: Date, default: null },
  },
  { timestamps: true }
);

export const StreakRecord = mongoose.model('StreakRecord', streakRecordSchema);
