import { apiClient } from './client.js';

export const studentApi = {
  async login(username, password) {
    const { data } = await apiClient.post('/api/auth/login', {
      username,
      password,
    });
    return data;
  },

  async getSession() {
    const { data } = await apiClient.get('/api/auth/me');
    return data;
  },

  async getProfile() {
    const { data } = await apiClient.get('/api/student/profile');
    return data;
  },

  async updateProfile(updates) {
    const { data } = await apiClient.put('/api/student/profile', updates);
    return data;
  },

  async checkEligibility(courseId = 'cybersecurity') {
    const { data } = await apiClient.post('/api/eligibility/check', {
      courseId,
    });
    return data;
  },

  async getEnrollmentStatus(courseId = 'cybersecurity') {
    const { data } = await apiClient.get('/api/enrollment/status', {
      params: { courseId },
    });
    return data;
  },

  async enrollFreeCourse(courseId = 'cybersecurity') {
    const { data } = await apiClient.post('/api/enrollment/enroll', {
      courseId,
    });
    return data;
  },

  async getLabProgress(courseId = 'cybersecurity') {
    const { data } = await apiClient.get('/api/progress/labs', {
      params: { courseId },
    });
    return data;
  },

  async recordLabAttempt({ courseSlug = 'cybersecurity', labId, hintIndex } = {}) {
    const { data } = await apiClient.post('/api/progress/labs/attempt', {
      courseSlug,
      labId,
      hintIndex,
    });
    return data;
  },

  async submitLabSolution({ courseSlug = 'cybersecurity', labId, flag, xpReward = 50, passed = true } = {}) {
    const { data } = await apiClient.post('/api/progress/labs/submit', {
      courseSlug,
      labId,
      flag,
      xpReward,
      passed,
    });
    return data;
  },

  async getProgress(courseId = 'cybersecurity') {
    const { data } = await apiClient.get('/api/progress', {
      params: { courseId },
    });
    return data;
  },

  async visitLesson(payload) {
    const { data } = await apiClient.post('/api/progress/lesson/visit', payload);
    return data;
  },

  async getLessonContent(lessonId) {
    const { data } = await apiClient.get(
      `/api/progress/lesson/${encodeURIComponent(lessonId)}/content`
    );
    return data;
  },

  async getLessonAssessment(lessonId, { retest = false } = {}) {
    const { data } = await apiClient.get(
      `/api/progress/lesson/${encodeURIComponent(lessonId)}/assessment`,
      { params: retest ? { retest: 'true' } : undefined }
    );
    return data;
  },

  async markLessonAsRead(payload) {
    const { data } = await apiClient.post('/api/progress/lesson/mark-read', payload);
    return data;
  },

  async submitLessonQuiz(payload) {
    const { data } = await apiClient.post('/api/progress/lesson/quiz', payload);
    return data;
  },

  async completeLesson(payload) {
    const { data } = await apiClient.post('/api/progress/lesson/complete', payload);
    return data;
  },

  async updateStudyPlan(payload) {
    const { data } = await apiClient.put('/api/progress/study-plan', payload);
    return data;
  },
};
