import { apiClient } from '../../../frontend/src/lib/api/client.js';

export const ctfApi = {
  getChallenges: async () => {
    const { data } = await apiClient.get('/api/ctf/challenges');
    return data;
  },
  submitFlag: async (challengeId, flag) => {
    const { data } = await apiClient.post(`/api/ctf/challenges/${challengeId}/submit`, { flag });
    return data;
  },
  unlockHint: async (challengeId, hintId) => {
    const { data } = await apiClient.post(`/api/ctf/challenges/${challengeId}/hints/${hintId}`);
    return data;
  },
  downloadFile: async (challengeId, fileName) => {
    const response = await apiClient.get(`/api/ctf/challenges/${challengeId}/files/${fileName}`, {
      responseType: 'blob',
    });
    const url = URL.createObjectURL(response.data);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  },
  getLeaderboard: async () => {
    const { data } = await apiClient.get('/api/ctf/leaderboard');
    return data;
  },
};
