import React from "react";
import { Link } from "react-router-dom";
import { images, stables } from "../../../constants";

const SuggestedPosts = ({ header, posts = [], tags = [], className = "" }) => {
  return (
    <div
      className={`w-full shadow-[0_3px_10px_rgb(0,0,0,0.2)] rounded-lg p-4 lg:mt-10 ${className}`}
    >
      <h2 className="font-roboto font-bold text-dark-hard">{header}</h2>
      {posts.length === 0 ? (
        <p className="text-xs text-dark-light mt-4">No other articles yet.</p>
      ) : (
        <div className="grid gap-y-4 mt-5 md:grid-cols-2 md:gap-3 lg:grid-cols-1">
          {posts.map((item) => (
            <Link
              key={item._id}
              to={`/blog/${item.slug}`}
              className="flex space-x-3 flex-nowrap items-center group"
            >
              <img
                src={
                  item.photo ? stables.getPostPicUrl(item.photo) : images.sampleImage
                }
                alt={item.title || "Latest post"}
                className="rounded-lg aspect-square object-cover w-20 shrink-0"
              />
              <div className="flex flex-col min-w-0">
                <p className="font-roboto font-semibold text-sm text-dark-hard group-hover:text-primary transition-colors line-clamp-2">
                  {item.title}
                </p>
                {item.createdAt && (
                  <span className="text-xs opacity-60 mt-1">
                    {new Date(item.createdAt).toLocaleDateString("en-US", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}

      {tags.length > 0 && (
        <>
          <h2 className="font-semibold font-roboto text-dark-hard mt-5">
            Tags:
          </h2>
          <div className="flex flex-wrap gap-2 mt-3">
            {tags.map((item) => (
              <Link
                to={`/blog?tag=${encodeURIComponent(item)}`}
                className="rounded-md px-3 py-1 bg-primary text-xs text-white inline-block font-roboto hover:opacity-90 transition-opacity"
                key={item}
              >
                {item}
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default SuggestedPosts;