import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("gn_jwt");
  config.headers = config.headers ?? {};

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const isFormData = typeof FormData !== "undefined" && config.data instanceof FormData;
  const hasContentType = !!config.headers["Content-Type"] || !!config.headers["content-type"];

  if (!isFormData && !hasContentType) {
    config.headers["Content-Type"] = "application/json";
  }

  return config;
});

export default api;
