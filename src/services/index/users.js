import api, { getApiErrorMessage } from "../api";

export const signUp = async ({ name, email, password }) => {
  try {
    const { data } = await api.post("/api/users/register", {
      name,
      email,
      password,
    });
    return data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};

export const login = async ({ email, password }) => {
  try {
    const { data } = await api.post("/api/users/login", {
      email,
      password,
    });
    return data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};

export const getUserProfile = async ({ token } = {}) => {
  try {
    const config = token
      ? { headers: { Authorization: `Bearer ${token}` } }
      : undefined;
    const { data } = await api.get("/api/users/profile", config);
    return data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};

export const updateUserProfile = async ({ token, userData }) => {
  try {
    const config = token
      ? { headers: { Authorization: `Bearer ${token}` } }
      : undefined;
    const { data } = await api.put("/api/users/profile/update", userData, config);
    return data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};

export const updateUserProfilePicture = async ({ token, formData }) => {
  try {
    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    };
    const { data } = await api.put(
      "/api/users/profile/update/picture",
      formData,
      config
    );
    return data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};