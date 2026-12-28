import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
});

let onUnauthorizedHandler = null;

export const setUnauthorizedHandler = (handler) => {
  onUnauthorizedHandler = handler;
};

api.interceptors.request.use((config) => {
  if (!config.headers?.Authorization) {
    try {
      const raw = localStorage.getItem("account");
      const account = raw ? JSON.parse(raw) : null;
      if (account?.token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${account.token}`;
      }
    } catch {
      localStorage.removeItem("account");
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const url = error?.config?.url || "";
    const isAuthEndpoint =
      url.includes("/api/users/login") || url.includes("/api/users/register");

    if (status === 401 && !isAuthEndpoint && onUnauthorizedHandler) {
      onUnauthorizedHandler();
    }

    return Promise.reject(error);
  }
);

export const getApiErrorMessage = (error) => {
  return error?.response?.data?.message || error?.message || "Something went wrong";
};

export default api;
