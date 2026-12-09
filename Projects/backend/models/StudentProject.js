import { mongoose } from '../../../backend/src/config/db.js';

const studentProjectSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, index: true },
    projectId: { type: String, required: true, index: true },
    status: {
      type: String,
      enum: [
        'not_started',
        'in_progress',
        'submitted',
        'under_review',
        'changes_requested',
        'approved',
        'rejected',
      ],
      default: 'in_progress',
    },
    startedAt: { type: Date, default: Date.now },
    submittedAt: { type: Date, default: null },
    taskStatuses: {
      type: Map,
      of: String,
      default: {},
    },
    evidence: [
      {
        evidenceId: String,
        title: String,
        description: String,
        evidenceType: String,
        relatedTaskId: String,
        content: String,
        addedAt: { type: Date, default: Date.now },
      },
    ],
    notes: [
      {
        noteId: String,
        title: String,
        content: String,
        updatedAt: { type: Date, default: Date.now },
      },
    ],
    report: {
      executiveSummary: { type: String, default: '' },
      scope: { type: String, default: '' },
      methodology: { type: String, default: '' },
      toolsUsed: { type: String, default: '' },
      technicalAnalysis: { type: String, default: '' },
      findings: { type: String, default: '' },
      riskAssessment: { type: String, default: '' },
      recommendations: { type: String, default: '' },
      conclusion: { type: String, default: '' },
    },
    evaluation: {
      totalScore: { type: Number, default: null },
      feedback: { type: String, default: '' },
      evaluatedAt: { type: Date, default: null },
    },
    portfolioVisibility: {
      type: String,
      enum: ['private', 'public', 'unlisted'],
      default: 'private',
    },
  },
  { timestamps: true }
);

studentProjectSchema.index({ studentId: 1, projectId: 1 }, { unique: true });

export const StudentProject = mongoose.model('StudentProject', studentProjectSchema);
