import React, { useState } from "react";
import toast from "react-hot-toast";

const EMAIL_REGEX =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const CTA = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubmitted(true);
    setEmail("");
    toast.success("Thanks! Newsletter signup will go live soon.");
  };

  return (
    <>
      <svg
        className="w-full h-auto max-h-36 translate-y-[1px]"
        preserveAspectRatio="none"
        viewBox="0 0 2160 263"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          id="Wave"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M2160 262.5H0V0C360 80 720 120 1080 120C1440 120 1800 80 2160 0V262.5Z"
          fill="#0D2436"
        />
      </svg>
      <section className="relative bg-dark-hard px-5 py-10 text-center">
        <div className="container max-w-2xl mx-auto">
          <h2 className="text-white font-roboto text-3xl font-bold text-center">
            Get our stories delivered to your inbox weekly.
          </h2>
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-[494px] pt-8 mx-auto flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              className="rounded-xl flex-1 py-3 px-5 placeholder:font-roboto placeholder:italic placeholder:font-semibold focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-dark-light text-dark-hard"
              placeholder="Enter your email"
              aria-label="Email address for newsletter"
            />
            <button
              type="submit"
              className="py-3 px-6 rounded-xl bg-primary text-white font-semibold hover:opacity-90 transition-opacity shrink-0"
            >
              Get Started
            </button>
          </form>
          {submitted && (
            <p className="text-emerald-400 text-sm mt-3 font-medium">
              You're on the list — weekly digests are coming soon!
            </p>
          )}
          <p className="text-dark-light text-sm leading-7 mt-6">
            <span className="font-bold italic text-[#B3BAC5]">
              Get a response tomorrow
            </span>{" "}
            if you submit by 9pm today. Submissions received after 9pm get a
            response the following day.
          </p>
        </div>
      </section>
    </>
  );
};

export default CTA;