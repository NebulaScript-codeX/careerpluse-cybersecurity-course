import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, default: 'Learning' },
    rarity: {
      type: String,
      enum: ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'],
      default: 'Common',
    },
    tier: {
      type: String,
      enum: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'],
      default: 'Bronze',
    },
    metricKey: { type: String, default: 'lessons_completed' },
    targetCount: { type: Number, default: 1 },
    xpReward: { type: Number, default: 50 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Achievement = mongoose.model('Achievement', achievementSchema);
