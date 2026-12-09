import { apiClient } from '../../../frontend/src/lib/api/client.js';

export const projectsApi = {
  getHub: async () => {
    const { data } = await apiClient.get('/api/projects/hub');
    return data;
  },
  getDetail: async (projectId) => {
    const { data } = await apiClient.get(`/api/projects/${projectId}`);
    return data;
  },
  startProject: async (projectId) => {
    const { data } = await apiClient.post(`/api/projects/${projectId}/start`);
    return data;
  },
  updateTaskStatus: async (projectId, taskId, status) => {
    const { data } = await apiClient.patch(`/api/projects/${projectId}/tasks/${taskId}`, { status });
    return data;
  },
  addEvidence: async (projectId, payload) => {
    const { data } = await apiClient.post(`/api/projects/${projectId}/evidence`, payload);
    return data;
  },
  deleteEvidence: async (projectId, evidenceId) => {
    const { data } = await apiClient.delete(`/api/projects/${projectId}/evidence/${evidenceId}`);
    return data;
  },
  addNote: async (projectId, payload) => {
    const { data } = await apiClient.post(`/api/projects/${projectId}/notes`, payload);
    return data;
  },
  deleteNote: async (projectId, noteId) => {
    const { data } = await apiClient.delete(`/api/projects/${projectId}/notes/${noteId}`);
    return data;
  },
  saveReport: async (projectId, report) => {
    const { data } = await apiClient.put(`/api/projects/${projectId}/report`, report);
    return data;
  },
  submitProject: async (projectId) => {
    const { data } = await apiClient.post(`/api/projects/${projectId}/submit`);
    return data;
  },
  getMyPortfolio: async () => {
    const { data } = await apiClient.get('/api/projects/portfolio/me');
    return data;
  },
  updateVisibility: async (projectId, visibility) => {
    const { data } = await apiClient.patch(`/api/projects/${projectId}/portfolio-visibility`, {
      visibility,
    });
    return data;
  },
};
