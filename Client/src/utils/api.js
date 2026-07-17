import axios from "axios";

// In development the Vite proxy forwards this to the API server. This keeps
// browser requests same-origin and prevents CORS errors when Vite uses a
// different port (for example, when 5173 is already occupied).
const apiBaseUrl =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "/api" : "http://localhost:5000/api");

// Create custom axios instance
const API = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true, // Allow cookies to be sent
});

// Interceptor to attach token to headers if it exists in localStorage (fallback option)
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;
