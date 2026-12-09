import mongoose from 'mongoose';

const xpTransactionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    studentId: { type: String, required: true, trim: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    sourceType: {
      type: String,
      enum: ['lesson', 'quiz', 'lab', 'investigation', 'ctf', 'project', 'achievement', 'daily_quest'],
      required: true,
    },
    sourceId: { type: String, required: true },
    amount: { type: Number, required: true, min: 0 },
    description: { type: String, default: '' },
  },
  { timestamps: true }
);

xpTransactionSchema.index({ studentId: 1, sourceType: 1, sourceId: 1 }, { unique: true });

export const XPTransaction = mongoose.model('XPTransaction', xpTransactionSchema);
