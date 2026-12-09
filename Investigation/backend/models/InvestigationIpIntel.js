import { mongoose } from '../../../backend/src/config/db.js';

const investigationIpIntelSchema = new mongoose.Schema(
  {
    caseId: { type: String, required: true, index: true },
    ipAddress: { type: String, required: true, index: true },
    geolocation: {
      country: String,
      city: String,
      region: String,
      isp: String,
      asn: String,
    },
    reputationScore: { type: Number, min: 0, max: 100, required: true },
    riskLevel: {
      type: String,
      enum: ['Clean', 'Low', 'Medium', 'High', 'Critical'],
      required: true,
    },
    threatCategories: [{ type: String }],
    indicators: [{ type: String }],
    activitySummary: { type: String, required: true },
    firstSeen: { type: Date },
    lastSeen: { type: Date },
  },
  { timestamps: true }
);

investigationIpIntelSchema.index({ caseId: 1, ipAddress: 1 }, { unique: true });

export const InvestigationIpIntel = mongoose.model(
  'InvestigationIpIntel',
  investigationIpIntelSchema
);
