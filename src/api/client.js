import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Extracts a clean, user-friendly error message from an Axios error.
 */
export function getErrorMessage(error, fallback = 'An unexpected error occurred.') {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      const serverMsg = error.response.data?.message || error.response.data?.error;
      if (serverMsg) return serverMsg;
      if (error.response.status === 404) return 'The requested resource was not found.';
      return `Request failed (${error.response.status}).`;
    }
    if (error.request) {
      return 'Unable to reach the Campus Flow API server. Make sure json-server is running.';
    }
    return error.message || fallback;
  }
  return error?.message || fallback;
}

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalizedError = new Error(getErrorMessage(error));
    normalizedError.cause = error;
    normalizedError.status = error?.response?.status;
    return Promise.reject(normalizedError);
  }
);

export default apiClient;
