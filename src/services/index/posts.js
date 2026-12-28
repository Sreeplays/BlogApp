import api, { getApiErrorMessage } from "../api";

export const getAllPosts = async (options = {}) => {
  try {
    // Support legacy numeric call: getAllPosts(3)
    const params =
      typeof options === "number"
        ? { limit: options }
        : {
            ...(options.limit ? { limit: options.limit } : {}),
            ...(options.page ? { page: options.page } : {}),
            ...(options.search ? { search: options.search } : {}),
            ...(options.category ? { category: options.category } : {}),
            ...(options.tag ? { tag: options.tag } : {}),
          };

    const { data } = await api.get("/api/posts", { params });
    return Array.isArray(data) ? data : [];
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
