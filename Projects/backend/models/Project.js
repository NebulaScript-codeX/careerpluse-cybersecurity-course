import { mongoose } from '../../../backend/src/config/db.js';

const projectSchema = new mongoose.Schema(
  {
    projectId: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    category: {
      type: String,
      enum: [
        'Network Security',
        'Web Application Security',
        'SOC & Security Operations',
        'Digital Forensics',
        'Incident Response',
        'Cryptography',
        'Cloud Security',
        'OSINT & Threat Intelligence',
        'Secure Development & DevSecOps',
        'Enterprise Security',
      ],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      required: true,
    },
    estimatedHours: { type: Number, default: 4 },
    xpReward: { type: Number, default: 250 },
    skillsRequired: [{ type: String }],
    toolsRequired: [{ type: String }],
    learningObjectives: [{ type: String }],
    description: { type: String, required: true },
    scenario: { type: String, required: true },
    requirements: [{ type: String }],
    tasks: [
      {
        taskId: String,
        title: String,
        description: String,
      },
    ],
    deliverables: [{ type: String }],
    rubric: [
      {
        criterion: String,
        weight: Number,
      },
    ],
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);
