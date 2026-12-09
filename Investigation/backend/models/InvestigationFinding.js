import { mongoose } from '../../../backend/src/config/db.js';

const investigationFindingSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, index: true },
    caseId: { type: String, required: true, index: true },
    summary: { type: String, required: true },
    iocs: [{ type: String }],
    supportingEvidenceIds: [{ type: String }],
    attackClassification: { type: String, required: true },
    rootCause: { type: String, required: true },
    impactAssessment: { type: String, required: true },
    recommendedMitigation: { type: String, required: true },
    finalVerdict: {
      type: String,
      enum: ['Benign', 'Suspicious', 'Malicious'],
      required: true,
    },
    evaluation: {
      score: { type: Number, required: true },
      maxScore: { type: Number, default: 100 },
      passed: { type: Boolean, required: true },
      breakdown: {
        evidenceIdentification: Number,
        suspiciousActivityDetection: Number,
        attackClassification: Number,
        rootCauseIdentification: Number,
        verdictAccuracy: Number,
        completeness: Number,
      },
      feedback: [{ type: String }],
      expectedVerdict: String,
      expectedAttackClassification: String,
      explanation: String,
    },
    submittedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

investigationFindingSchema.index({ studentId: 1, caseId: 1 }, { unique: true });

export const InvestigationFinding = mongoose.model(
  'InvestigationFinding',
  investigationFindingSchema
);
