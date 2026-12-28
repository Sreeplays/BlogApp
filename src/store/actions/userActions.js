import { userActions } from "../reducer/userReducers";

export const userLogout = () => (dispatch) => {
  dispatch(userActions.resetUserInfo());
  localStorage.removeItem("account");
};