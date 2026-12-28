import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
});

export const getApiErrorMessage = (error) => {
  return error?.response?.data?.message || error?.message || "Something went wrong";
};

export default api;
