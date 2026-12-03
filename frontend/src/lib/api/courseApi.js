import { getAllCourses, getCourseById } from '../../data/courseInfo.js';
import { getSyllabusByCourse } from '../../data/syllabus.js';
import { getLessonsByModule, getLessonById } from '../../data/lessons/index.js';

/**
 * Course API layer.
 * Currently backed by local mock data; swap implementations here
 * when connecting to Firebase/REST without changing UI components.
 */
export const courseApi = {
  async fetchCourses() {
    return getAllCourses();
  },

  async fetchCourseById(courseId) {
    return getCourseById(courseId);
  },

  async fetchCourseSyllabus(courseId) {
    return getSyllabusByCourse(courseId);
  },

  async fetchModule(courseId, moduleId) {
    const syllabus = getSyllabusByCourse(courseId);
    return syllabus.find((mod) => mod.id === moduleId) || null;
  },

  async fetchModuleLessons(courseId, moduleId) {
    return getLessonsByModule(courseId, moduleId);
  },

  async fetchLesson(courseId, moduleId, lessonId) {
    return getLessonById(courseId, moduleId, lessonId);
  },
};
