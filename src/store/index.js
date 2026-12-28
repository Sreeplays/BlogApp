import { configureStore } from "@reduxjs/toolkit";
import { userReducers } from "./reducer/userReducers";

const getUserInfoLocal = () => {
  try {
    const raw = localStorage.getItem("account");
    return raw ? JSON.parse(raw) : null;
  } catch {
    localStorage.removeItem("account");
    return null;
  }
};

const initialState = {
  user: { userInfo: getUserInfoLocal() },
};

const store = configureStore({
  reducer: {
    user: userReducers,
  },
  preloadedState: initialState,
});

export default store;