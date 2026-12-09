import mongoose from 'mongoose';

const assessmentAttemptSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    studentId: { type: String, required: true, trim: true, index: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    courseSlug: { type: String, required: true, default: 'cybersecurity', trim: true },
    moduleId: { type: String, required: true, trim: true },
    lessonId: { type: String, required: true, trim: true, index: true },
    attemptNumber: { type: Number, required: true, min: 1 },
    isRetest: { type: Boolean, default: false },
    answers: { type: mongoose.Schema.Types.Mixed, default: {} },
    earnedPoints: { type: Number, required: true },
    totalPoints: { type: Number, required: true },
    scorePercent: { type: Number, required: true },
    correctCount: { type: Number, required: true },
    incorrectCount: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    passed: { type: Boolean, required: true },
    results: { type: [mongoose.Schema.Types.Mixed], default: [] },
    submittedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

assessmentAttemptSchema.index({ studentId: 1, lessonId: 1, attemptNumber: -1 });

export const AssessmentAttempt = mongoose.model(
  'AssessmentAttempt',
  assessmentAttemptSchema
);
