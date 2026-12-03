import { courseApi } from '../../lib/api/courseApi.js';

export const courseService = {
  getCourses: () => courseApi.fetchCourses(),
  getCourse: (courseId) => courseApi.fetchCourseById(courseId),
  getSyllabus: (courseId) => courseApi.fetchCourseSyllabus(courseId),
  getModule: (courseId, moduleId) => courseApi.fetchModule(courseId, moduleId),
  getModuleLessons: (courseId, moduleId) =>
    courseApi.fetchModuleLessons(courseId, moduleId),
  getLesson: (courseId, moduleId, lessonId) =>
    courseApi.fetchLesson(courseId, moduleId, lessonId),
};
