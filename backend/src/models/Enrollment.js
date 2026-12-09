import mongoose from 'mongoose';

const enrollmentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    studentId: { type: String, required: true, trim: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    courseSlug: { type: String, required: true, trim: true },
    courseName: { type: String, required: true },
    enrollmentFee: { type: String, default: 'FREE' },
    enrollmentType: { type: String, default: 'Free Enrollment' },
    enrollmentDate: { type: Date, default: Date.now },
    enrollmentStatus: {
      type: String,
      enum: ['Enrolled', 'Completed', 'Dropped'],
      default: 'Enrolled',
    },
  },
  { timestamps: true }
);

enrollmentSchema.index({ studentId: 1, courseSlug: 1 }, { unique: true });

export const Enrollment = mongoose.model('Enrollment', enrollmentSchema);
