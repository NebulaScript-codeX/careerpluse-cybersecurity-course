import { apiClient } from '../../../frontend/src/lib/api/client.js';

export const securityToolsApi = {
  dnsLookup: async (domain, type = 'A') => {
    const { data } = await apiClient.get('/api/tools/dns', { params: { domain, type } });
    return data;
  },
  getActivity: async () => {
    const { data } = await apiClient.get('/api/tools/activity');
    return data;
  },
  recordUsage: async (toolId, toolName) => {
    const { data } = await apiClient.post('/api/tools/activity/use', { toolId, toolName });
    return data;
  },
  toggleFavorite: async (toolId) => {
    const { data } = await apiClient.post('/api/tools/activity/favorite', { toolId });
    return data;
  },
  completeExercise: async (exerciseId) => {
    const { data } = await apiClient.post(`/api/tools/exercises/${exerciseId}/complete`);
    return data;
  },
};
