import React from "react";
import Navbar from "../Navbar";
import PageFooter from "../PageFooter";
import { FaArrowDown } from "react-icons/fa";
import { useStore } from "../../Stores/color.store";

const Download = () => {
  const { darkMode, color } = useStore();
  return (
    <div>
       
      <Navbar />
      <div className="w-230 pt-20 mx-auto">
        <div className="mt-24 p-4 border-b pb-10 border-dotted border-gray-500">
          <h2 className={`text-[35px] text-${[color]} font-medium mb-4`}>
            Latest Version
          </h2>
          <div className="flex justify-between mt-5">
            <div className="flex gap-6 items-end">
              <span className="text-[30px] font-semibold">4.13.019</span>
              <span className="text-[20px] text-gray-400">2023-05-31 </span>
              <span className="text-[24px] text-gray-700 font-semibold">
                68.91 MB
              </span>
            </div>
            <button style={{background:color}}  className="flex items-center gap-3 text-[20px]  px-5 py-2 rounded text-white hover:bg-white hover:text-gray-500 hover:border-2 border-gray-500 duration-300 ">
              <FaArrowDown />
              Download 4.13.019
            </button>
          </div>
        </div>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mt-8">
          <li className="text-[18px] text-gray-500 font-medium">
            <span className="text-[20px] font-bold text-gray-600">OS X</span>{" "}
            (10.7 or later is required)
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            <span className="font-bold">Windows</span> - also available as a
            portable version
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            <span className="font-bold">Windows 64 bit</span> - also available
            as a portable version
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixed Bug: "Euismod purus and blandit"
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixed Crash#4680682692
          </li>
        </ul>

        <div className="mt-24 p-4 border-b pb-10 border-dotted border-gray-500">
          <h2 className="text-[35px] text-gray-700 font-medium mb-4">
            Older Versions
          </h2>
          <div className="flex justify-between mt-5">
            <div className="flex gap-6 items-end">
              <span className="text-[30px] font-semibold">4.11.020</span>
              <span className="text-[20px] text-gray-400">2023-05-18 </span>
              <span className="text-[24px] text-gray-700 font-semibold">
                62.46 MB
              </span>
            </div>
            <button className="flex text-gray-500 items-center gap-3 text-[20px]  px-5 py-2 rounded font-medium border-2 border-gray-500 hover:bg-green-500 duration-300 hover:border-0 hover:text-white">
              <FaArrowDown />
              Download 4.11.020
            </button>
          </div>
        </div>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mt-8">
          <li className="text-[18px] text-gray-500 font-medium">
            Quaerat sodales sapien undo euismod purus and blandit egestas magna
            on macOS 10.12.*
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixed suscipit lectus auctor integer cursus orci vitae auctor
            integer
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixed Fringilla risus nec, luctus mauris auctor integer an auctor
            cursus euismod
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixed Crash#8341682687
          </li>
        </ul>

        <div className="mt-24 p-4 border-b pb-10 border-dotted border-gray-500">
          <div className="flex justify-between mt-5">
            <div className="flex gap-6 items-end">
              <span className="text-[30px] font-semibold">3.76.231</span>
              <span className="text-[20px] text-gray-400">2022-12-08 </span>
              <span className="text-[24px] text-gray-700 font-semibold">
                57.39 MB
              </span>
            </div>
            <button className="flex text-gray-500 items-center gap-3 text-[20px]  px-5 py-2 rounded font-medium border-2 border-gray-500 hover:bg-green-500 duration-300 hover:border-0 hover:text-white">
              <FaArrowDown />
              Download 3.76.231
            </button>
          </div>
        </div>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mt-8">
          <li className="text-[18px] text-gray-500 font-medium">
            Quaerat sodales sapien undo euismod magna on 10.12 (Sierra)
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixed suscipit lectus auctor integer cursus orci vitae auctor
            integer
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixed risus nec luctus mauris auctor integer an integera congue
            magna
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixed cubilia laoreet magna at auctor integer congue egestas
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fringilla risus nec, luctus mauris auctor integer an auctor cursus
            euismod purus pretium efficitur ipsum ligula undo cubilia laoreet
            magna and dolor suscipit
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixes other minor bugs
          </li>
        </ul>

        <div className="mt-24 p-4 border-b pb-10 border-dotted border-gray-500">
          <div className="flex justify-between mt-5">
            <div className="flex gap-6 items-end">
              <span className="text-[30px] font-semibold">4.0.018</span>
              <span className="text-[20px] text-gray-400">2023-02-26 </span>
              <span className="text-[24px] text-gray-700 font-semibold">
                64.95 MB
              </span>
            </div>
            <button className="flex text-gray-500 items-center gap-3 text-[20px]  px-5 py-2 rounded font-medium border-2 border-gray-500 hover:bg-green-500 duration-300 hover:border-0 hover:text-white">
              <FaArrowDown />
              Download 4.0.018
            </button>
          </div>
        </div>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mt-8">
          <li className="text-[18px] text-gray-500 font-medium">
            Fixes integer cursus orci bugs on 10.13 (High Sierra)
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixed auctor integer cursus orci vitae auctor integer
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixed Crash#8341689840
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixes other minor bugs
          </li>
        </ul>

        <div className="mt-24 p-4 border-b pb-10 border-dotted border-gray-500">
          <div className="flex justify-between mt-5">
            <div className="flex gap-6 items-end">
              <span className="text-[30px] font-semibold">3.76.231</span>
              <span className="text-[20px] text-gray-400"> 2022-12-08 </span>
              <span className="text-[24px] text-gray-700 font-semibold">
                57.39 MB
              </span>
            </div>
            <button className="flex text-gray-500 items-center gap-3 text-[20px]  px-5 py-2 rounded font-medium border-2 border-gray-500 hover:bg-green-500 duration-300 hover:border-0 hover:text-white">
              <FaArrowDown />
              Download 3.76.231
            </button>
          </div>
        </div>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mt-8">
          <li className="text-[18px] text-gray-500 font-medium">
            Quaerat sodales sapien undo euismod magna on 10.12 (Sierra)
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixed suscipit lectus auctor integer cursus orci vitae auctor
            integer
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixes integer cursus orci bugs on 10.13 (High Sierra)
          </li>
          <li className="text-[18px] text-gray-500 font-medium">
            Fixed auctor integer cursus orci vitae auctor integer
          </li>
        </ul>
      </div>
      <div className="mt-20 bg-gray-50 py-20">
        <div className="w-230 mx-auto flex items-center gap-23">
          <div className="w-100">
            <h2 className="text-[50px] font-medium text-gray-700 mb-5">Any questions?</h2>
            <p className="text-[22px] text-gray-400 mb-7">
              Don't hesitate to contact us about any question you might be
              interested in
            </p>
            <button  className="flex items-center gap-3 text-[20px]  px-5 py-2 rounded text-white hover:bg-white hover:text-gray-500 hover:border-2 border-gray-500 duration-300 ">
              Read the FAQs
            </button>
          </div>
          <img className="w-110"
            src="https://martex-tailwindcss.ibthemespro.com/images/help.png"
            alt=""
          />
        </div>
      </div>
      <PageFooter />
    </div>
  );
};

export default Download;
