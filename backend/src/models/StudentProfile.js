import mongoose from 'mongoose';

const studentProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    studentId: { type: String, required: true, unique: true, trim: true },

    // Personal Information
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phoneNumber: { type: String, required: true, trim: true },
    dateOfBirth: { type: String, default: '' },
    country: { type: String, default: '' },
    state: { type: String, default: '' },
    city: { type: String, default: '' },

    // Educational Information
    highestQualification: { type: String, default: '' },
    currentEducationStatus: { type: String, default: '' },
    collegeUniversity: { type: String, default: '' },
    streamSpecialization: { type: String, default: '' },
    currentYearSemester: { type: String, default: '' },

    // Professional Information
    professionalStatus: { type: String, default: '' },
    workExperience: { type: String, default: '' },

    // Technical Background
    programmingKnowledge: { type: String, default: '' },
    technicalSkillLevel: { type: String, default: '' },
    cybersecurityKnowledge: { type: String, default: '' },
    previousCybersecurityExperience: { type: String, default: '' },

    // Career Information
    reasonForJoining: { type: String, default: '' },
    careerGoals: { type: String, default: '' },

    // Extended Profile, Skills, Career Links & Preferences
    bio: { type: String, default: '' },
    avatarUrl: { type: String, default: '' },
    location: { type: String, default: '' },
    interests: [{ type: String }],
    careerLinks: {
      portfolioUrl: { type: String, default: '' },
      githubUrl: { type: String, default: '' },
      linkedinUrl: { type: String, default: '' },
      websiteUrl: { type: String, default: '' },
    },
    preferences: {
      theme: { type: String, enum: ['dark', 'light'], default: 'dark' },
      emailNotifications: { type: Boolean, default: true },
      soundEnabled: { type: Boolean, default: true },
      timezone: { type: String, default: 'Asia/Kolkata' },
    },
    profileVisibility: {
      type: String,
      enum: ['public', 'private'],
      default: 'private',
    },
  },
  { timestamps: true }
);

export const StudentProfile = mongoose.model('StudentProfile', studentProfileSchema);
