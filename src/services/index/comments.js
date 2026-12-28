import api, { getApiErrorMessage } from "../api";

export const getCommentsByPost = async ({ slug }) => {
  try {
    const { data } = await api.get(`/api/comments/${encodeURIComponent(slug)}`);
    return data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};

export const createComment = async ({ desc, slug, parent = null, replyOnUser = null }) => {
  try {
    const { data } = await api.post("/api/comments", {
      desc,
      slug,
      parent,
      replyOnUser,
    });
    return data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};

export const updateComment = async ({ commentId, desc }) => {
  try {
    const { data } = await api.put(`/api/comments/${encodeURIComponent(commentId)}`, {
      desc,
    });
    return data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};

export const deleteComment = async ({ commentId }) => {
  try {
    const { data } = await api.delete(`/api/comments/${encodeURIComponent(commentId)}`);
    return data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};
