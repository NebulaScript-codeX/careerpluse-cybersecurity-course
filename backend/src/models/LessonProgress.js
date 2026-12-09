import mongoose from 'mongoose';

const lessonProgressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    studentId: { type: String, required: true, trim: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    moduleSlug: { type: String, required: true },
    lessonSlug: { type: String, required: true },
    status: { type: String, enum: ['started', 'completed'], default: 'started' },
    isRead: { type: Boolean, default: false },
    readAt: { type: Date, default: null },
    quizScore: { type: Number, default: null },
    bestScore: { type: Number, default: null },
    latestScore: { type: Number, default: null },
    attemptCount: { type: Number, default: 0 },
    completedAt: { type: Date, default: null },
    lastAccessedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

lessonProgressSchema.index({ studentId: 1, lessonSlug: 1 }, { unique: true });

export const LessonProgress = mongoose.model('LessonProgress', lessonProgressSchema);
