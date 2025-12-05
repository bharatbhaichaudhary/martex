import React from "react";
import Navbar from "../Navbar";
import PageFooter from "../PageFooter";
import { FaAngleLeft, FaAngleRight, FaChevronRight } from "react-icons/fa";
import { useStore } from "../../Stores/color.store";


const Blog = () => {
  const { darkMode, color } = useStore();
  return (
    <div>
      <Navbar />
      <div className="w-[87%] mx-auto">
        <div className="flex items-center pt-24 gap-17">
          <img
            className="w-130 rounded-2xl"
            src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-11-img.jpg"
            alt=""
          />
          <div className="flex flex-col gap-5">
            <span className="text-[16px] text-blue-700 uppercase font-medium">
              Social Media Marketing
            </span>
            <a
              href="/blog"
              className="text-4xl font-medium text-gray-700 leading-snug hover:underline"
            >
              Congue magna tempor and ipsum Martex sapien turpis laoreet augue
            </a>
            <p className="text-[20px] text-gray-500 font-medium">
              Aliqum mullam blandit vitae and tempor sapien and donec lipsum
              gravida porta undo velna dolor libero a risus aliquet tempus
              posuere a tempor velna tempus posuere dolor
            </p>
            <div>
              <span className="text-[22px] font-normal pr-5">
                By Martex Team
              </span>
              <span className="pl-5 border-l text-[17px]">Apr 28, 2023</span>
            </div>
          </div>
        </div>
        <div>
          <div className="flex gap-7 mt-20 ">
            <div className="w-1/3">
              <img
                className="rounded-2xl"
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-8-img.jpg"
                alt=""
              />
              <p className="text-[#FF1744] uppercase font-medium my-6">
                Product News
              </p>

              <h2 className="text-2xl font-bold text-gray-700 mt-3 mb-6 hover:underline ">
                Aliqum mullam porta blandit: tempor sapien and gravida
              </h2>
              <p className="text-[18px] text-gray-500 font-medium  mb-6">
                Egestas luctus vitae augue and ipsum ultrice quisque in cursus
                lacus feugiat congue diam ultrice laoreet sagittis
              </p>
              <div>
                <span className="pr-4 text-[20px] font-bold text-gray-700">
                  By Helen J.
                </span>
                <span className="pl-4 text-[18px] border-l">Apr 28, 2023</span>
              </div>
            </div>

            <div className="w-1/3">
              <img
                className="rounded-2xl"
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-2-img.jpg"
                alt=""
              />
              <p className="text-green-500 uppercase font-medium my-6">
                Community
              </p>

              <h2 className="text-2xl font-bold text-gray-700 mt-3 mb-6 hover:underline ">
                Porttitor cursus fusce egestas CEO cursus at magna sapien
                suscipit and egestas ipsum
              </h2>
              <p className="text-[18px] text-gray-500 font-medium  mb-6">
                Aliqum mullam ipsum vitae and blandit vitae tempor sapien and
                donec lipsum
              </p>
              <div>
                <span className="pr-4 text-[20px] font-bold text-gray-700">
                  By Martex Team
                </span>
                <span className="pl-4 text-[18px] border-l">Apr 14, 2023</span>
              </div>
            </div>

            <div className="w-1/3">
              <img
                className="rounded-2xl"
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-5-img.jpg"
                alt=""
              />
              <p className="text-[#5C6BC0] uppercase font-medium my-6">
                Freelancer Tips
              </p>

              <h2 className="text-2xl font-bold text-gray-700 mt-3 mb-6 hover:underline ">
                Cubilia laoreet augue egestas and Martex magna impedit
              </h2>
              <p className="text-[18px] text-gray-500 font-medium  mb-6">
                Luctus vitae egestas augue and ipsum ultrice quisque in cursus
                lacus feugiat egets congue ultrice sagittis laoreet
              </p>
              <div>
                <span className="pr-4 text-[20px] font-bold text-gray-700">
                  By Miranda Green
                </span>
                <span className="pl-4 text-[18px] border-l">Mar 27, 2023</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-18 ">
          <h1 className="text-5xl mb-10 font-medium text-gray-600 flex items-center">
            Latest News <FaChevronRight className="mt-3" />{" "}
          </h1>
          <div className="flex gap-7">
            <div className="w-1/3">
              <img
                className="rounded-2xl"
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-8-img.jpg"
                alt=""
              />
              <p className="text-[#FF1744] uppercase font-medium my-6">
                Product News
              </p>

              <h2 className="text-2xl font-bold text-gray-700 mt-3 mb-6 hover:underline ">
                Aliqum mullam porta blandit: tempor sapien and gravida
              </h2>
              <p className="text-[18px] text-gray-500 font-medium  mb-6">
                Egestas luctus vitae augue and ipsum ultrice quisque in cursus
                lacus feugiat congue diam ultrice laoreet sagittis
              </p>
              <div>
                <span className="pr-4 text-[20px] font-bold text-gray-700">
                  By Helen J.
                </span>
                <span className="pl-4 text-[18px] border-l">Apr 28, 2023</span>
              </div>
            </div>

            <div className="w-1/3">
              <img
                className="rounded-2xl"
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-2-img.jpg"
                alt=""
              />
              <p className="text-green-500 uppercase font-medium my-6">
                Community
              </p>

              <h2 className="text-2xl font-bold text-gray-700 mt-3 mb-6 hover:underline ">
                Porttitor cursus fusce egestas CEO cursus at magna sapien
                suscipit and egestas ipsum
              </h2>
              <p className="text-[18px] text-gray-500 font-medium  mb-6">
                Aliqum mullam ipsum vitae and blandit vitae tempor sapien and
                donec lipsum
              </p>
              <div>
                <span className="pr-4 text-[20px] font-bold text-gray-700">
                  By Martex Team
                </span>
                <span className="pl-4 text-[18px] border-l">Apr 14, 2023</span>
              </div>
            </div>

            <div className="w-1/3">
              <img
                className="rounded-2xl"
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-5-img.jpg"
                alt=""
              />
              <p className="text-[#5C6BC0] uppercase font-medium my-6">
                Freelancer Tips
              </p>

              <h2 className="text-2xl font-bold text-gray-700 mt-3 mb-6 hover:underline ">
                Cubilia laoreet augue egestas and Martex magna impedit
              </h2>
              <p className="text-[18px] text-gray-500 font-medium  mb-6">
                Luctus vitae egestas augue and ipsum ultrice quisque in cursus
                lacus feugiat egets congue ultrice sagittis laoreet
              </p>
              <div>
                <span className="pr-4 text-[20px] font-bold text-gray-700">
                  By Miranda Green
                </span>
                <span className="pl-4 text-[18px] border-l">Mar 27, 2023</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-10 bg-gray-600 text-white rounded-2xl mt-20">
            <div className="flex flex-col gap-5 px-12">
              <span className="text-[16px] text-red-500 uppercase font-medium">
                Video Tutorials
              </span>
              <a
                href="/blog"
                className="text-4xl font-medium  leading-snug hover:underline"
              >
                Lipsum sodales sapien Martex aliquet blandit augue gravida
                posuere
              </a>
              <p className="text-[20px]  font-medium">
                Aliqum mullam blandit vitae and tempor sapien and donec lipsum
                gravida porta undo velna dolor libero a risus aliquet tempus
                posuere a tempor velna tempus posuere dolor
              </p>
              <div>
                <span className="text-[22px] font-normal pr-5">
                  By Martex Team
                </span>
                <span className="pl-5 border-l text-[17px]">Apr 14, 2023</span>
              </div>
            </div>
            <img
              className="w-130"
              src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-10-img.jpg"
              alt=""
            />
          </div>

          <h1 className="text-5xl mb-10 font-medium text-gray-600 flex items-center mt-16">
            All Stories <FaChevronRight className="mt-3" />{" "}
          </h1>
          <div className="flex gap-7">
            <div className="w-1/3">
              <img
                className="rounded-2xl"
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-8-img.jpg"
                alt=""
              />
              <p className="text-[#FF1744] uppercase font-medium my-6">
                Product News
              </p>

              <h2 className="text-2xl font-bold text-gray-700 mt-3 mb-6 hover:underline ">
                Aliqum mullam porta blandit: tempor sapien and gravida
              </h2>
              <p className="text-[18px] text-gray-500 font-medium  mb-6">
                Egestas luctus vitae augue and ipsum ultrice quisque in cursus
                lacus feugiat congue diam ultrice laoreet sagittis
              </p>
              <div>
                <span className="pr-4 text-[20px] font-bold text-gray-700">
                  By Helen J.
                </span>
                <span className="pl-4 text-[18px] border-l">Apr 28, 2023</span>
              </div>
            </div>

            <div className="w-1/3">
              <img
                className="rounded-2xl"
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-2-img.jpg"
                alt=""
              />
              <p className="text-green-500 uppercase font-medium my-6">
                Community
              </p>

              <h2 className="text-2xl font-bold text-gray-700 mt-3 mb-6 hover:underline ">
                Porttitor cursus fusce egestas CEO cursus at magna sapien
                suscipit and egestas ipsum
              </h2>
              <p className="text-[18px] text-gray-500 font-medium  mb-6">
                Aliqum mullam ipsum vitae and blandit vitae tempor sapien and
                donec lipsum
              </p>
              <div>
                <span className="pr-4 text-[20px] font-bold text-gray-700">
                  By Martex Team
                </span>
                <span className="pl-4 text-[18px] border-l">Apr 14, 2023</span>
              </div>
            </div>

            <div className="w-1/3">
              <img
                className="rounded-2xl"
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-5-img.jpg"
                alt=""
              />
              <p className="text-[#5C6BC0] uppercase font-medium my-6">
                Freelancer Tips
              </p>

              <h2 className="text-2xl font-bold text-gray-700 mt-3 mb-6 hover:underline ">
                Cubilia laoreet augue egestas and Martex magna impedit
              </h2>
              <p className="text-[18px] text-gray-500 font-medium  mb-6">
                Luctus vitae egestas augue and ipsum ultrice quisque in cursus
                lacus feugiat egets congue ultrice sagittis laoreet
              </p>
              <div>
                <span className="pr-4 text-[20px] font-bold text-gray-700">
                  By Miranda Green
                </span>
                <span className="pl-4 text-[18px] border-l">Mar 27, 2023</span>
              </div>
            </div>
          </div>

          <div className=" flex gap-8 justify-center mt-24 text-2xl font-medium text-gray-500 items-center">
            <FaAngleLeft />
            <button style={{background:color}} className="w-10 h-10 rounded  text-white">
              1
            </button>
            <button className="w-10 h-10 rounded hover:border-2 border-gray-400 transition-colors  duration-500">
              2
            </button>
            <button>3</button>
            <FaAngleRight />
          </div>
          <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
          <div className="flex items-center mt-10 py-8 justify-between">
            <h3 className="text-[39px] font-medium w-130">
              Stay up to date with our news, ideas and updates
            </h3>
            <div>
              <input
                type="email"
                placeholder="Your email address"
                className="text-[18px] border py-3 px-5 rounded mr-5 w-72 focus:outline-none"
              />
              <button style={{background:color}}  className="text-[18px] border py-3 px-5 rounded font-medium text-white  hover:text-gray-100">
                subscribe Now
              </button>
            </div>
          </div>

          <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
        </div>
      </div>
      <PageFooter />
    </div>
  );
};

export default Blog;
