import mongoose from 'mongoose';

const ctfProgressSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, index: true },
    challengeId: { type: String, required: true, index: true },
    solved: { type: Boolean, default: false },
    solvedAt: { type: Date, default: null },
    attempts: { type: Number, default: 0 },
    unlockedHints: [{ type: String }],
    pointsEarned: { type: Number, default: 0 },
    xpEarned: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ctfProgressSchema.index({ studentId: 1, challengeId: 1 }, { unique: true });

export const CtfProgress = mongoose.model('CtfProgress', ctfProgressSchema);
