import React from "react";
import Navbar from "../Navbar";
import PageFooter from "../PageFooter";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

const TestimonialsPage = () => {
  return (
    <div className="overflow-hidden">
      <Navbar />
      <div className="w-[87%] mx-auto pt-42">
        <div className="text-center  w-200 mx-auto">
          <h1 className="text-6xl mb-5 text-gray-700 font-bold">
            Here’s what our amazing clients are saying
          </h1>
          <span className="text-2xl text-gray-500">
            Read what customers think about us
          </span>
        </div>
        <div className="w-400 flex flex-wrap items-center gap-10 mt-15">
          <div className="w-132 h-65 bg-white rounded-lg shadow-lg py-10 px-8 ">
            <p className="text-[20px] text-gray-500 ">
              At sagittis congue augue and magna ipsum vitae a purus ipsum
              primis diam a cubilia laoreet augue egestas luctus a donec vitae
              ultrice ligula magna suscipit lectus gestas augue into cubilia
            </p>
            <div className="flex gap-5 items-center mt-5">
              <img
                className="w-18 rounded-full"
                src="https://martex-tailwindcss.ibthemespro.com/images/review-author-1.jpg"
                alt=""
              />
              <div>
                <h4 className="text-2xl font-medium">Scott Boxer</h4>
                <span className="text-[20px] text-gray-400">@scott_boxer</span>
              </div>
            </div>
          </div>
          <div className="w-132 h-77 bg-white rounded-lg shadow-lg py-10 px-8 ">
            <p className="text-[20px] text-gray-500 ">
              At sagittis congue augue and magna ipsum vitae a purus ipsum
              primis diam a cubilia laoreet augue egestas luctus a donec vitae
              ultrice ligula magna suscipit lectus gestas augue into cubilia
            </p>
            <div className="flex gap-5 items-center mt-5">
              <img
                className="w-18 rounded-full"
                src="https://martex-tailwindcss.ibthemespro.com/images/review-author-2.jpg"
                alt=""
              />
              <div>
                <h4 className="text-2xl font-medium">Joel Peterson</h4>
                <span className="text-[20px] text-gray-400">
                  Internet Surfer
                </span>
              </div>
            </div>
          </div>

          <div className="w-132 h-77 bg-white rounded-lg shadow-lg py-10 px-8 ">
            <p className="text-[20px] text-gray-500 ">
              An augue cubilia laoreet magna suscipit egestas and ipsum a lectus
              purus ipsum primis and augue ultrice ligula and egestas a suscipit
              lectus gestas undo auctor tempus feugiat impedit quaerat
            </p>
            <div className="flex gap-5 items-center mt-5">
              <img
                className="w-18 rounded-full"
                src="https://martex-tailwindcss.ibthemespro.com/images/review-author-5.jpg"
                alt=""
              />
              <div>
                <h4 className="text-2xl font-medium">Jennifer Harper</h4>
                <span className="text-[20px] text-gray-400">App Developer</span>
              </div>
            </div>
          </div>

          <div className="w-132 h-65 bg-white rounded-lg shadow-lg py-10 px-8 ">
            <p className="text-[20px] text-gray-500 ">
              Augue at vitae purus tempus egestas volutpat augue undo cubilia
              laoreet magna suscipit luctus dolor blandit at purus tempus
              feugiat impedit
            </p>
            <div className="flex gap-5 items-center mt-5">
              <img
                className="w-18 rounded-full"
                src="https://martex-tailwindcss.ibthemespro.com/images/review-author-8.jpg"
                alt=""
              />
              <div>
                <h4 className="text-2xl font-medium">Evelyn Martinez</h4>
                <span className="text-[20px] text-gray-400">
                  WordPress Consultant
                </span>
              </div>
            </div>
          </div>

          <div className="w-132 h-65 bg-white rounded-lg shadow-lg py-10 px-8 ">
            <p className="text-[20px] text-gray-500 ">
              Quaerat sodales sapien euismod blandit aliquet ipsum primis undo
              and cubilia laoreet augue and luctus magna dolor luctus egestas
              sapien vitae
            </p>
            <div className="flex gap-5 items-center mt-5">
              <img
                className="w-18 rounded-full"
                src="https://martex-tailwindcss.ibthemespro.com/images/review-author-6.jpg"
                alt=""
              />
              <div>
                <h4 className="text-2xl font-medium">Leslie D.</h4>
                <span className="text-[20px] text-gray-400">
                  WordPress Consultant
                </span>
              </div>
            </div>
          </div>

          <div className="w-132 h-77 bg-white rounded-lg shadow-lg py-10 px-8 ">
            <p className="text-[20px] text-gray-500 ">
              At sagittis congue augue and magna ipsum vitae a purus ipsum
              primis diam a cubilia laoreet augue egestas luctus a donec vitae
              ultrice ligula magna suscipit lectus gestas augue into cubilia
            </p>
            <div className="flex gap-5 items-center mt-5">
              <img
                className="w-18 rounded-full"
                src="https://martex-tailwindcss.ibthemespro.com/images/review-author-3.jpg"
                alt=""
              />
              <div>
                <h4 className="text-2xl font-medium">Marisol19</h4>
                <span className="text-[20px] text-gray-400">@marisol19</span>
              </div>
            </div>
          </div>
        </div>
        <div className=" flex gap-8 justify-center mt-24 text-2xl font-medium text-gray-500 items-center">
          <FaAngleLeft />
          <button className="w-10 h-10 rounded bg-green-500 text-white">
            1
          </button>
          <button className="w-10 h-10 rounded hover:border-2 border-gray-400 transition-colors  duration-500">
            2
          </button>
          <button>3</button>
          <FaAngleRight />
        </div>

        <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>

        <div className="">
        <div className="flex items-center mt-10 py-8 justify-between">
          <h3 className="text-[42px] font-medium w-130 text-gray-700">
            Stay up to date with our news, ideas and updates
          </h3>
          <div>
            <input
              type="email"
              placeholder="Your email address"
              className="text-[18px] border border-gray-200 py-3 px-5 rounded mr-5 w-72 focus:outline-none"
            />
            <button className="text-[18px] border py-3 px-5 rounded font-medium text-white bg-green-500 hover:text-gray-100">
              subscribe Now
            </button>
          </div>
        </div>
      </div>
      </div>
      <PageFooter />
    </div>
  );
};

export default TestimonialsPage;
