import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    level: { type: String, default: 'Beginner → Expert' },
    totalModules: { type: Number, default: 24 },
    totalLabs: { type: Number, default: 500 },
    totalProjects: { type: Number, default: 7 },
    hasCTF: { type: Boolean, default: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Course = mongoose.model('Course', courseSchema);
