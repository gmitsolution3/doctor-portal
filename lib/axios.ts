import axios from "axios";

const isServer = typeof window === "undefined";

const axiosInstance = axios.create({
  baseURL: isServer
    ? process.env.NEXT_PUBLIC_API_BASE_URL
      ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/api`
      : "http://localhost:3000/api"
    : "/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Extract only what you need
    const customError = {
      message: error.response?.data?.message || "An error occurred",
      errors: error.response?.data?.errors,
      status: error.response?.status,
      // Add any other backend-specific fields
      ...error.response?.data,
    };

    // You can throw this custom error or return a rejected promise
    return Promise.reject(customError);
  },
);

export default axiosInstance;
