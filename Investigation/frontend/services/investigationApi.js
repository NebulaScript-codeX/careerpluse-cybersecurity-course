import { apiClient } from '../../../frontend/src/lib/api/client.js';

export const investigationApi = {
  getDashboard: async () => {
    const { data } = await apiClient.get('/api/investigations/dashboard');
    return data;
  },
  getCaseDetails: async (caseId) => {
    const { data } = await apiClient.get(`/api/investigations/cases/${caseId}`);
    return data;
  },
  startOrResumeCase: async (caseId) => {
    const { data } = await apiClient.post(`/api/investigations/cases/${caseId}/start`);
    return data;
  },
  getEvidence: async (caseId) => {
    const { data } = await apiClient.get(`/api/investigations/cases/${caseId}/evidence`);
    return data;
  },
  markEvidence: async (caseId, evidenceId, payload) => {
    const { data } = await apiClient.patch(
      `/api/investigations/cases/${caseId}/evidence/${evidenceId}`,
      payload
    );
    return data;
  },
  getLogs: async (caseId, params = {}) => {
    const { data } = await apiClient.get(`/api/investigations/cases/${caseId}/logs`, {
      params,
    });
    return data;
  },
  getIpIntel: async (caseId) => {
    const { data } = await apiClient.get(`/api/investigations/cases/${caseId}/ip-intel`);
    return data;
  },
  getTimeline: async (caseId) => {
    const { data } = await apiClient.get(`/api/investigations/cases/${caseId}/timeline`);
    return data;
  },
  getNotes: async (caseId) => {
    const { data } = await apiClient.get(`/api/investigations/cases/${caseId}/notes`);
    return data;
  },
  createNote: async (caseId, payload) => {
    const { data } = await apiClient.post(`/api/investigations/cases/${caseId}/notes`, payload);
    return data;
  },
  updateNote: async (caseId, noteId, payload) => {
    const { data } = await apiClient.put(
      `/api/investigations/cases/${caseId}/notes/${noteId}`,
      payload
    );
    return data;
  },
  deleteNote: async (caseId, noteId) => {
    const { data } = await apiClient.delete(
      `/api/investigations/cases/${caseId}/notes/${noteId}`
    );
    return data;
  },
  submitFindings: async (caseId, payload) => {
    const { data } = await apiClient.post(`/api/investigations/cases/${caseId}/submit`, payload);
    return data;
  },
  getReport: async (caseId) => {
    const { data } = await apiClient.get(`/api/investigations/cases/${caseId}/report`);
    return data;
  },
};
