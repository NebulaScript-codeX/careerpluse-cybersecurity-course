import { mongoose } from '../../../backend/src/config/db.js';

const investigationLogSchema = new mongoose.Schema(
  {
    logId: { type: String, required: true, unique: true, index: true },
    caseId: { type: String, required: true, index: true },
    timestamp: { type: Date, required: true, index: true },
    severity: {
      type: String,
      enum: ['INFO', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
      required: true,
    },
    eventType: { type: String, required: true, index: true },
    sourceIp: { type: String, default: '' },
    destinationIp: { type: String, default: '' },
    username: { type: String, default: '' },
    asset: { type: String, default: '' },
    message: { type: String, required: true },
    rawLog: { type: String, required: true },
    relatedEventGroup: { type: String, default: '' },
    isAnomalous: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const InvestigationLog = mongoose.model(
  'InvestigationLog',
  investigationLogSchema
);
