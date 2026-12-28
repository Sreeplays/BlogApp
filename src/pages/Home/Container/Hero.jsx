import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import images from "../../../constants/images";
import { FiSearch } from "react-icons/fi";

const POPULAR_TAGS = ["Design", "Tech Related", "Events"];

const Hero = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/blog?search=${encodeURIComponent(trimmed)}` : "/blog");
  };

  return (
    <section className="container mx-auto flex flex-col px-5 py-5 lg:flex-row items-center">
      <div className="mt-10 lg:w-1/2">
        <h1 className="font-roboto text-dark-soft text-4xl text-center font-extrabold md:text-6xl lg:text-left lg:max-w-[540px]">
          Read. Reflect. Repeat.
        </h1>
        <p className="text-dark-light text-md text-center mt-4 md:text-xl lg:text-left">
          Welcome to Sreeplays – Your hub for engaging reads! Dive into a world
          where every article is crafted to inspire, inform, and entertain.
          Whether you're here to explore new ideas, stay updated with the latest
          trends, or simply enjoy a good read, Sreeplays is your go-to
          destination. Happy reading!
        </p>
        <p className="italic font-light pl-2 xs:text-sm text-center lg:text-start mt-2">
          *Built by{" "}
          <span className="underline font-semibold text-dark-light">
            <a
              href="https://github.com/Sreeplays"
              target="_blank"
              rel="noreferrer"
            >
              @Sreeplays
            </a>
          </span>
        </p>

        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-3 mt-10 items-center lg:items-start max-w-md mx-auto lg:mx-0"
        >
          <div className="relative flex-1 w-full">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#959EAD]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="py-3 placeholder:font-bold placeholder:text-[#959EAD] font-semibold text-dark-soft pl-11 pr-4 w-full shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_10px_10px_30px_4px_rgba(45,78,255,0.15)] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40"
              placeholder="Search articles..."
            />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto bg-primary text-white font-semibold rounded-xl px-6 py-3 hover:opacity-90 transition-opacity shrink-0"
          >
            Search
          </button>
        </form>

        <div className="flex flex-col mt-6 lg:flex-row lg:items-center lg:gap-x-4 gap-y-3 py-4">
          <span className="text-dark-light font-bold italic text-md lg:text-lg text-center lg:text-left">
            Popular Tags:
          </span>
          <div className="flex flex-wrap justify-center lg:justify-start gap-2.5">
            {POPULAR_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => navigate(`/blog?tag=${encodeURIComponent(tag)}`)}
                className="text-primary font-bold italic bg-primary/15 border border-primary/20 px-4 py-1.5 rounded-xl text-sm hover:bg-primary hover:text-white transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="hidden lg:block lg:w-1/2">
        <img
          className="w-full"
          src={images.HeroImage}
          alt="Visitors reading a blog"
        />
      </div>
    </section>
  );
};

export default Hero;