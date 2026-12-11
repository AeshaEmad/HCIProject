import apiClient from './client';

export const tasksApi = {
  async getAll() {
    const { data } = await apiClient.get('/tasks');
    return data;
  },

  async getById(id) {
    const { data } = await apiClient.get(`/tasks/${id}`);
    return data;
  },

  async create(taskPayload) {
    const now = new Date().toISOString();
    const { data } = await apiClient.post('/tasks', {
      ...taskPayload,
      createdAt: now,
      updatedAt: now,
    });
    return data;
  },

  async update(id, taskPayload) {
    const now = new Date().toISOString();
    const { data } = await apiClient.put(`/tasks/${id}`, {
      ...taskPayload,
      id,
      createdAt: taskPayload.createdAt || now,
      updatedAt: now,
    });
    return data;
  },

  async patch(id, partialPayload) {
    const now = new Date().toISOString();
    const { data } = await apiClient.patch(`/tasks/${id}`, {
      ...partialPayload,
      updatedAt: now,
    });
    return data;
  },

  async remove(id) {
    await apiClient.delete(`/tasks/${id}`);
    return id;
  },
};
