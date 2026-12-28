import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { setUnauthorizedHandler } from "./services/api.js";
import { userLogout } from "./store/actions/userActions.js";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

setUnauthorizedHandler(() => {
  const hasUser = Boolean(store.getState().user?.userInfo);
  store.dispatch(userLogout());
  queryClient.clear();
  if (hasUser) {
    toast.error("Your session expired. Please log in again.");
  }
  if (window.location.pathname !== "/login") {
    window.location.assign("/login");
  }
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ErrorBoundary>
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            <App />
          </QueryClientProvider>
        </Provider>
      </ErrorBoundary>
    </BrowserRouter>
  </React.StrictMode>
);
