import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import CTA from "../pages/Home/Container/CTA";

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <CTA />
      <Footer />
    </div>
  );
};

export default MainLayout;