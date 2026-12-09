import { User } from '../models/User.js';
import { StudentProfile } from '../models/StudentProfile.js';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { CourseProgress } from '../models/CourseProgress.js';
import { evaluateEligibility } from './eligibilityService.js';

export async function getEnrollmentStatus(studentId, courseSlug = 'cybersecurity') {
  const enrollment = await Enrollment.findOne({ studentId, courseSlug }).lean();
  if (!enrollment) return null;
  const progress = await CourseProgress.findOne({ studentId, courseSlug }).lean();
  return {
    ...enrollment,
    learningProgress: progress || null,
  };
}

export async function enrollFreeCourse(studentId, courseSlug = 'cybersecurity') {
  const existing = await Enrollment.findOne({ studentId, courseSlug }).lean();
  if (existing && existing.enrollmentStatus === 'Enrolled') {
    const progress = await CourseProgress.findOne({ studentId, courseSlug }).lean();
    return {
      alreadyEnrolled: true,
      enrollment: { ...existing, learningProgress: progress },
    };
  }

  const [user, student, course] = await Promise.all([
    User.findOne({ studentId }),
    StudentProfile.findOne({ studentId }).lean(),
    Course.findOne({ slug: courseSlug }),
  ]);

  if (!user || !student || !course) {
    const err = new Error('Student or course record not found.');
    err.status = 404;
    throw err;
  }

  const eligibility = evaluateEligibility(student, courseSlug);
  if (!eligibility.eligible) {
    const err = new Error(
      eligibility.reasons[0] || 'Student does not meet course eligibility criteria.'
    );
    err.status = 400;
    err.eligibility = eligibility;
    throw err;
  }

  const enrollment = await Enrollment.create({
    userId: user._id,
    studentId,
    courseId: course._id,
    courseSlug,
    courseName: course.title,
    enrollmentFee: 'FREE',
    enrollmentType: 'Free Enrollment',
    enrollmentDate: new Date(),
    enrollmentStatus: 'Enrolled',
  });

  const progress = await CourseProgress.create({
    userId: user._id,
    studentId,
    courseId: course._id,
    courseSlug,
    enrollmentId: enrollment._id,
    currentModule: '01',
    currentLesson: 'cs-m01-l01',
    completedModules: [],
    completedLessons: [],
    overallProgress: 0,
    totalXp: 0,
    learningMinutes: 0,
    studyPlan: { dailyCommitment: '20 min', weeklyPace: 'Steady' },
    lastActivity: new Date(),
    overallLearningStatus: 'Not Started',
  });

  return {
    alreadyEnrolled: false,
    enrollment: {
      ...enrollment.toObject(),
      learningProgress: progress.toObject(),
    },
  };
}
