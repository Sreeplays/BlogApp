import React from "react";
import { Link } from "react-router-dom";
import MainLayout from "../components/MainLayout";

const NotFoundPage = () => {
  return (
    <MainLayout>
      <section className="container mx-auto px-5 py-24 text-center">
        <p className="text-primary font-bold text-lg mb-2">404</p>
        <h1 className="text-4xl font-extrabold font-roboto text-dark-hard mb-4">
          Page not found
        </h1>
        <p className="text-dark-light max-w-md mx-auto mb-8">
          Sorry, we couldn't find the page you're looking for. It may have been
          moved or removed.
        </p>
        <div className="flex justify-center gap-3">
          <Link
            to="/"
            className="px-5 py-2.5 rounded-lg bg-primary text-white font-semibold hover:opacity-90 transition-opacity"
          >
            Back to Home
          </Link>
          <Link
            to="/blog"
            className="px-5 py-2.5 rounded-lg border border-dark-soft text-dark-soft font-semibold hover:bg-dark-soft hover:text-white transition-colors"
          >
            Browse Articles
          </Link>
        </div>
      </section>
    </MainLayout>
  );
};

export default NotFoundPage;
