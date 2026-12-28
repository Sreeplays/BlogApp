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
import { getSinglePosts } from "../../services/index/posts.js";
import stables from "../../constants/stables.js";
import ErrorHandler from "../../components/ErrorHandler.jsx";
import { useSelector } from "react-redux";

const postsData = [
  {
    _id: "sample-1",
    title: "Future Of Work",
    image: images.postImage,
    createdAt: "2024-06-25",
  },
  {
    _id: "sample-2",
    title: "Future Of Work",
    image: images.postImage2,
    createdAt: "2024-06-25",
  },
  {
    _id: "sample-3",
    title: "Future Of Work",
    image: images.postImage,
    createdAt: "2024-06-25",
  },
  {
    _id: "sample-4",
    title: "Future Of Work",
    image: images.postImage2,
    createdAt: "2024-06-25",
  },
];

const tagsData = ["Technical", "Development", "Ai Technologies", "Ai Growth"];

const ArticleDetailPage = () => {
  const navigate = useNavigate();
  const userState = useSelector((state) => state.user);
  const { slug } = useParams();

  const { data, isLoading, isError, error } = useQuery({
    queryFn: () => getSinglePosts({ slug }),
    queryKey: ["blog", slug],
    enabled: Boolean(slug),
  });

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
  const shareTitle = encodeURIComponent(data?.title || "Blog Post");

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
          <section className="container mx-auto max-w-5xl flex flex-col px-5 py-5 items-center lg:flex-row lg:items-start lg:gap-x-3">
            <article className="flex-1 w-full">
              <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
                className="mb-4"
              >
                <BiSolidArrowFromRight className="w-6 h-6 text-opacity-80 text-gray-800" />
              </button>
              <img
                className="rounded-2xl w-full lg:w-1/2 border border-transparent shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_10px_10px_30px_4px_rgba(45,78,255,0.15)]"
                src={
                  data?.photo
                    ? stables.POST_PIC_DEFAULT_URL + data.photo
                    : images.sampleImage
                }
                alt={data?.title || "Article image"}
              />
              <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                {data?.categories?.map((category, index) => (
                  <Link
                    key={category._id || category.name || index}
                    to={`/blog?category=${encodeURIComponent(category.name)}`}
                    className="text-primary font-roboto text-sm inline-block"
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
              <CommentsContainer loggedUserId={userState?.userInfo?._id} />
            </article>
            <div>
              <SuggestedPosts
                header="Latest Articles"
                posts={postsData}
                tags={tagsData}
              />
              <div>
                <SocialButtons url={shareUrl} title={shareTitle} />
              </div>
            </div>
          </section>
        </MainLayout>
      )}
    </>
  );
};

export default ArticleDetailPage;
