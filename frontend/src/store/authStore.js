import { create } from 'zustand';
import { studentApi } from '../lib/api/studentApi.js';

const TOKEN_KEY = 'cp_auth_token';

function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
}

function saveToken(token, rememberMe) {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  if (rememberMe) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    sessionStorage.setItem(TOKEN_KEY, token);
  }
}

function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
}

export const useAuthStore = create((set, get) => ({
  token: getStoredToken(),
  student: null,
  enrollment: null,
  enrolled: false,
  initialized: false,
  loading: false,

  async initializeSession() {
    const token = getStoredToken();
    if (!token) {
      set({
        token: null,
        student: null,
        enrollment: null,
        enrolled: false,
        initialized: true,
      });
      return;
    }

    set({ loading: true });
    try {
      const [{ student }, statusRes] = await Promise.all([
        studentApi.getSession(),
        studentApi.getEnrollmentStatus('cybersecurity'),
      ]);
      set({
        token,
        student,
        enrollment: statusRes.enrollment,
        enrolled: statusRes.enrolled,
        initialized: true,
        loading: false,
      });
    } catch {
      clearToken();
      set({
        token: null,
        student: null,
        enrollment: null,
        enrolled: false,
        initialized: true,
        loading: false,
      });
    }
  },

  async login(username, password, rememberMe = true) {
    const { token, student } = await studentApi.login(username, password);
    saveToken(token, rememberMe);
    let enrollment = null;
    let enrolled = false;
    try {
      const statusRes = await studentApi.getEnrollmentStatus('cybersecurity');
      enrollment = statusRes.enrollment;
      enrolled = statusRes.enrolled;
    } catch {
      // ignore
    }
    set({
      token,
      student,
      enrollment,
      enrolled,
      initialized: true,
    });
    return { student, enrolled };
  },

  async autoLoginDemo() {
    if (get().token && get().student) {
      return { student: get().student, enrolled: get().enrolled };
    }
    return get().login('student', 'stu@123', true);
  },

  setStudent(student) {
    set({ student });
  },

  setEnrollment(enrollment) {
    set({
      enrollment,
      enrolled: Boolean(enrollment && enrollment.enrollmentStatus === 'Enrolled'),
    });
  },

  async refreshEnrollment(courseId = 'cybersecurity') {
    try {
      const statusRes = await studentApi.getEnrollmentStatus(courseId);
      set({
        enrollment: statusRes.enrollment,
        enrolled: Boolean(
          statusRes.enrollment && statusRes.enrollment.enrollmentStatus === 'Enrolled'
        ),
      });
      return statusRes.enrollment;
    } catch {
      return null;
    }
  },

  logout() {
    clearToken();
    set({
      token: null,
      student: null,
      enrollment: null,
      enrolled: false,
      initialized: true,
    });
  },
}));
