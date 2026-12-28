import React from "react";
import { Link } from "react-router-dom";
import images from "../constants/images";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark-hard text-gray-300 border-t border-dark-soft px-5 py-8">
      <div className="container mx-auto max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2">
          <img src={images.FooterLogo} alt="Sreeplays logo" className="w-28" />
        </Link>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs md:text-sm">
          <Link to="/blog" className="hover:text-white transition-colors">
            Blog
          </Link>
          <Link to="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link to="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
          <Link to="/faq" className="hover:text-white transition-colors">
            FAQ
          </Link>
          <Link to="/terms" className="hover:text-white transition-colors">
            Terms &amp; Conditions
          </Link>
          <Link to="/privacy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
        </nav>

        <p className="text-xs text-dark-light">
          &copy; {year} Sreeplays. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;