import { mongoose } from '../../../backend/src/config/db.js';

const studentCareerProfileSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, unique: true, index: true },
    selectedCareerPath: { type: String, default: 'SOC Analyst' },
    certificationStatuses: {
      type: Map,
      of: String, // 'interested' | 'in_progress' | 'completed'
      default: {},
    },
    resume: {
      template: { type: String, default: 'SOC Analyst' },
      fullName: { type: String, default: '' },
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
      location: { type: String, default: '' },
      summary: { type: String, default: '' },
      skills: { type: String, default: '' },
      education: { type: String, default: '' },
      certifications: { type: String, default: '' },
      projects: { type: String, default: '' },
      experience: { type: String, default: '' },
      links: { type: String, default: '' },
    },
    interviewAttempts: [
      {
        attemptId: String,
        role: String,
        score: Number,
        feedback: String,
        attemptedAt: { type: Date, default: Date.now },
      },
    ],
    jobApplications: [
      {
        appId: String,
        company: String,
        role: String,
        status: {
          type: String,
          enum: ['Interested', 'Applied', 'Assessment', 'Interview Scheduled', 'Interviewed', 'Selected', 'Rejected'],
          default: 'Applied',
        },
        link: { type: String, default: '' },
        notes: { type: String, default: '' },
        appliedAt: { type: Date, default: Date.now },
      },
    ],
    roadmapCompleted: [{ type: String }],
  },
  { timestamps: true }
);

export const StudentCareerProfile = mongoose.model(
  'StudentCareerProfile',
  studentCareerProfileSchema
);
