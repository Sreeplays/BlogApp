import React, { useMemo } from "react";
import StarterKit from "@tiptap/starter-kit";
import { generateHTML } from "@tiptap/html";
import parse from "html-react-parser";
import DOMPurify from "dompurify";
import Loader from "../../components/Loader.jsx";
import MainLayout from "../../components/MainLayout.jsx";
import { BiSolidArrowFromRight } from "react-icons/bi";
import images from "../../constants/images.js";
import { Link, useNavigate, useParams } from "react-router-dom";
import SuggestedPosts from "./SuggestedPosts/suggestedPosts.jsx";
import CommentsContainer from "../../components/Comments-Comp/commentsContainer.jsx";
import SocialButtons from "../../components/SocialButtons.jsx";
import { useQuery } from "@tanstack/react-query";
import { getAllPosts, getSinglePosts } from "../../services/index/posts.js";
import stables from "../../constants/stables.js";
import ErrorHandler from "../../components/ErrorHandler.jsx";
import { useSelector } from "react-redux";

const ArticleDetailPage = () => {
  const navigate = useNavigate();
  const userState = useSelector((state) => state.user);
  const { slug } = useParams();

  const { data, isLoading, isError, error } = useQuery({
    queryFn: () => getSinglePosts({ slug }),
    queryKey: ["blog", slug],
    enabled: Boolean(slug),
  });

  const { data: latestPostsData = [] } = useQuery({
    queryFn: () => getAllPosts({ limit: 5 }),
    queryKey: ["posts", { limit: 5 }],
  });

  const suggestedPosts = useMemo(() => {
    const list = Array.isArray(latestPostsData) ? latestPostsData : [];
    return list.filter((item) => item.slug !== slug).slice(0, 4);
  }, [latestPostsData, slug]);

  const tags = useMemo(() => {
    const tagSet = new Set();
    if (Array.isArray(data?.tags)) {
      data.tags.forEach((t) => t && tagSet.add(t));
    }
    if (Array.isArray(latestPostsData)) {
      latestPostsData.forEach((post) => {
        if (Array.isArray(post.tags)) {
          post.tags.forEach((t) => t && tagSet.add(t));
        }
      });
    }
    return Array.from(tagSet).slice(0, 10);
  }, [data, latestPostsData]);

  const body = useMemo(() => {
    if (!data?.body?.type || !data?.body?.content) return null;
    try {
      const html = generateHTML(data.body, [StarterKit]);
      const sanitized = DOMPurify.sanitize(html);
      return parse(sanitized);
    } catch {
      return null;
    }
  }, [data]);

  const shareUrl =
    typeof window !== "undefined" ? encodeURI(window.location.href) : "";
  const shareTitle = encodeURIComponent(data?.title || "Sreeplays Article");

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : isError ? (
        <MainLayout>
          <div className="py-20 px-5">
            <ErrorHandler
              message={error?.message || "Couldn't fetch data for this post :("}
            />
          </div>
        </MainLayout>
      ) : (
        <MainLayout>
          <section className="container mx-auto max-w-5xl flex flex-col px-5 py-8 items-center lg:flex-row lg:items-start lg:gap-x-6">
            <article className="flex-1 w-full min-w-0">
              <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
                className="mb-4"
              >
                <BiSolidArrowFromRight className="w-6 h-6 text-opacity-80 text-gray-800" />
              </button>
              <img
                className="rounded-2xl w-full lg:max-w-lg border border-transparent shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_10px_10px_30px_4px_rgba(45,78,255,0.15)]"
                src={
                  data?.photo
                    ? stables.getPostPicUrl(data.photo)
                    : images.sampleImage
                }
                alt={data?.title || "Article image"}
              />
              <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                {data?.categories?.map((category, index) => (
                  <Link
                    key={category._id || category.name || index}
                    to={`/blog?category=${encodeURIComponent(category.name)}`}
                    className="text-primary font-roboto text-sm inline-block hover:underline"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
              <h1 className="text-3xl font-bold font-roboto mt-2 text-dark-hard">
                {data?.title}
              </h1>
              <div className="mt-4 text-dark-soft mb-10 prose prose-sm md:prose-base max-w-none leading-7">
                {body}
              </div>
              <CommentsContainer
                slug={slug}
                loggedUserId={userState?.userInfo?._id}
                isAdmin={Boolean(userState?.userInfo?.admin)}
              />
            </article>
            <aside className="w-full lg:w-[300px] shrink-0 mt-8 lg:mt-0">
              <SuggestedPosts
                header="Latest Articles"
                posts={suggestedPosts}
                tags={tags}
              />
              <SocialButtons url={shareUrl} title={shareTitle} />
            </aside>
          </section>
        </MainLayout>
      )}
    </>
  );
};

export default ArticleDetailPage;
