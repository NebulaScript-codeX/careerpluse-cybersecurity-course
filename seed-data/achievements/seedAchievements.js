import { Achievement } from '../../backend/src/models/Achievement.js';

export const ACHIEVEMENTS_SEED = [
  // Learning
  { code: 'FIRST_LESSON', title: 'First Lesson Completed', description: 'Complete your first cybersecurity lesson.', category: 'Learning', rarity: 'Common', tier: 'Bronze', metricKey: 'lessons_completed', targetCount: 1, xpReward: 25 },
  { code: 'KNOWLEDGE_SEEKER', title: 'Knowledge Seeker', description: 'Complete 5 cybersecurity lessons.', category: 'Learning', rarity: 'Uncommon', tier: 'Silver', metricKey: 'lessons_completed', targetCount: 5, xpReward: 75 },
  { code: 'SYLLABUS_EXPLORER', title: 'Syllabus Explorer', description: 'Complete 15 cybersecurity lessons.', category: 'Learning', rarity: 'Rare', tier: 'Gold', metricKey: 'lessons_completed', targetCount: 15, xpReward: 150 },

  // Investigations
  { code: 'FIRST_INVESTIGATION', title: 'First Investigation', description: 'Complete your first SOC incident investigation.', category: 'Investigations', rarity: 'Common', tier: 'Bronze', metricKey: 'investigations_completed', targetCount: 1, xpReward: 50 },
  { code: 'DIGITAL_DETECTIVE', title: 'Digital Detective', description: 'Complete 3 incident investigations.', category: 'Investigations', rarity: 'Rare', tier: 'Silver', metricKey: 'investigations_completed', targetCount: 3, xpReward: 120 },
  { code: 'INCIDENT_ANALYST', title: 'Incident Analyst', description: 'Complete all 6 incident investigations.', category: 'Investigations', rarity: 'Epic', tier: 'Gold', metricKey: 'investigations_completed', targetCount: 6, xpReward: 250 },

  // CTF Arena
  { code: 'FIRST_FLAG', title: 'First Flag Captured', description: 'Solve your first CTF challenge.', category: 'CTF', rarity: 'Common', tier: 'Bronze', metricKey: 'ctf_solved', targetCount: 1, xpReward: 50 },
  { code: 'CTF_SPECIALIST', title: 'CTF Specialist', description: 'Solve 5 CTF challenges.', category: 'CTF', rarity: 'Rare', tier: 'Silver', metricKey: 'ctf_solved', targetCount: 5, xpReward: 150 },
  { code: 'CTF_CHAMPION', title: 'CTF Champion', description: 'Solve 9 CTF challenges across categories.', category: 'CTF', rarity: 'Legendary', tier: 'Diamond', metricKey: 'ctf_solved', targetCount: 9, xpReward: 300 },

  // Security Tools
  { code: 'FIRST_TOOL', title: 'First Security Tool Used', description: 'Execute your first analysis in Security Tools.', category: 'Security Tools', rarity: 'Common', tier: 'Bronze', metricKey: 'tools_used', targetCount: 1, xpReward: 25 },
  { code: 'TOOLKIT_EXPLORER', title: 'Security Toolkit Explorer', description: 'Use 5 different Security Tools.', category: 'Security Tools', rarity: 'Uncommon', tier: 'Silver', metricKey: 'tools_used', targetCount: 5, xpReward: 100 },
  { code: 'EXERCISE_MASTER', title: 'Practical Exercise Master', description: 'Complete 3 guided Security Tool exercises.', category: 'Security Tools', rarity: 'Rare', tier: 'Gold', metricKey: 'tool_exercises_completed', targetCount: 3, xpReward: 150 },

  // Projects
  { code: 'FIRST_PROJECT_START', title: 'First Project Started', description: 'Start your first cybersecurity project.', category: 'Projects', rarity: 'Common', tier: 'Bronze', metricKey: 'projects_started', targetCount: 1, xpReward: 25 },
  { code: 'FIRST_PROJECT_SUBMIT', title: 'First Project Submitted', description: 'Submit your first project report for review.', category: 'Projects', rarity: 'Uncommon', tier: 'Silver', metricKey: 'projects_submitted', targetCount: 1, xpReward: 100 },
  { code: 'PORTFOLIO_BUILDER', title: 'Portfolio Builder', description: 'Submit 3 cybersecurity projects.', category: 'Projects', rarity: 'Epic', tier: 'Gold', metricKey: 'projects_submitted', targetCount: 3, xpReward: 250 },

  // Consistency / Streak
  { code: 'STREAK_3', title: '3-Day Streak', description: 'Maintain a 3-day learning activity streak.', category: 'Consistency', rarity: 'Common', tier: 'Bronze', metricKey: 'streak_longest', targetCount: 3, xpReward: 50 },
  { code: 'STREAK_7', title: '7-Day Streak', description: 'Maintain a 7-day learning activity streak.', category: 'Consistency', rarity: 'Rare', tier: 'Silver', metricKey: 'streak_longest', targetCount: 7, xpReward: 125 },
  { code: 'STREAK_30', title: '30-Day Streak', description: 'Maintain a 30-day learning activity streak.', category: 'Consistency', rarity: 'Legendary', tier: 'Diamond', metricKey: 'streak_longest', targetCount: 30, xpReward: 500 },
];

export async function seedAchievements() {
  for (const ach of ACHIEVEMENTS_SEED) {
    await Achievement.findOneAndUpdate(
      { code: ach.code },
      { $set: ach },
      { upsert: true }
    );
  }
  console.log(`Seeded ${ACHIEVEMENTS_SEED.length} Achievements.`);
}
