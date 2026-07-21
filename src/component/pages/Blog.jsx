import React, { useState, useEffect } from "react";
import Navbar from "../Navbar";
import PageFooter from "../PageFooter";
import { FaAngleLeft, FaAngleRight, FaChevronRight } from "react-icons/fa";
import { useStore } from "../../Stores/color.store";
import { useNavigate } from "react-router-dom";
import api from "../../utils/api";

const Blog = () => {
  const { darkMode, color } = useStore();
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await api.get("/blogs");
        setBlogs(res.data);
      } catch (error) {
        console.error("Error fetching blogs: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const handleBlogClick = (id) => {
    navigate(`/blog?id=${id}`);
  };

  const featuredBlog = blogs[0];
  const otherBlogs = blogs.slice(1);

  return (
    <div>
      <Navbar />
      <div className="w-[87%] mx-auto">
        {loading ? (
          <div className="pt-32 text-center text-2xl text-gray-500 font-semibold">
            Loading articles...
          </div>
        ) : blogs.length === 0 ? (
          <div className="pt-32 text-center text-2xl text-gray-500 font-semibold">
            No articles found. Check back later!
          </div>
        ) : (
          <>
            {/* Featured Post */}
            {featuredBlog && (
              <div className="flex items-center pt-24 gap-17">
                <img
                  className="w-130 rounded-2xl cursor-pointer hover:opacity-90 transition"
                  src={featuredBlog.imageUrl}
                  alt={featuredBlog.title}
                  onClick={() => handleBlogClick(featuredBlog._id)}
                />
                <div className="flex flex-col gap-5">
                  <span className="text-[16px] text-blue-700 uppercase font-bold">
                    {featuredBlog.category}
                  </span>
                  <h2
                    onClick={() => handleBlogClick(featuredBlog._id)}
                    className="text-4xl font-bold text-gray-700 leading-snug hover:underline cursor-pointer"
                  >
                    {featuredBlog.title}
                  </h2>
                  <p className="text-[20px] text-gray-500 font-medium leading-relaxed">
                    {featuredBlog.summary}
                  </p>
                  <div>
                    <span className="text-[22px] font-bold text-gray-600 pr-5">
                      By {featuredBlog.author}
                    </span>
                    <span className="pl-5 border-l text-[17px] text-gray-500">
                      {featuredBlog.date}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Other Blogs List */}
            {otherBlogs.length > 0 && (
              <div className="mt-20">
                <h1 className="text-4xl mb-10 font-bold text-gray-700 flex items-center">
                  Latest News <FaChevronRight className="mt-2 ml-2" />
                </h1>
                <div className="flex flex-wrap gap-10">
                  {otherBlogs.map((blog) => (
                    <div key={blog._id} className="w-[30%] flex flex-col justify-between">
                      <div>
                        <img
                          className="rounded-2xl cursor-pointer hover:opacity-90 transition object-cover h-[220px] w-full"
                          src={blog.imageUrl}
                          alt={blog.title}
                          onClick={() => handleBlogClick(blog._id)}
                        />
                        <p className="text-[#FF1744] uppercase font-bold my-4 text-sm">
                          {blog.category}
                        </p>
                        <h2
                          onClick={() => handleBlogClick(blog._id)}
                          className="text-2xl font-bold text-gray-700 mt-2 mb-4 hover:underline cursor-pointer line-clamp-2"
                        >
                          {blog.title}
                        </h2>
                        <p className="text-[17px] text-gray-500 font-medium mb-6 line-clamp-3 leading-relaxed">
                          {blog.summary}
                        </p>
                      </div>
                      <div>
                        <span className="pr-4 text-[18px] font-bold text-gray-600">
                          By {blog.author}
                        </span>
                        <span className="pl-4 text-[16px] border-l text-gray-500">
                          {blog.date}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        <div className="flex gap-8 justify-center mt-24 text-2xl font-medium text-gray-500 items-center">
          <FaAngleLeft />
          <button style={{ background: color }} className="w-10 h-10 rounded text-white font-bold">
            1
          </button>
          <button className="w-10 h-10 rounded hover:border-2 border-gray-400 transition-colors duration-500">
            2
          </button>
          <button>3</button>
          <FaAngleRight />
        </div>

        <div className="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
        <div className="flex items-center mt-10 py-8 justify-between">
          <h3 className="text-[39px] font-semibold text-gray-700 w-130 leading-snug">
            Stay up to date with our news, ideas and updates
          </h3>
          <div>
            <input
              type="email"
              placeholder="Your email address"
              className="text-[18px] border border-gray-200 py-3 px-5 rounded mr-5 w-72 focus:outline-none text-black"
            />
            <button
              style={{ background: color }}
              className="text-[18px] border py-3 px-5 rounded font-medium text-white hover:brightness-110"
            >
              Subscribe Now
            </button>
          </div>
        </div>
        <div className="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
      </div>
      <PageFooter />
    </div>
  );
};

export default Blog;
