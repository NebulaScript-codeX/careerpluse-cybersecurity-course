import { mongoose } from '../../../backend/src/config/db.js';

const investigationNoteSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, index: true },
    caseId: { type: String, required: true, index: true },
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
    noteType: {
      type: String,
      enum: ['observation', 'hypothesis', 'finding', 'general'],
      default: 'observation',
    },
    linkedEvidenceId: { type: String, default: '' },
  },
  { timestamps: true }
);

export const InvestigationNote = mongoose.model(
  'InvestigationNote',
  investigationNoteSchema
);
