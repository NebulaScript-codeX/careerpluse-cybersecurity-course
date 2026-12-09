import { mongoose } from '../../../backend/src/config/db.js';

const investigationProgressSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, index: true },
    caseId: { type: String, required: true, index: true },
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed'],
      default: 'in_progress',
    },
    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date, default: null },
    lastActiveAt: { type: Date, default: Date.now },
    // Map of evidenceId -> 'relevant' | 'irrelevant'
    evidenceMarks: {
      type: Map,
      of: String,
      default: {},
    },
    bookmarkedEvidence: [{ type: String }],
    inspectedEvidenceIds: [{ type: String }],
    timelineReviewed: { type: Boolean, default: false },
    score: { type: Number, default: null },
    finalVerdict: {
      type: String,
      enum: ['Benign', 'Suspicious', 'Malicious', null],
      default: null,
    },
  },
  { timestamps: true }
);

investigationProgressSchema.index({ studentId: 1, caseId: 1 }, { unique: true });

export const InvestigationProgress = mongoose.model(
  'InvestigationProgress',
  investigationProgressSchema
);
