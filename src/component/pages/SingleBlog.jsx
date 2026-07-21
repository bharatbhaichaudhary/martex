import React, { useState, useEffect } from "react";
import Navbar from "../Navbar";
import PageFooter from "../PageFooter";
import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import { useStore } from "../../Stores/color.store";
import SubscribePopup from "../SubscribePopup";
import api from "../../utils/api";

const SingleBlog = () => {
  const { darkMode, color } = useStore();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const searchParams = new URLSearchParams(window.location.search);
  const id = searchParams.get("id");

  useEffect(() => {
    const fetchBlogDetails = async () => {
      if (!id) {
        setErrorMsg("No article ID provided.");
        setLoading(false);
        return;
      }
      try {
        const res = await api.get(`/blogs/${id}`);
        setBlog(res.data);
      } catch (error) {
        setErrorMsg("Failed to load article details.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <p className="text-gray-500 text-2xl font-semibold">Loading article...</p>
        </div>
      </div>
    );
  }

  if (errorMsg || !blog) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center text-center p-4">
          <div>
            <p className="text-red-500 text-2xl font-bold mb-4">{errorMsg || "Article not found."}</p>
            <a href="/blogs" className="text-blue-500 hover:underline text-lg font-medium">
              Back to Blog
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-black">
      <SubscribePopup />
      <Navbar />
      <div className="w-[60%] mx-auto pt-32 pb-20 flex-grow">
        {/* Article Header */}
        <div className="text-center mb-10">
          <span className="text-purple-600 font-bold uppercase text-sm tracking-widest">
            {blog.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-snug mt-4 max-w-4xl mx-auto">
            {blog.title}
          </h1>
          <div className="mt-8 flex items-center justify-center text-gray-500 text-[16px] gap-4">
            <span className="font-bold text-gray-700">By {blog.author}</span>
            <span>&bull;</span>
            <span>{blog.date}</span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="my-10 shadow-lg rounded-2xl overflow-hidden max-h-[500px]">
          <img
            className="w-full h-full object-cover"
            src={blog.imageUrl}
            alt={blog.title}
          />
        </div>

        {/* Content Body */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100">
          <p className="text-[20px] text-gray-700 leading-relaxed font-semibold italic border-l-4 border-purple-500 pl-4 mb-8">
            {blog.summary}
          </p>

          <div className="text-[18px] text-gray-700 leading-relaxed space-y-6 whitespace-pre-line">
            {blog.content}
          </div>

          <div className="w-full h-[1px] bg-gray-200 my-10"></div>

          {/* Social Share */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <span className="font-bold text-gray-700">Share this post:</span>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-4 py-2 bg-[#1877F2] text-white rounded-lg hover:bg-opacity-95 font-bold transition text-sm">
                <FaFacebook /> Facebook
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#1DA1F2] text-white rounded-lg hover:bg-opacity-95 font-bold transition text-sm">
                <FaTwitter /> Twitter
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#0A66C2] text-white rounded-lg hover:bg-opacity-95 font-bold transition text-sm">
                <FaLinkedin /> LinkedIn
              </button>
            </div>
          </div>
        </div>

        {/* Back navigation */}
        <div className="mt-12 text-center">
          <a
            href="/blogs"
            className="inline-flex items-center gap-2 text-purple-600 font-bold hover:text-purple-800 transition"
          >
            &larr; Back to Blog Articles
          </a>
        </div>
      </div>
      <PageFooter />
    </div>
  );
};

export default SingleBlog;
