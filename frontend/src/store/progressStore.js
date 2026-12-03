import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const DEFAULT_LESSON_STATE = {
  read: false,
  taskStarted: false,
  taskCompleted: false,
  lessonCompleted: false,
};

const EMPTY_COURSE_PROGRESS = {
  xp: 0,
  currentLesson: { moduleId: '01', lessonId: '01' },
  lessons: {},
};

const makeLessonKey = (moduleId, lessonId) => `${moduleId}:${lessonId}`;

export const useProgressStore = create(
  persist(
    (set, get) => ({
      // Keyed by courseId -> { xp, currentLesson, lessons: { "01:01": {...} } }
      courses: {},

      getCourseProgress: (courseId) => {
        return get().courses[courseId] || EMPTY_COURSE_PROGRESS;
      },

      getLessonProgress: (courseId, moduleId, lessonId) => {
        const course = get().courses[courseId];
        const key = makeLessonKey(moduleId, lessonId);
        return course?.lessons?.[key] || DEFAULT_LESSON_STATE;
      },

      markAsRead: (courseId, moduleId, lessonId) =>
        set((state) => {
          const course = state.courses[courseId] || {
            xp: 0,
            currentLesson: { moduleId, lessonId },
            lessons: {},
          };
          const key = makeLessonKey(moduleId, lessonId);
          const prev = course.lessons[key] || {
            courseId,
            moduleId,
            lessonId,
            ...DEFAULT_LESSON_STATE,
          };

          return {
            courses: {
              ...state.courses,
              [courseId]: {
                ...course,
                currentLesson: { moduleId, lessonId },
                lessons: {
                  ...course.lessons,
                  [key]: { ...prev, read: true },
                },
              },
            },
          };
        }),

      startTask: (courseId, moduleId, lessonId) =>
        set((state) => {
          const course = state.courses[courseId] || {
            xp: 0,
            currentLesson: { moduleId, lessonId },
            lessons: {},
          };
          const key = makeLessonKey(moduleId, lessonId);
          const prev = course.lessons[key] || {
            courseId,
            moduleId,
            lessonId,
            ...DEFAULT_LESSON_STATE,
          };

          return {
            courses: {
              ...state.courses,
              [courseId]: {
                ...course,
                lessons: {
                  ...course.lessons,
                  [key]: { ...prev, taskStarted: true },
                },
              },
            },
          };
        }),

      completeTask: (courseId, moduleId, lessonId) =>
        set((state) => {
          const course = state.courses[courseId] || {
            xp: 0,
            currentLesson: { moduleId, lessonId },
            lessons: {},
          };
          const key = makeLessonKey(moduleId, lessonId);
          const prev = course.lessons[key] || {
            courseId,
            moduleId,
            lessonId,
            ...DEFAULT_LESSON_STATE,
          };

          return {
            courses: {
              ...state.courses,
              [courseId]: {
                ...course,
                lessons: {
                  ...course.lessons,
                  [key]: { ...prev, taskStarted: true, taskCompleted: true },
                },
              },
            },
          };
        }),

      completeLesson: (courseId, moduleId, lessonId, xpReward = 100) =>
        set((state) => {
          const course = state.courses[courseId] || {
            xp: 0,
            currentLesson: { moduleId, lessonId },
            lessons: {},
          };
          const key = makeLessonKey(moduleId, lessonId);
          const prev = course.lessons[key] || {
            courseId,
            moduleId,
            lessonId,
            ...DEFAULT_LESSON_STATE,
          };

          const alreadyCompleted = prev.lessonCompleted;
          const nextXp = alreadyCompleted ? course.xp : course.xp + xpReward;

          return {
            courses: {
              ...state.courses,
              [courseId]: {
                ...course,
                xp: nextXp,
                currentLesson: { moduleId, lessonId },
                lessons: {
                  ...course.lessons,
                  [key]: {
                    ...prev,
                    read: true,
                    taskStarted: true,
                    taskCompleted: true,
                    lessonCompleted: true,
                  },
                },
              },
            },
          };
        }),
    }),
    {
      name: 'career-plus-progress',
    }
  )
);
