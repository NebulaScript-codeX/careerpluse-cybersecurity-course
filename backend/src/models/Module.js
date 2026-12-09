import mongoose from 'mongoose';

const moduleSchema = new mongoose.Schema(
  {
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    moduleSlug: { type: String, required: true, unique: true, trim: true },
    moduleNumber: { type: Number, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    level: { type: String, default: 'Beginner' },
    estimatedTime: { type: String, default: 'TBD' },
    xp: { type: Number, default: 0 },
    isPlaceholder: { type: Boolean, default: false },
  },
  { timestamps: true }
);

moduleSchema.index({ courseId: 1, moduleNumber: 1 }, { unique: true });

export const Module = mongoose.model('Module', moduleSchema);
