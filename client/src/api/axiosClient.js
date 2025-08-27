import axios from "axios";

const axiosClient = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
  withCredentials: true, // Send cookies automatically
});

// Global 401 handler
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Optional: auto logout logic here
      console.warn("Unauthorized - logging out");
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
