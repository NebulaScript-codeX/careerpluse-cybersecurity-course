import { module01Lessons } from './module-01.js';

const LESSONS_BY_COURSE = {
  cybersecurity: {
    '01': module01Lessons,
  },
};

export const getLessonsByModule = (courseId, moduleId) => {
  return LESSONS_BY_COURSE[courseId]?.[moduleId] || [];
};

export const getLessonById = (courseId, moduleId, lessonId) => {
  const lessons = getLessonsByModule(courseId, moduleId);
  return lessons.find((lesson) => lesson.id === lessonId) || null;
};
