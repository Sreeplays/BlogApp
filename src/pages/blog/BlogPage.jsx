import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FiSearch, FiX } from "react-icons/fi";
import MainLayout from "../../components/MainLayout";
import Articles from "../../components/Articles";
import ArticleDetailSkeleton from "../../components/ArticleDetailSkeleton";
import ErrorHandler from "../../components/ErrorHandler";
import { getAllPosts } from "../../services/index/posts";

const PAGE_SIZE = 9;

const BlogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const tag = searchParams.get("tag") || "";
  const rawPage = Number.parseInt(searchParams.get("page") || "1", 10);
  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

  const [searchInput, setSearchInput] = useState(search);

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  const { data: posts = [], isLoading, isError, error } = useQuery({
    queryKey: ["posts", { search, category, tag, page, limit: PAGE_SIZE }],
    queryFn: () => getAllPosts({ search, category, tag, page, limit: PAGE_SIZE }),
  });

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        next.set(key, String(value));
      } else {
        next.delete(key);
      }
    });
    setSearchParams(next);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParams({ search: searchInput.trim(), page: "" });
  };

  const clearAllFilters = () => {
    setSearchInput("");
    setSearchParams({});
  };

  const hasActiveFilters = Boolean(search || category || tag);
  const hasNextPage = posts.length === PAGE_SIZE;

  return (
    <MainLayout>
      <section className="container mx-auto px-5 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-extrabold font-roboto text-dark-hard">
              All Articles
            </h1>
            <p className="text-dark-light mt-1">
              Explore stories, tutorials, and ideas from Sreeplays.
            </p>
          </div>
          <form
            onSubmit={handleSearchSubmit}
            className="flex w-full md:w-auto gap-2"
          >
            <div className="relative flex-1 md:w-72">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#959EAD] w-4 h-4" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-primary text-dark-soft"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-primary text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Search
            </button>
          </form>
        </div>

        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-sm text-dark-light font-medium">
              Filters:
            </span>
            {search && (
              <button
                type="button"
                onClick={() => updateParams({ search: "", page: "" })}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold"
              >
                Search: "{search}" <FiX className="w-3.5 h-3.5" />
              </button>
            )}
            {category && (
              <button
                type="button"
                onClick={() => updateParams({ category: "", page: "" })}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold"
              >
                Category: {category} <FiX className="w-3.5 h-3.5" />
              </button>
            )}
            {tag && (
              <button
                type="button"
                onClick={() => updateParams({ tag: "", page: "" })}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold"
              >
                Tag: {tag} <FiX className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs text-red-500 hover:underline ml-2 font-medium"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-10">
          {isLoading ? (
            [...Array(6)].map((_, index) => (
              <ArticleDetailSkeleton key={index} />
            ))
          ) : isError ? (
            <div className="col-span-full">
              <ErrorHandler message={error?.message || "Could not load posts"} />
            </div>
          ) : posts.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-dark-light mb-4">
                No articles matched your criteria.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="px-4 py-2 rounded-lg border border-primary text-primary font-medium hover:bg-primary hover:text-white transition-colors"
                >
                  Show all articles
                </button>
              )}
            </div>
          ) : (
            posts.map((post) => (
              <Articles key={post._id} post={post} className="w-full" />
            ))
          )}
        </div>

        {(page > 1 || hasNextPage) && !isLoading && !isError && (
          <div className="flex items-center justify-center gap-4 pt-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => updateParams({ page: page > 2 ? page - 1 : "" })}
              className="px-4 py-2 rounded-lg border border-dark-soft text-dark-soft font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-dark-soft hover:text-white transition-colors"
            >
              Previous
            </button>
            <span className="text-sm font-medium text-dark-light">
              Page {page}
            </span>
            <button
              type="button"
              disabled={!hasNextPage}
              onClick={() => updateParams({ page: page + 1 })}
              className="px-4 py-2 rounded-lg border border-dark-soft text-dark-soft font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-dark-soft hover:text-white transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </section>
    </MainLayout>
  );
};

export default BlogPage;
