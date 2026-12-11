import apiClient from './client';

export const profileApi = {
  async get() {
    const { data } = await apiClient.get('/profile');
    return data;
  },

  async update(profilePayload) {
    const { data } = await apiClient.put('/profile', profilePayload);
    return data;
  },

  async patch(partialPayload) {
    const { data } = await apiClient.patch('/profile', partialPayload);
    return data;
  },
};
