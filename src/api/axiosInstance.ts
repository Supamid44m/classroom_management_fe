import axios from "axios";

const API_VERSION = "v1";

const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_BACKEND_URL ?? "http://localhost:3000"}/${API_VERSION}`,
  timeout: 5000,
  headers: { "X-Custom-Header": "classroom" },
});

export default axiosInstance;
