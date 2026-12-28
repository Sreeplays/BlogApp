import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import images from "../constants/images";
import { AnimatePresence, motion } from "framer-motion";
import { Divide as Hamburger } from "hamburger-react";
import { IoIosArrowDown } from "react-icons/io";
import { useSelector, useDispatch } from "react-redux";
import { userLogout } from "../store/actions/userActions";
import toast from "react-hot-toast";

const DropdownMenu = ({ label, children }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="relative h-fit w-fit"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1"
      >
        {label}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-full pt-3 z-50"
          >
            <div className="w-36 bg-slate-100 border border-gray-200 shadow-xl rounded-xl overflow-hidden flex flex-col">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Header = () => {
  const navigate = useNavigate();
  const [nav, setNav] = useState(false);
  const dispatch = useDispatch();
  const userState = useSelector((state) => state.user);

  const logoutHandler = () => {
    dispatch(userLogout());
    setNav(false);
    toast.success("You're logged out 👍");
    navigate("/");
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-slate-50 border-b border-gray-300 shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06)]">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" onClick={() => setNav(false)} className="flex items-center">
            <img src={images.logo} alt="Sreeplays logo" className="w-24" />
          </Link>

          <div className="hidden md:flex items-center gap-6 font-medium text-dark-hard">
            <Link to="/blog/allPosts" className="hover:text-primary transition-colors">
              Blog
            </Link>
            <DropdownMenu
              label={
                <span className="flex items-center gap-1 hover:text-primary transition-colors">
                  Pages <IoIosArrowDown className="w-4 h-4" />
                </span>
              }
            >
              <Link
                to="/about"
                className="px-4 py-2.5 text-sm hover:bg-dark-hard hover:text-white transition-colors"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="px-4 py-2.5 text-sm border-t border-gray-200 hover:bg-dark-hard hover:text-white transition-colors"
              >
                Contact
              </Link>
            </DropdownMenu>
            <Link to="/faq" className="hover:text-primary transition-colors">
              FAQ
            </Link>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3">
          {userState.userInfo ? (
            <DropdownMenu
              label={
                <span className="flex items-center gap-1 border border-dark-soft rounded-full px-4 py-1.5 hover:bg-dark-soft hover:text-white transition-colors">
                  Account <IoIosArrowDown className="w-4 h-4" />
                </span>
              }
            >
              <button
                type="button"
                className="w-full px-4 py-2.5 text-sm text-left hover:bg-dark-hard hover:text-white transition-colors"
                onClick={() => navigate("/profile")}
              >
                Profile
              </button>
              <button
                type="button"
                className="w-full px-4 py-2.5 text-sm text-left border-t border-gray-200 hover:bg-dark-hard hover:text-white transition-colors"
                onClick={logoutHandler}
              >
                Logout
              </button>
            </DropdownMenu>
          ) : (
            <>
              <Link
                to="/login"
                className="text-[#15bbd8] border border-[#15bbd8] rounded-lg px-4 py-1.5 hover:bg-[#15bbd8] hover:text-white font-medium transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-[#1565D8] border border-[#1565D8] rounded-lg px-4 py-1.5 hover:bg-[#1565D8] hover:text-white font-medium transition-colors"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        <div className="md:hidden">
          <Hamburger toggled={nav} toggle={setNav} size={20} label="Toggle navigation" />
        </div>
      </nav>

      <AnimatePresence>
        {nav && (
          <motion.div
            key="mobile-dropdown"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden w-full bg-slate-50 border-t border-gray-200 shadow-md px-4 py-4 flex flex-col gap-3"
          >
            <Link
              to="/blog/allPosts"
              onClick={() => setNav(false)}
              className="py-2 border-b border-gray-200 font-medium text-dark-hard"
            >
              Blog
            </Link>
            <Link
              to="/about"
              onClick={() => setNav(false)}
              className="py-2 border-b border-gray-200 font-medium text-dark-hard"
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setNav(false)}
              className="py-2 border-b border-gray-200 font-medium text-dark-hard"
            >
              Contact
            </Link>
            <Link
              to="/faq"
              onClick={() => setNav(false)}
              className="py-2 border-b border-gray-200 font-medium text-dark-hard"
            >
              FAQ
            </Link>
            {userState.userInfo ? (
              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setNav(false);
                    navigate("/profile");
                  }}
                  className="w-full py-2 rounded-lg border border-dark-soft text-dark-soft font-medium"
                >
                  Profile
                </button>
                <button
                  type="button"
                  onClick={logoutHandler}
                  className="w-full py-2 rounded-lg border border-red-500 text-red-500 font-medium"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-3 pt-2">
                <Link
                  to="/login"
                  onClick={() => setNav(false)}
                  className="flex-1 text-center text-[#15bbd8] border border-[#15bbd8] rounded-lg px-3 py-2 font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setNav(false)}
                  className="flex-1 text-center text-[#1565D8] border border-[#1565D8] rounded-lg px-3 py-2 font-medium"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
