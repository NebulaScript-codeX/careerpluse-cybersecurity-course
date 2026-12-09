import { apiClient } from '../../../frontend/src/lib/api/client.js';

export const careerKitApi = {
  getDashboard: async () => {
    const { data } = await apiClient.get('/api/career-kit/dashboard');
    return data;
  },
  selectCareerPath: async (careerPath) => {
    const { data } = await apiClient.put('/api/career-kit/career-path', { careerPath });
    return data;
  },
  updateCertStatus: async (certId, status) => {
    const { data } = await apiClient.patch(`/api/career-kit/certifications/${certId}`, { status });
    return data;
  },
  saveResume: async (resume) => {
    const { data } = await apiClient.put('/api/career-kit/resume', resume);
    return data;
  },
  submitInterview: async (role, answers) => {
    const { data } = await apiClient.post('/api/career-kit/interview/submit', { role, answers });
    return data;
  },
  addJob: async (job) => {
    const { data } = await apiClient.post('/api/career-kit/jobs', job);
    return data;
  },
  deleteJob: async (appId) => {
    const { data } = await apiClient.delete(`/api/career-kit/jobs/${appId}`);
    return data;
  },
  toggleRoadmap: async (stageId) => {
    const { data } = await apiClient.post(`/api/career-kit/roadmap/${stageId}/toggle`);
    return data;
  },
};
