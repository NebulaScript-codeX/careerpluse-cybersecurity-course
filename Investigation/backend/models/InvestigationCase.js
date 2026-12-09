import { mongoose } from '../../../backend/src/config/db.js';

const investigationCaseSchema = new mongoose.Schema(
  {
    caseId: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    severity: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      required: true,
    },
    description: { type: String, required: true },
    initialAlert: {
      alertId: String,
      title: String,
      source: String,
      triggeredAt: Date,
      summary: String,
    },
    affectedAssets: [{ type: String }],
    incidentTimestamp: { type: Date, required: true },
    objectives: [{ type: String }],
    estimatedMinutes: { type: Number, default: 25 },
    // Answer key & evaluation criteria - NEVER expose to frontend before completion
    answerKey: {
      type: {
        expectedVerdict: {
          type: String,
          enum: ['Benign', 'Suspicious', 'Malicious'],
          required: true,
        },
        expectedAttackClassification: { type: String, required: true },
        expectedRootCauseKeywords: [{ type: String }],
        expectedIocs: [{ type: String }],
        relevantEvidenceIds: [{ type: String }],
        expectedMitigationKeywords: [{ type: String }],
        explanation: { type: String },
      },
      select: false,
    },
  },
  { timestamps: true }
);

export const InvestigationCase = mongoose.model(
  'InvestigationCase',
  investigationCaseSchema
);
