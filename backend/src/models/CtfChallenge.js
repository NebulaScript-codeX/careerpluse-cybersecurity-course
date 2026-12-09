import mongoose from 'mongoose';

const ctfChallengeSchema = new mongoose.Schema(
  {
    challengeId: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    category: {
      type: String,
      enum: [
        'Web Exploitation',
        'Cryptography',
        'Digital Forensics',
        'Reverse Engineering',
        'Network Security',
        'OSINT',
        'Binary Exploitation',
        'Steganography',
        'General Security',
      ],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      required: true,
    },
    description: { type: String, required: true },
    instructions: { type: String, required: true },
    points: { type: Number, required: true },
    xpReward: { type: Number, required: true },
    flagFormat: { type: String, default: 'CP{...}' },
    caseSensitive: { type: Boolean, default: true },
    maxAttempts: { type: Number, default: 0 }, // 0 = unlimited
    hints: [
      {
        hintId: String,
        text: String,
        penaltyPoints: { type: Number, default: 10 },
      },
    ],
    files: [
      {
        fileName: String,
        description: String,
        content: String,
      },
    ],
    // Protected flag - NEVER exposed to frontend
    flag: { type: String, required: true, select: false },
  },
  { timestamps: true }
);

export const CtfChallenge = mongoose.model('CtfChallenge', ctfChallengeSchema);
