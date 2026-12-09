import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema(
  {
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    moduleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Module', required: true },
    lessonSlug: { type: String, required: true, unique: true, trim: true },
    lessonNumber: { type: Number, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    estimatedTime: { type: String, default: '15 min' },
    difficulty: { type: String, default: 'Beginner' },
    xp: { type: Number, default: 100 },
    sections: { type: [mongoose.Schema.Types.Mixed], default: [] },
    slides: { type: [mongoose.Schema.Types.Mixed], default: [] },
    objectives: { type: [String], default: [] },
    prerequisites: { type: [String], default: [] },
    topics: { type: [mongoose.Schema.Types.Mixed], default: [] },
    lab: { type: mongoose.Schema.Types.Mixed, default: null },
    connections: { type: [mongoose.Schema.Types.Mixed], default: [] },
    revisionNotes: { type: [String], default: [] },
    glossary: { type: [mongoose.Schema.Types.Mixed], default: [] },
    exercises: { type: [String], default: [] },
    references: { type: [mongoose.Schema.Types.Mixed], default: [] },
    keyTakeaways: { type: [String], default: [] },
    task: { type: mongoose.Schema.Types.Mixed, default: null },
    previousLessonSlug: { type: String, default: null },
    nextLessonSlug: { type: String, default: null },
    isPlaceholder: { type: Boolean, default: false },
  },
  { timestamps: true }
);

lessonSchema.index({ moduleId: 1, lessonNumber: 1 }, { unique: true });

export const Lesson = mongoose.model('Lesson', lessonSchema);
