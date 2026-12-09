import mongoose from 'mongoose';

const learningPathSchema = new mongoose.Schema(
  {
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, unique: true },
    stages: [
      {
        step: Number,
        title: String,
        description: String,
      },
    ],
  },
  { timestamps: true }
);

export const LearningPath = mongoose.model('LearningPath', learningPathSchema);
