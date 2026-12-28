const trimTrailingSlash = (url) => (url.endsWith("/") ? url : `${url}/`);

const apiOrigin = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

const PROFILE_PIC_DEFAULT_URL = trimTrailingSlash(
  import.meta.env.VITE_PROFILE_PIC_URL ||
    (apiOrigin ? `${apiOrigin}/uploads/profile/` : "/uploads/profile/")
);

const POST_PIC_DEFAULT_URL = trimTrailingSlash(
  import.meta.env.VITE_POST_PIC_URL ||
    (apiOrigin ? `${apiOrigin}/uploads/postUploads/` : "/uploads/postUploads/")
);

const isAbsoluteUrl = (value) => /^https?:\/\//i.test(value);

export const getProfilePicUrl = (avatar) => {
  if (!avatar) return "";
  return isAbsoluteUrl(avatar) ? avatar : `${PROFILE_PIC_DEFAULT_URL}${avatar}`;
};

export const getPostPicUrl = (photo) => {
  if (!photo) return "";
  return isAbsoluteUrl(photo) ? photo : `${POST_PIC_DEFAULT_URL}${photo}`;
};

const stables = {
  PROFILE_PIC_DEFAULT_URL,
  POST_PIC_DEFAULT_URL,
  getProfilePicUrl,
  getPostPicUrl,
};

export default stables;