import React from "react";
import { Link } from "react-router-dom";
import MainLayout from "../components/MainLayout";

const CONTENT = {
  about: {
    title: "About Sreeplays",
    paragraphs: [
      "Sreeplays is a modern blogging web app built for sharing insights, tutorials, and reflections across technology, design, and everyday learning.",
      "Created and maintained by Sreeplays, the platform combines a fast React + Vite frontend with an Express & MongoDB backend.",
    ],
  },
  contact: {
    title: "Contact",
    paragraphs: [
      "Have feedback, found a bug, or want to collaborate on an article? Reach out via GitHub at github.com/Sreeplays.",
      "A direct contact form will be connected in a future update.",
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    paragraphs: [
      "Do I need an account to read articles? No — all published articles are publicly readable. Creating an account lets you comment, reply, and manage your profile.",
      "Can I edit or delete my comments? Yes! Once logged in, you can edit or delete any comment you posted directly from the article page.",
      "How do I update my profile picture? Go to Account → Profile → Update, click your avatar, crop your image (JPEG, PNG, or WebP up to 5 MB), and upload.",
    ],
  },
  terms: {
    title: "Terms & Conditions",
    paragraphs: [
      "By using Sreeplays, you agree to post respectful, original comments and avoid sharing harmful, unlawful, or spam content.",
      "Content published on this site is provided as-is for informational purposes.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    paragraphs: [
      "Sreeplays stores only the account details you provide (name, email, hashed password, and optional profile picture) to support authentication and commenting.",
      "We do not sell your personal information to third parties.",
    ],
  },
  "forgot-password": {
    title: "Reset Password",
    paragraphs: [
      "Automated email password resets are not enabled yet.",
      "If you need help regaining access to your account, please contact the site administrator via GitHub.",
    ],
    cta: { label: "Back to Login", to: "/login" },
  },
};

const StaticPage = ({ page }) => {
  const entry = CONTENT[page] || CONTENT.about;

  return (
    <MainLayout>
      <section className="container mx-auto max-w-3xl px-5 py-14">
        <h1 className="text-4xl font-extrabold font-roboto text-dark-hard mb-6">
          {entry.title}
        </h1>
        <div className="space-y-4 text-dark-light leading-7">
          {entry.paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>
        <div className="mt-8">
          <Link
            to={entry.cta?.to || "/blog"}
            className="inline-block px-5 py-2.5 rounded-lg bg-primary text-white font-semibold hover:opacity-90 transition-opacity"
          >
            {entry.cta?.label || "Browse Articles"}
          </Link>
        </div>
      </section>
    </MainLayout>
  );
};

export default StaticPage;
