import { mongoose } from '../../../backend/src/config/db.js';

const toolActivitySchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, unique: true, index: true },
    favorites: [{ type: String }],
    recentTools: [
      {
        toolId: String,
        toolName: String,
        usedAt: { type: Date, default: Date.now },
      },
    ],
    completedExercises: [{ type: String }],
  },
  { timestamps: true }
);

export const ToolActivity = mongoose.model('ToolActivity', toolActivitySchema);
