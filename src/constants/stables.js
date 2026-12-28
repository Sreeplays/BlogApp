const trimTrailingSlash = (url) => (url.endsWith("/") ? url : `${url}/`);

const apiOrigin = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

const PROFILE_PIC_DEFAULT_URL = trimTrailingSlash(
  import.meta.env.VITE_PROFILE_PIC_URL ||
    (apiOrigin ? `${apiOrigin}/uploads/profile/` : "http://localhost:5000/uploads/profile/")
);

const POST_PIC_DEFAULT_URL = trimTrailingSlash(
  import.meta.env.VITE_POST_PIC_URL ||
    (apiOrigin ? `${apiOrigin}/uploads/postUploads/` : "http://localhost:5000/uploads/postUploads/")
);

const stables = { PROFILE_PIC_DEFAULT_URL, POST_PIC_DEFAULT_URL };

export default stables;