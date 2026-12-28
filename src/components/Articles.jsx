import React from "react";
import images from "../constants/images";
import stables from "../constants/stables";
import { BsCheckLg } from "react-icons/bs";
import { GoUnverified } from "react-icons/go";
import { Link } from "react-router-dom";

const Articles = ({ post, className = "" }) => {
  const author = post?.user || {};
  const postDate = post?.createdAt ? new Date(post.createdAt) : null;

  return (
    <div className={className}>
      <div className="rounded-xl overflow-hidden h-full flex flex-col shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)]">
        <Link to={`/blog/${post.slug}`}>
          <img
            src={
              post.photo ? stables.getPostPicUrl(post.photo) : images.sampleImage
            }
            alt={post.title || "Article cover"}
            className="w-full object-cover object-center aspect-video"
          />
        </Link>
        <div className="p-6 flex flex-col flex-1">
          <Link to={`/blog/${post.slug}`} className="flex-1">
            <h3 className="text-dark-soft font-bold text-2xl lg:text-3xl px-2">
              {post.title}
            </h3>
            <p className="text-dark-soft font-normal pt-3 px-2 text-md">
              {post.caption}
            </p>
          </Link>
          <div className="flex justify-between flex-nowrap items-center mt-6 px-2">
            <div className="flex items-center gap-x-2">
              <img
                src={
                  author.avatar
                    ? stables.getProfilePicUrl(author.avatar)
                    : images.sampleUserImage
                }
                alt={author.name || "Author"}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex flex-col">
                <h4 className="text-dark-soft font-bold italic text-sm">
                  {author.name || "Anonymous"}
                </h4>
                <div className="flex items-center gap-x-1.5">
                  <span
                    className={`${
                      author.verified ? "bg-[#36B37E]/30" : "bg-[#fc4e4e]/30"
                    } w-fit p-1 rounded-full`}
                  >
                    {author.verified ? (
                      <BsCheckLg className="w-3.5 h-3.5 text-[#36B37E] rounded-xl" />
                    ) : (
                      <GoUnverified className="w-3.5 h-3.5 text-[#fc4e4e] rounded-xl" />
                    )}
                  </span>
                  <span className="italic text-xs text-dark-light">
                    {author.verified ? "Verified" : "Unverified"} writer
                  </span>
                </div>
              </div>
            </div>
            {postDate && (
              <span className="italic font-bold text-dark-light text-sm">
                {postDate.getDate()}{" "}
                {postDate.toLocaleString("default", { month: "long" })}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Articles;