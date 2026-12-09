import mongoose from 'mongoose';

const ctfSubmissionSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, index: true },
    challengeId: { type: String, required: true, index: true },
    submittedFlag: { type: String, required: true },
    isCorrect: { type: Boolean, required: true },
    pointsAwarded: { type: Number, default: 0 },
    submittedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const CtfSubmission = mongoose.model('CtfSubmission', ctfSubmissionSchema);
