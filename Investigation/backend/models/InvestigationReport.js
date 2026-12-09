import { mongoose } from '../../../backend/src/config/db.js';

const investigationReportSchema = new mongoose.Schema(
  {
    reportId: { type: String, required: true, unique: true, index: true },
    studentId: { type: String, required: true, index: true },
    caseId: { type: String, required: true, index: true },
    caseInfo: {
      caseId: String,
      title: String,
      category: String,
      severity: String,
      difficulty: String,
      affectedAssets: [String],
      incidentTimestamp: Date,
    },
    incidentOverview: String,
    investigationSummary: String,
    evidenceExamined: [
      {
        evidenceId: String,
        title: String,
        type: String,
        mark: String,
      },
    ],
    observations: [
      {
        title: String,
        noteType: String,
        content: String,
        createdAt: Date,
      },
    ],
    timeline: [
      {
        timestamp: Date,
        severity: String,
        eventType: String,
        sourceIp: String,
        message: String,
      },
    ],
    iocs: [String],
    attackClassification: String,
    rootCause: String,
    impactAssessment: String,
    finalVerdict: String,
    score: Number,
    recommendedMitigation: String,
    completionDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

investigationReportSchema.index({ studentId: 1, caseId: 1 }, { unique: true });

export const InvestigationReport = mongoose.model(
  'InvestigationReport',
  investigationReportSchema
);
