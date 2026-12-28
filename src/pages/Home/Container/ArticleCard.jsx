import React from "react";
import { Link } from "react-router-dom";
import Articles from "../../../components/Articles";
import { BiArrowFromLeft } from "react-icons/bi";
import { useQuery } from "@tanstack/react-query";
import { getAllPosts } from "../../../services/index/posts";
import ArticleDetailSkeleton from "../../../components/ArticleDetailSkeleton";
import ErrorHandler from "../../../components/ErrorHandler";

const ArticleCard = () => {
  const {
    data,
    isLoading: postLoading,
    isError: postError,
    error,
  } = useQuery({
    queryFn: () => getAllPosts(3),
    queryKey: ["posts", { limit: 3 }],
  });

  const posts = Array.isArray(data) ? data : [];

  return (
    <div className="flex flex-col container mx-auto py-10">
      <h2 className="text-4xl text-dark-hard font-extrabold font-roboto pl-0.5 md:pl-4 pb-6 text-center md:text-left">
        Recent Posts
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 md:gap-x-3 lg:gap-x-5 gap-x-2 gap-y-5 px-5 pb-10">
        {postLoading ? (
          [...Array(3)].map((_, index) => <ArticleDetailSkeleton key={index} />)
        ) : postError ? (
          <div className="col-span-full">
            <ErrorHandler message={error?.message || "Could not load posts"} />
          </div>
        ) : posts.length === 0 ? (
          <p className="col-span-full text-center text-dark-light py-6">
            No articles published yet.
          </p>
        ) : (
          posts.map((post) => (
            <Articles key={post._id} post={post} className="w-full" />
          ))
        )}
      </div>
      <Link
        to="/blog"
        className="mx-auto flex justify-center items-center text-primary border-primary py-2 px-5 border-2 text-center rounded-md hover:bg-primary hover:text-white transition-colors group"
      >
        More Articles{" "}
        <BiArrowFromLeft className="w-4 h-4 text-primary group-hover:text-white flex mx-2 mt-0.5 transition-colors" />
      </Link>
    </div>
  );
};

export default ArticleCard;
