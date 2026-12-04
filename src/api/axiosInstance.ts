import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL ?? "http://localhost:3000",
  timeout: 5000,
  headers: { "X-Custom-Header": "classroom" },
});


export default axiosInstance;