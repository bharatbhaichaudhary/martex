import React from "react";
import Navbar from "../Navbar";
import PageFooter from "../PageFooter";
import { FaAngleRight, FaRegStarHalfStroke } from "react-icons/fa6";
import { FaAngleLeft } from "react-icons/fa6";
import { FaCheck, FaRegStar, FaStar } from "react-icons/fa";
import { useStore } from "../../Stores/color.store";

function OurProject() {
  const { darkMode, color } = useStore();
  return (
    <div>
      <Navbar />
      <div className="pt-24 text-center">
        <h1 className="text-6xl font-bold mb-7 text-gray-700 pt-20">
          Great Design That Works!
        </h1>
        <span className="text-2xl text-gray-400">
          Ligula risus auctor tempus magna feugiat lacinia.
        </span>
      </div>

      <div className="w-[87%] mx-auto mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-6xl w-full">
          <div>
            <span className="text-[28px] font-medium text-gray-700">
              Mockup Poster
            </span>
            <div className="overflow-hidden rounded-xl shadow-lg mt-10">
              <img
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-8-img.jpg"
                alt="Poster 1"
                className="w-full h-90 object-cover transform transition-transform duration-500 hover:scale-110"
              />
            </div>
          </div>

          <div>
            <span className="text-[28px] font-medium text-gray-700">
              Glued Poster
            </span>
            <div className="overflow-hidden rounded-xl shadow-lg mt-10">
              <img
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-7-img.jpg"
                alt="Poster 1"
                className="w-full h-90 object-cover transform transition-transform duration-500 hover:scale-110"
              />
            </div>
          </div>

          <div>
            <span className="text-[28px] font-medium text-gray-700">
              Double Color
            </span>
            <div className="overflow-hidden rounded-xl shadow-lg mt-10">
              <img
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-10-img.jpg"
                alt="Poster 1"
                className="w-full h-90 object-cover transform transition-transform duration-500 hover:scale-110"
              />
            </div>
          </div>

          <div>
            <span className="text-[28px] font-medium text-gray-700">
              Mockup Poster
            </span>
            <div className="overflow-hidden rounded-xl shadow-lg mt-10">
              <img
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-5-img.jpg"
                alt="Poster 1"
                className="w-full h-90 object-cover transform transition-transform duration-500 hover:scale-110"
              />
            </div>
          </div>

          <div>
            <span className="text-[28px] font-medium text-gray-700">
              Vintage Poster
            </span>
            <div className="overflow-hidden rounded-xl shadow-lg mt-10">
              <img
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-2-img.jpg"
                alt="Poster 1"
                className="w-full h-90 object-cover transform transition-transform duration-500 hover:scale-110"
              />
            </div>
          </div>

          <div>
            <span className="text-[28px] font-medium text-gray-700">
              Paper Portrait
            </span>
            <div className="overflow-hidden rounded-xl shadow-lg mt-10">
              <img
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-6-img.jpg"
                alt="Poster 1"
                className="w-full h-90 object-cover transform transition-transform duration-500 hover:scale-110"
              />
            </div>
          </div>
        </div>
        <div className=" flex gap-8 justify-center mt-24 text-2xl font-medium text-gray-500 items-center">
          <FaAngleLeft />
          <button style={{background:color}}  className="w-10 h-10 rounded text-white">
            1
          </button>
          <button className="w-10 h-10 rounded hover:border-2 border-gray-400 transition-colors  duration-500">
            2
          </button>
          <button>3</button>
          <FaAngleRight />
        </div>
        <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
        <div className="text-center mt-24">
          <h1 className="text-[60px] text-gray-700 font-sans font-medium my-5">
            Our Happy Customers
          </h1>
          <span className="text-[23px] text-gray-400 font-medium ">
            Ligula risus auctor tempus magna feugiat lacinia.
          </span>
        </div>
        <div className="w-400 flex flex-wrap items-center gap-10 mt-20 ">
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
        </div>

        <div className="w-[70%] mx-auto items-center py-10 mt-10">
          <h6 className="text-center text-2xl text-[#37474F]">
            Our clients love us as much as we love them
          </h6>
          <div className="flex justify-around mt-10 items-center">
            <div className="w-1/4 justify-center">
              <img
                className="w-[180px] mb-5"
                src="https://martex-tailwindcss.ibthemespro.com/images/brand-21.png"
                alt=""
              />
              <div className="flex items-center px-5 py-1 rounded-2xl bg-white  shadow-lg">
                <FaStar className="text-amber-400" />
                <FaStar className="text-amber-400 mx-1" />
                <FaStar className="text-amber-400 mx-1" />
                <FaStar className="text-amber-400 mx-1" />
                <FaRegStarHalfStroke className="text-amber-400" />
                <span className="ml-4 font-bold"> 4.7/5</span>
              </div>
            </div>

            <div className="w-1/4 justify-center">
              <img
                className="w-[160px] mb-5"
                src="https://martex-tailwindcss.ibthemespro.com/images/brand-22.png"
                alt=""
              />
              <div className="flex items-center px-5 py-1 rounded-2xl bg-white  shadow-lg">
                <FaStar className="text-amber-400" />
                <FaStar className="text-amber-400 mx-1" />
                <FaStar className="text-amber-400 mx-1" />
                <FaStar className="text-amber-400 mx-1" />
                <FaStar className="text-amber-400" />
                <span className="ml-4 font-bold"> 4.95/5</span>
              </div>
            </div>

            <div className="w-1/4 justify-center">
              <img
                className="w-[150px] mb-5"
                src="https://martex-tailwindcss.ibthemespro.com/images/brand-23.png"
                alt=""
              />
              <div className="flex items-center px-5 py-1 rounded-2xl bg-white  shadow-lg">
                <FaStar className="text-amber-400" />
                <FaStar className="text-amber-400 mx-1" />
                <FaStar className="text-amber-400 mx-1" />
                <FaStar className="text-amber-400 mx-1" />
                <FaRegStar className="text-amber-400" />
                <span className="ml-4 font-bold"> 4.24/5</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-white bg-[#3F51B5] rounded-2xl py-20">
          <div className="w-[60%] mx-auto text-center">
            <h1 className="text-[55px] font-medium">
              Give it a try, it's free!
            </h1>
            <h6 className="text-2xl my-7">
              It only takes a few clicks to get started
            </h6>
            <button style={{background:color}}  className="text-[20px] font-medium  px-8 py-3 rounded">
              Gat Started - it's free
            </button>
            <div className="w-[60%] mx-auto flex items-center mt-5 ">
              <FaCheck className="" />
              <span className="ml-3 text-[19px] font-medium">
                Free for 14 days, no credit card required.
              </span>
            </div>
          </div>
        </div>
        
      </div>

      <PageFooter />
    </div>
  );
}

export default OurProject;
