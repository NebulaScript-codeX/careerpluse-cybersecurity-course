import { User } from '../models/User.js';
import { StudentProfile } from '../models/StudentProfile.js';
import { Course } from '../models/Course.js';
import { Module } from '../models/Module.js';
import { Lesson } from '../models/Lesson.js';
import { LearningPath } from '../models/LearningPath.js';
import { StreakRecord } from '../models/StreakRecord.js';
import { Achievement } from '../models/Achievement.js';
import { hashPassword } from '../services/authService.js';
import { seedInvestigations } from '../../../seed-data/investigations/seedInvestigations.js';
import { seedCtfChallenges } from '../../../seed-data/ctf-arena/seedCtfChallenges.js';
import { seedProjects } from '../../../seed-data/projects/seedProjects.js';
import { seedAchievements } from '../../../seed-data/achievements/seedAchievements.js';
import { M02_L1_LESSON_CONTENT } from '../data/m02L1LessonContent.js';
import { M02_L2_LESSON_CONTENT } from '../data/m02L2LessonContent.js';
import { M02_L3_LESSON_CONTENT } from '../data/m02L3LessonContent.js';
import { M02_L4_LESSON_CONTENT } from '../data/m02L4LessonContent.js';
import { M02_L5_LESSON_CONTENT } from '../data/m02L5LessonContent.js';
import { M03_L1_LESSON_CONTENT } from '../data/m03L1LessonContent.js';
import { M03_L2_LESSON_CONTENT } from '../data/m03L2LessonContent.js';
import { M03_L3_LESSON_CONTENT } from '../data/m03L3LessonContent.js';
import { M03_L4_LESSON_CONTENT } from '../data/m03L4LessonContent.js';
import { M04_L1_LESSON_CONTENT } from '../data/m04L1LessonContent.js';
import { M04_L2_LESSON_CONTENT } from '../data/m04L2LessonContent.js';
import { M04_L3_LESSON_CONTENT } from '../data/m04L3LessonContent.js';
import { M04_L4_LESSON_CONTENT } from '../data/m04L4LessonContent.js';
import { M05_M24_LESSON_CONTENT_BY_SLUG } from '../data/m05m24LessonContent.js';
import {
  cybersecurityCourse,
  cybersecurityModules,
} from '../../../frontend/src/data/courses/cybersecurity/index.js';

export async function seedDatabase() {
  // 1. Seed Demo Student (User + StudentProfile + StreakRecord)
  let user = await User.findOne({ username: 'student' });
  if (!user) {
    user = await User.create({
      studentId: 'CP-STU-2026-001',
      username: 'student',
      email: 'aarav.sharma@carrer-pluse.edu',
      passwordHash: hashPassword('stu@123'),
      role: 'student',
      accountStatus: 'active',
    });

    await StudentProfile.create({
      userId: user._id,
      studentId: 'CP-STU-2026-001',
      fullName: 'Aarav Sharma',
      email: 'aarav.sharma@carrer-pluse.edu',
      phoneNumber: '+91 98765 43210',
      dateOfBirth: '2003-08-14',
      country: 'India',
      state: 'Maharashtra',
      city: 'Pune',
      highestQualification: 'B.Tech / B.E.',
      currentEducationStatus: 'Pursuing',
      collegeUniversity: 'Pune Institute of Computer Technology',
      streamSpecialization: 'Computer Science & Engineering',
      currentYearSemester: '3rd Year / 6th Semester',
      professionalStatus: 'Student',
      workExperience: '0–1 Years (Academic & CTF Projects)',
      programmingKnowledge: 'Python, JavaScript, Bash, C',
      technicalSkillLevel: 'Intermediate',
      cybersecurityKnowledge: 'Basic Networking, Linux CLI, OWASP Top 10',
      previousCybersecurityExperience:
        'Completed college networking labs and participated in 2 beginner CTF events.',
      reasonForJoining:
        'To build structured, hands-on offensive and defensive cybersecurity skills.',
      careerGoals: 'SOC Analyst / Junior Penetration Tester',
    });

    await StreakRecord.create({
      userId: user._id,
      studentId: 'CP-STU-2026-001',
      currentStreak: 0,
      longestStreak: 0,
      streakFreezeAvailable: 1,
    });
  }

  // 2. Seed Cybersecurity Course
  const course = await Course.findOneAndUpdate(
    { slug: cybersecurityCourse.slug },
    {
      $setOnInsert: {
        slug: cybersecurityCourse.slug,
        title: cybersecurityCourse.title,
        description: cybersecurityCourse.description,
        level: cybersecurityCourse.level,
        totalModules: cybersecurityCourse.totalModules,
        totalLabs: cybersecurityCourse.totalLabs,
        totalProjects: cybersecurityCourse.totalProjects,
        hasCTF: cybersecurityCourse.hasCTF,
        isActive: true,
      },
    },
    { upsert: true, new: true }
  );

  // 3. Seed Learning Path
  await LearningPath.findOneAndUpdate(
    { courseId: course._id },
    {
      $setOnInsert: {
        courseId: course._id,
        stages: cybersecurityCourse.learningPath.map((title, idx) => ({
          step: idx + 1,
          title,
          description: `Stage ${idx + 1}: ${title}`,
        })),
      },
    },
    { upsert: true }
  );

  // 4. Seed 24 Modules & Lessons
  for (const modData of cybersecurityModules) {
    const mod = await Module.findOneAndUpdate(
      { moduleSlug: modData.id },
      {
        $setOnInsert: {
          courseId: course._id,
          moduleSlug: modData.id,
          moduleNumber: modData.moduleNumber,
          title: modData.title,
          description: modData.description,
          level: modData.level,
          estimatedTime: modData.estimatedTime,
          xp: modData.xp,
          isPlaceholder: Boolean(modData.isPlaceholder),
        },
      },
      { upsert: true, new: true }
    );

    const lessons = modData.lessons || [];
    for (let i = 0; i < lessons.length; i++) {
      const l = lessons[i];
      await Lesson.findOneAndUpdate(
        { lessonSlug: l.id },
        {
          $setOnInsert: {
            courseId: course._id,
            moduleId: mod._id,
            lessonSlug: l.id,
            lessonNumber: l.lessonNumber,
            title: l.title,
            estimatedTime: l.estimatedTime || '15 min',
            difficulty: modData.level,
            xp: l.xp || 0,
            sections: l.sections || [],
            keyTakeaways: l.keyTakeaways || [],
            task: l.task || null,
            previousLessonSlug: i > 0 ? lessons[i - 1].id : null,
            nextLessonSlug: i < lessons.length - 1 ? lessons[i + 1].id : null,
            isPlaceholder: Boolean(l.isPlaceholder),
          },
        },
        { upsert: true }
      );
    }
  }

  // 4b. Ensure M02-L1 MongoDB-backed lesson content is up to date (idempotent, never touches M01 or student progress)
  const mongoLessons = [
    { content: M02_L1_LESSON_CONTENT, previousLessonSlug: 'cs-m01-l05' },
    { content: M02_L2_LESSON_CONTENT, previousLessonSlug: 'cs-m02-l01' },
    { content: M02_L3_LESSON_CONTENT, previousLessonSlug: 'cs-m02-l02' },
    { content: M02_L4_LESSON_CONTENT, previousLessonSlug: 'cs-m02-l03' },
    { content: M02_L5_LESSON_CONTENT, previousLessonSlug: 'cs-m02-l04' },
    { content: M03_L1_LESSON_CONTENT, previousLessonSlug: 'cs-m02-l05' },
    { content: M03_L2_LESSON_CONTENT, previousLessonSlug: 'cs-m03-l01' },
    { content: M03_L3_LESSON_CONTENT, previousLessonSlug: 'cs-m03-l02' },
    { content: M03_L4_LESSON_CONTENT, previousLessonSlug: 'cs-m03-l03' },
    { content: M04_L1_LESSON_CONTENT, previousLessonSlug: 'cs-m03-l04' },
    { content: M04_L2_LESSON_CONTENT, previousLessonSlug: 'cs-m04-l01' },
    { content: M04_L3_LESSON_CONTENT, previousLessonSlug: 'cs-m04-l02' },
    { content: M04_L4_LESSON_CONTENT, previousLessonSlug: 'cs-m04-l03' },
    ...Object.values(M05_M24_LESSON_CONTENT_BY_SLUG),
  ];
  for (const { content, previousLessonSlug } of mongoLessons) {
    await Lesson.findOneAndUpdate(
      { lessonSlug: content.lessonSlug },
      {
        $set: {
          title: content.title,
          estimatedTime: content.estimatedTime,
          difficulty: content.difficulty,
          xp: content.xp,
          slides: content.slides,
          objectives: content.objectives,
          prerequisites: content.prerequisites,
          topics: content.topics,
          lab: content.lab,
          connections: content.connections,
          revisionNotes: content.revisionNotes,
          glossary: content.glossary,
          exercises: content.exercises,
          references: content.references,
          previousLessonSlug,
          task: null,
        },
      },
      { upsert: false }
    );
  }

  // 5. Seed Core Achievements
  const coreAchievements = [
    {
      code: 'FIRST_LESSON',
      title: 'First Lesson Completed',
      description: 'Completed your first cybersecurity lesson.',
      xpReward: 50,
    },
    {
      code: 'FOUNDATIONS_MASTERED',
      title: 'Foundations Mastered',
      description: 'Completed all lessons in Module 01.',
      xpReward: 150,
    },
  ];
  for (const ach of coreAchievements) {
    await Achievement.findOneAndUpdate(
      { code: ach.code },
      { $setOnInsert: ach },
      { upsert: true }
    );
  }

  await seedInvestigations();
  await seedCtfChallenges();
  await seedProjects();
  await seedAchievements();
  console.log('MongoDB seed verified (idempotent).');
}
