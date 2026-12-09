import mongoose from 'mongoose';

const courseProgressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    studentId: { type: String, required: true, trim: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    courseSlug: { type: String, required: true, trim: true },
    enrollmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Enrollment', required: true },
    currentModule: { type: String, default: '01' },
    currentLesson: { type: String, default: 'cs-m01-l01' },
    completedModules: { type: [String], default: [] },
    completedLessons: { type: [String], default: [] },
    overallProgress: { type: Number, default: 0 },
    totalXp: { type: Number, default: 0 },
    learningMinutes: { type: Number, default: 0 },
    studyPlan: {
      dailyCommitment: { type: String, default: '20 min' },
      weeklyPace: { type: String, default: 'Steady' },
    },
    labProgress: {
      solvedLabs: { type: [String], default: [] },
      attemptedLabs: { type: [String], default: [] },
      currentLabId: { type: String, default: null },
      unlockedHints: { type: mongoose.Schema.Types.Mixed, default: {} },
      submissions: { type: [mongoose.Schema.Types.Mixed], default: [] },
      totalLabXp: { type: Number, default: 0 },
    },
    lastActivity: { type: Date, default: Date.now },
    overallLearningStatus: {
      type: String,
      enum: ['Not Started', 'In Progress', 'Completed'],
      default: 'Not Started',
    },
  },
  { timestamps: true }
);

courseProgressSchema.index({ studentId: 1, courseSlug: 1 }, { unique: true });

export const CourseProgress = mongoose.model('CourseProgress', courseProgressSchema);
