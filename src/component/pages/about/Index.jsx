import { FaCheck } from "react-icons/fa";
import { motion } from "framer-motion";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../../../Stores/color.store";
import { useAuthStore } from "../../../Stores/authStore";

import { useEffect, useState } from "react";
import MartexPopup from "./component/MartexPopUp";

function About() {
  const { darkMode, color } = useStore();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    console.log(color);
  }, [color]);

  const navigate = useNavigate();
  const singInNavLink = () => {
    navigate("/singIn");
  };
  const LogNavLink = () => {
    navigate("/login");
  };
  return (
    <div className="bg-[#a053f9] text-white pb-24" id="about">
      <MartexPopup />
      <nav
        className={`fixed top-0 left-0 w-full z-20 transition-all duration-500 ${
          isScrolled
            ? "bg-white shadow-md text-gray-700 py-2"
            : "bg-transparent shadow-none py-6 "
        }`}
      >
        <div className="w-[87%] relative mx-auto flex justify-between items-center py-[10px]">
          <div className="flex items-center flex-shrink-0">
            {isScrolled ? (
              <img
                className="w-33  "
                src="/public/logo-blue.png"
                alt=""
              />
            ) : (
              <img
                className="w-33"
                src="/public/logo-pink.png"
                alt=""
              />
            )}
          </div>
          <div className="flex items-center gap-8 text-[19px] font-medium flex-grow justify-center px-6">
            <div>
              <div className="group ">
                <Link className="flex gap-1 items-center" to="/about">About <IoMdArrowDropdown/></Link>
                <div className=" w-55 absolute bg-amber-50 hidden rounded-lg shadow-md px-8 py-8 text-black  group-hover:block">
                  <ul className="text-[20px]">
                    <li className="text-gray-600 hover:text-gray-400 mb-3">
                      <a href="#enhance">Why Martex?</a>
                    </li>
                    <li className="text-gray-600 hover:text-gray-400 mb-3">
                      <a href="#integrations">Integrations</a>
                    </li>
                    <li className="text-gray-600 hover:text-gray-400 mb-3">
                      <a href="#work">How It Works</a>
                    </li>
                    <li className="text-gray-600 hover:text-gray-400 mb-3">
                      <a href="#solutions">Best Solutions</a>
                    </li>
                    <li className="text-gray-600 hover:text-gray-400">
                      <a href="#testimonials">Testimonials</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <a href="#features">Features</a>
            <div className="group">
              <Link className="flex gap-1 items-center" to="/about">Pages <IoMdArrowDropdown/></Link>
              <div className="w-200 left-50 absolute bg-amber-50 mt-2 hidden rounded-lg shadow-md px-8 py-8 text-black  group-hover:flex justify-between z-10">
                <div className="flex flex-col text-[20px] text-gray-600 gap-4 font-medium">
                  <Link to="/about-us">About Us</Link>
                  <Link to="/team">Our Team</Link>
                  <Link to="/careers">
                    Careers
                    <span
                      className={`ml-3 bg-green-500 text-white px-2 w-[8px] rounded-full`}
                    >
                      4
                    </span>
                  </Link>
                  <Link to="/career-details">Careers Details</Link>
                  <Link to="/contacts-us">Contact Us</Link>
                </div>

                <div className="flex flex-col text-[20px] text-gray-600 gap-4 font-medium">
                  <Link to="/core-features">Core features</Link>
                  <Link to="/our-project">Our Project</Link>
                  <Link to="/project">Project Details</Link>
                  <Link to="testimonials">Testimonials</Link>
                  <Link to="download">Download Page</Link>
                </div>

                <div className="flex flex-col text-[20px] text-gray-600 gap-4 font-medium">
                  <Link to="/pricing">Pricing Page #1</Link>
                  <Link to="/pricing">Pricing Page #2</Link>
                  <Link to="/faq">FAQs</Link>
                  <Link to="/help">Help Center</Link>
                  <Link to="/error">404 Page</Link>
                </div>

                <div className="flex flex-col text-[20px] text-gray-600 gap-4 font-medium">
                  <Link to="/blog">Blog Listing</Link>
                  <Link to="/blogs">Single Blog Post</Link>
                  <Link to="/login">Login Page</Link>
                  <Link to="/singIn">Singup Page</Link>
                  <Link to="/reset-password">Reset Password</Link>
                </div>
              </div>
            </div>
            <Link to="/pricing">Pricing</Link>
            <Link to="/faq">FAQs</Link>
            {isAuthenticated && user?.role === "admin" && (
              <Link to="/admin" className={`${isScrolled ? "text-purple-600 border-purple-600" : "text-purple-200 border-purple-200"} hover:text-white font-bold border-b-2 transition-colors`}>
                Dashboard
              </Link>
            )}
          </div>
          <div className="flex items-center flex-shrink-0">
            {isAuthenticated ? (
              <>
                <span className={`text-[16px] font-semibold mr-4 ${isScrolled ? "text-gray-700" : "text-white"}`}>
                  Hello, {user.name}
                </span>
                <button
                  style={{ backgroundColor: color }}
                  className="py-[5px] px-5 text-white text-[18px] rounded-[6px]"
                  onClick={() => {
                    logout();
                    navigate("/login");
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  className="mr-5 px-[10px] py-[5px] border-none text-[20px] font-medium"
                  onClick={LogNavLink}
                >
                  Sing in
                </button>
                <button
                  className={`py-[5px] px-5 text-white text-[18px] rounded-[6px]`}
                  style={{ backgroundColor: color }}
                  onClick={singInNavLink}
                >
                  Sing Up
                </button>
              </>
            )}
          </div>
        </div>
      </nav>
      <div className="flex w-[87%] mx-auto pt-5 items-center">
        <motion.div
          initial={{ opacity: 0, x: 300 }}
          animate={{ opacity: 2, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-1/2 pr-5"
        >
          <h1 className="text-[66px] font-bold leading-tight pb-3">
            Content is the key to building an audience
          </h1>
          <p className="text-[26px] py-5">
            Mauris donec turpis suscipit sapien ociis sagittis sapien tempor a
            volute ligula and aliquet tortor
          </p>
          <button
            style={{ backgroundColor: color }}
            className=" py-2 px-5 rounded-sm hover:bg-transparent hover:border hover:border-white  transition duration-300 ease-in-out"
          >
            Get Started For feer
          </button>
          <div className="flex items-center mt-5">
            <FaCheck />
            <span className="text-[22px] ml-2">
              No credit card needed, free 14-day trial
            </span>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -300 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-1/2"
        >
          <img
            className="w-[100%]"
            src="https://martex-tailwindcss.ibthemespro.com/images/hero-1-img.png"
            alt=""
          />
        </motion.div>
      </div>
    </div>
  );
}

export default About;
