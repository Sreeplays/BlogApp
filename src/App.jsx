import React, { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./components/ProtectedRoute";
import Loader from "./components/Loader";

const Home = lazy(() => import("./pages/Home/Home"));
const BlogPage = lazy(() => import("./pages/blog/BlogPage"));
const ArticleDetailPage = lazy(() =>
  import("./pages/ArticleDetailing/ArticleDetailPage")
);
const RegisterPage = lazy(() => import("./pages/register/RegisterPage"));
const LoginPage = lazy(() => import("./pages/login/LoginPage"));
const ProfilePage = lazy(() => import("./pages/profile/ProfilePage"));
const UpdateProfile = lazy(() =>
  import("./pages/updateProfile/UpdateProfile")
);
const StaticPage = lazy(() => import("./pages/StaticPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function App() {
  return (
    <>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route element={<Home />} path="/" />
          <Route element={<BlogPage />} path="/blog" />
          <Route element={<ArticleDetailPage />} path="/blog/:slug" />
          <Route element={<RegisterPage />} path="/register" />
          <Route element={<LoginPage />} path="/login" />
          <Route element={<StaticPage page="about" />} path="/about" />
          <Route element={<StaticPage page="contact" />} path="/contact" />
          <Route element={<StaticPage page="faq" />} path="/faq" />
          <Route element={<StaticPage page="terms" />} path="/terms" />
          <Route element={<StaticPage page="privacy" />} path="/privacy" />
          <Route
            element={<StaticPage page="forgot-password" />}
            path="/forgot-password"
          />
          <Route
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
            path="/profile"
          />
          <Route
            element={
              <ProtectedRoute>
                <UpdateProfile />
              </ProtectedRoute>
            }
            path="/update_profile"
          />
          <Route element={<NotFoundPage />} path="*" />
        </Routes>
      </Suspense>
      <Toaster />
    </>
  );
}

export default App;
