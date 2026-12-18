import apiClient from './client';

export const coursesApi = {
  async getAll() {
    const { data } = await apiClient.get('/courses');
    return data;
  },

  async getById(id) {
    const { data } = await apiClient.get(`/courses/${id}`);
    return data;
  },

  async create(coursePayload) {
    const now = new Date().toISOString();
    const { data } = await apiClient.post('/courses', {
      ...coursePayload,
      createdAt: now,
      updatedAt: now,
    });
    return data;
  },

  async update(id, coursePayload) {
    const now = new Date().toISOString();
    const { data } = await apiClient.put(`/courses/${id}`, {
      ...coursePayload,
      id,
      createdAt: coursePayload.createdAt || now,
      updatedAt: now,
    });
    return data;
  },

  async patch(id, partialPayload) {
    const now = new Date().toISOString();
    const { data } = await apiClient.patch(`/courses/${id}`, {
      ...partialPayload,
      updatedAt: now,
    });
    return data;
  },

  async remove(id) {
    await apiClient.delete(`/courses/${id}`);
    return id;
  },
};
