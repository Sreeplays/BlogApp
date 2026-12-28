import api, { getApiErrorMessage } from "../api";

export const getAllPosts = async (limit) => {
  try {
    const query = limit ? `?limit=${encodeURIComponent(limit)}` : "";
    const { data } = await api.get(`/api/posts${query}`);
    return data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};

export const getSinglePosts = async ({ slug }) => {
  try {
    const { data } = await api.get(`/api/posts/${encodeURIComponent(slug)}`);
    return data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};
