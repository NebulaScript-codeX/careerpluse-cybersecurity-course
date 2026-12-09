import { mongoose } from '../../../backend/src/config/db.js';

const investigationEvidenceSchema = new mongoose.Schema(
  {
    evidenceId: { type: String, required: true, unique: true, index: true },
    caseId: { type: String, required: true, index: true },
    type: {
      type: String,
      enum: [
        'Authentication Log',
        'Network Log',
        'IP Address',
        'Suspicious URL',
        'Email Header',
        'System Event',
        'File Metadata',
        'Access Record',
        'Security Alert',
      ],
      required: true,
    },
    title: { type: String, required: true },
    summary: { type: String, required: true },
    source: { type: String, required: true },
    timestamp: { type: Date, required: true },
    rawData: { type: mongoose.Schema.Types.Mixed, required: true },
    indicators: [{ type: String }],
    isSuspicious: { type: Boolean, default: false, select: false },
  },
  { timestamps: true }
);

export const InvestigationEvidence = mongoose.model(
  'InvestigationEvidence',
  investigationEvidenceSchema
);
