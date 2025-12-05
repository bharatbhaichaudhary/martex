import React, { useState } from "react";
import Navbar from "../Navbar";
import PageFooter from "../PageFooter";
import { IoSettingsOutline } from "react-icons/io5";
import { RiAccountCircleLine } from "react-icons/ri";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { MdOutlineCollectionsBookmark } from "react-icons/md";
import { IoMdAdd } from "react-icons/io";
import { GoDash } from "react-icons/go";
import { useStore } from "../../Stores/color.store";

const Help = () => {
  const { darkMode, color } = useStore();
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  const [Getting, setGetting] = useState("Getting");

  return (
    <div>
      <Navbar />
      <div className="pt-24">
        <h1 className="text-center text-[62px] text-gray-700 font-bold mt-15">
          How Can We Help?
        </h1>
      </div>
      <div className="w-242 mx-auto mt-15">
        <div className="flex justify-between">
          <div
            onClick={() => setGetting("Getting")}
            className={`w-57 h-39 rounded-2xl flex flex-col items-center justify-center border text-gray-400 ${
              Getting === "Getting"
                ? "bg-green-400 border-0 text-white"
                : "bg-white text-gray-400"
            }`}
          >
            <IoSettingsOutline className="text-6xl" />
            <h4 className="text-[18px]">Getting Started</h4>
          </div>

          <div
            onClick={() => setGetting("Account")}
            className={`w-57 h-39 rounded-2xl flex flex-col items-center justify-center border text-gray-400 ${
              Getting === "Account"
                ? "bg-green-400 border-0 text-white"
                : "bg-white text-gray-400"
            }`}
          >
            <RiAccountCircleLine className="text-6xl" />
            <h4 className="text-[18px]">My Account</h4>
          </div>

          <div
            onClick={() => setGetting("Pricing")}
            className={`w-57 h-39 rounded-2xl flex flex-col items-center justify-center border text-gray-400 ${
              Getting === "Pricing"
                ? "bg-green-400 border-0 text-white"
                : "bg-white text-gray-400"
            }`}
          >
            <RiMoneyDollarCircleLine className="text-6xl" />
            <h4 className="text-[18px]">Getting Started</h4>
          </div>

          <div
            onClick={() => setGetting("Questions")}
            className={`w-57 h-39 rounded-2xl flex flex-col items-center justify-center border text-gray-400 ${
              Getting === "Questions"
                ? "bg-green-400 border-0 text-white"
                : "bg-white text-gray-400"
            }`}
          >
            <MdOutlineCollectionsBookmark className="text-6xl" />
            <h4 className="text-[18px]">Getting Started</h4>
          </div>
        </div>

        <div className="mt-10">
          {Getting === "Getting" && (
            <div className="mt-10">
              <div className="border-b">
                <button
                  className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-500"
                  onClick={() => toggleAccordion(1)}
                >
                  What is Martex and how does it work?
                  <span className="text-4xl">
                    {activeIndex === 1 ? <GoDash /> : <IoMdAdd />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === 1 ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <p className="mt-1 text-[20px] text-gray-500 font-normal mb-4">
                    Sagittis congue augue egestas volutpat egestas magna
                    suscipit egestas magna ipsum vitae purus congue efficitur
                    and ipsum primis in cubilia laoreet augue egestas luctus
                    donec and curabitur dapibus
                  </p>
                </div>
              </div>

              <div className="border-b">
                <button
                  className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-500"
                  onClick={() => toggleAccordion(2)}
                >
                  What's inside the package?
                  <span className="text-4xl">
                    {activeIndex === 2 ? <GoDash /> : <IoMdAdd />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === 2 ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <p className="mt-1 text-[20px] text-gray-500 font-normal mb-4">
                    Sagittis congue augue egestas volutpat egestas magna
                    suscipit egestas magna ipsum vitae purus congue efficitur
                    and ipsum primis in cubilia laoreet augue egestas luctus
                    donec and curabitur dapibus
                  </p>
                </div>
              </div>

              <div className="border-b">
                <button
                  className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-600"
                  onClick={() => toggleAccordion(3)}
                >
                  General settings
                  <span className="text-4xl">
                    {activeIndex === 3 ? <GoDash /> : <IoMdAdd />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === 3 ? "max-h-60" : "max-h-0"
                  }`}
                >
                  <p className="mt-3 text-[20px] text-gray-500 font-normal mb-4">
                    Sagittis congue augue egestas volutpat egestas magna
                    suscipit egestas magna ipsum vitae purus congue efficitur
                    and ipsum primis in cubilia laoreet augue egestas luctus
                    donec and curabitur dapibus
                  </p>
                </div>
              </div>

              <div className="border-b">
                <button
                  className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-600"
                  onClick={() => toggleAccordion(4)}
                >
                  Which languages does Martex support?
                  <span className="text-4xl text-gray-500 font-medium">
                    {activeIndex === 4 ? <GoDash /> : <IoMdAdd />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === 4 ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <p className="mt-1 text-[20px] text-gray-500 font-normal mb-4">
                    Sagittis congue augue egestas volutpat egestas magna
                    suscipit egestas magna ipsum vitae purus congue efficitur
                    and ipsum primis in cubilia laoreet augue egestas luctus
                    donec and curabitur dapibus
                  </p>
                </div>
              </div>
            </div>
          )}

          {Getting === "Account" && (
            <div>
              <div className="mt-10">
                <div className="border-b">
                  <button
                    className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-500"
                    onClick={() => toggleAccordion(1)}
                  >
                    Sign up and manage your account
                    <span className="text-4xl">
                      {activeIndex === 1 ? <GoDash /> : <IoMdAdd />}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      activeIndex === 1 ? "max-h-40" : "max-h-0"
                    }`}
                  >
                    <p className="mt-1 text-[20px] text-gray-500 font-normal mb-4">
                      Sagittis congue augue egestas volutpat egestas magna
                      suscipit egestas magna ipsum vitae purus congue efficitur
                      and ipsum primis in cubilia laoreet augue egestas luctus
                      donec and curabitur dapibus
                    </p>
                  </div>
                </div>

                <div className="border-b">
                  <button
                    className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-500"
                    onClick={() => toggleAccordion(2)}
                  >
                    Manage account settings
                    <span className="text-4xl">
                      {activeIndex === 2 ? <GoDash /> : <IoMdAdd />}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      activeIndex === 2 ? "max-h-40" : "max-h-0"
                    }`}
                  >
                    <p className="mt-1 text-[20px] text-gray-500 font-normal mb-4">
                      Sagittis congue augue egestas volutpat egestas magna
                      suscipit egestas magna ipsum vitae purus congue efficitur
                      and ipsum primis in cubilia laoreet augue egestas luctus
                      donec and curabitur dapibus
                    </p>
                  </div>
                </div>

                <div className="border-b">
                  <button
                    className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-600"
                    onClick={() => toggleAccordion(3)}
                  >
                    General settings
                    <span className="text-4xl">
                      {activeIndex === 3 ? <GoDash /> : <IoMdAdd />}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      activeIndex === 3 ? "max-h-60" : "max-h-0"
                    }`}
                  >
                    <p className="mt-3 text-[20px] text-gray-500 font-normal mb-4">
                      Sagittis congue augue egestas volutpat egestas magna
                      suscipit egestas magna ipsum vitae purus congue efficitur
                      and ipsum primis in cubilia laoreet augue egestas luctus
                      donec and curabitur dapibus
                    </p>
                  </div>
                </div>

                <div className="border-b">
                  <button
                    className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-600"
                    onClick={() => toggleAccordion(4)}
                  >
                    Change language or location settings
                    <span className="text-4xl text-gray-500 font-medium">
                      {activeIndex === 4 ? <GoDash /> : <IoMdAdd />}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      activeIndex === 4 ? "max-h-40" : "max-h-0"
                    }`}
                  >
                    <p className="mt-1 text-[20px] text-gray-500 font-normal mb-4">
                      Sagittis congue augue egestas volutpat egestas magna
                      suscipit egestas magna ipsum vitae purus congue efficitur
                      and ipsum primis in cubilia laoreet augue egestas luctus
                      donec and curabitur dapibus
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {Getting === "Pricing" && (
            <div className="mt-10">
              <div className="border-b">
                <button
                  className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-500"
                  onClick={() => toggleAccordion(1)}
                >
                  How much does Martex cost?
                  <span className="text-4xl">
                    {activeIndex === 1 ? <GoDash /> : <IoMdAdd />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === 1 ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <p className="mt-1 text-[20px] text-gray-500 font-normal mb-4">
                    Sagittis congue augue egestas volutpat egestas magna
                    suscipit egestas magna ipsum vitae purus congue efficitur
                    and ipsum primis in cubilia laoreet augue egestas luctus
                    donec and curabitur dapibus
                  </p>
                </div>
              </div>

              <div className="border-b">
                <button
                  className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-500"
                  onClick={() => toggleAccordion(2)}
                >
                  I didn't receive the license key after purchased
                  <span className="text-4xl">
                    {activeIndex === 2 ? <GoDash /> : <IoMdAdd />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === 2 ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <p className="mt-1 text-[20px] text-gray-500 font-normal mb-4">
                    Sagittis congue augue egestas volutpat egestas magna
                    suscipit egestas magna ipsum vitae purus congue efficitur
                    and ipsum primis in cubilia laoreet augue egestas luctus
                    donec and curabitur dapibus
                  </p>
                </div>
              </div>

              <div className="border-b">
                <button
                  className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-500"
                  onClick={() => toggleAccordion(3)}
                >
                  Do you offer discounts for annual plans?
                  <span className="text-4xl">
                    {activeIndex === 3 ? <GoDash /> : <IoMdAdd />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === 3 ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <p className="mt-1 text-[20px] text-gray-500 font-normal mb-4">
                    Sagittis congue augue egestas volutpat egestas magna
                    suscipit egestas magna ipsum vitae purus congue efficitur
                    and ipsum primis in cubilia laoreet augue egestas luctus
                    donec and curabitur dapibus
                  </p>
                </div>
              </div>

              <div className="border-b">
                <button
                  className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-500"
                  onClick={() => toggleAccordion(5)}
                >
                  How safe is my data?
                  <span className="text-4xl">
                    {activeIndex === 5 ? <GoDash /> : <IoMdAdd />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === 5 ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <p className="mt-1 text-[20px] text-gray-500 font-normal mb-4">
                    Sagittis congue augue egestas volutpat egestas magna
                    suscipit egestas magna ipsum vitae purus congue efficitur
                    and ipsum primis in cubilia laoreet augue egestas luctus
                    donec and curabitur dapibus
                  </p>
                </div>
              </div>

              <div className="border-b">
                <button
                  className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-500"
                  onClick={() => toggleAccordion(4)}
                >
                  How to request a refund?
                  <span className="text-4xl">
                    {activeIndex === 4 ? <GoDash /> : <IoMdAdd />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === 4 ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <p className="mt-1 text-[20px] text-gray-500 font-normal mb-4">
                    Sagittis congue augue egestas volutpat egestas magna
                    suscipit egestas magna ipsum vitae purus congue efficitur
                    and ipsum primis in cubilia laoreet augue egestas luctus
                    donec and curabitur dapibus
                  </p>
                </div>
              </div>
            </div>
          )}

          {Getting === "Questions" && (
            <div className="mt-10">
              <div className="border-b">
                <button
                  className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-500"
                  onClick={() => toggleAccordion(1)}
                >
                  What is Martex and how does it work?
                  <span className="text-4xl">
                    {activeIndex === 1 ? <GoDash /> : <IoMdAdd />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === 1 ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <p className="mt-1 text-[20px] text-gray-500 font-normal mb-4">
                    Sagittis congue augue egestas volutpat egestas magna
                    suscipit egestas magna ipsum vitae purus congue efficitur
                    and ipsum primis in cubilia laoreet augue egestas luctus
                    donec and curabitur dapibus
                  </p>
                </div>
              </div>

              <div className="border-b">
                <button
                  className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-500"
                  onClick={() => toggleAccordion(2)}
                >
                  What's inside the package?
                  <span className="text-4xl">
                    {activeIndex === 2 ? <GoDash /> : <IoMdAdd />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === 2 ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <p className="mt-1 text-[20px] text-gray-500 font-normal mb-4">
                    Sagittis congue augue egestas volutpat egestas magna
                    suscipit egestas magna ipsum vitae purus congue efficitur
                    and ipsum primis in cubilia laoreet augue egestas luctus
                    donec and curabitur dapibus
                  </p>
                </div>
              </div>

              <div className="border-b">
                <button
                  className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-600"
                  onClick={() => toggleAccordion(3)}
                >
                  General settings
                  <span className="text-4xl">
                    {activeIndex === 3 ? <GoDash /> : <IoMdAdd />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === 3 ? "max-h-60" : "max-h-0"
                  }`}
                >
                  <p className="mt-3 text-[20px] text-gray-500 font-normal mb-4">
                    Sagittis congue augue egestas volutpat egestas magna
                    suscipit egestas magna ipsum vitae purus congue efficitur
                    and ipsum primis in cubilia laoreet augue egestas luctus
                    donec and curabitur dapibus
                  </p>
                </div>
              </div>

              <div className="border-b">
                <button
                  className="w-full flex justify-between items-center py-4 text-left font-medium  text-3xl text-gray-600"
                  onClick={() => toggleAccordion(4)}
                >
                  Which languages does Martex support?
                  <span className="text-4xl text-gray-500 font-medium">
                    {activeIndex === 4 ? <GoDash /> : <IoMdAdd />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    activeIndex === 4 ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <p className="mt-1 text-[20px] text-gray-500 font-normal mb-4">
                    Sagittis congue augue egestas volutpat egestas magna
                    suscipit egestas magna ipsum vitae purus congue efficitur
                    and ipsum primis in cubilia laoreet augue egestas luctus
                    donec and curabitur dapibus
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

   \

      <section className="bg-gray-100 py-16 mt-10">
        <div className="w-270 mx-auto px-6 grid md:grid-cols-2 items-center gap-7">
          <div>
            <h2 className="text-5xl font-bold text-gray-700 mb-4">
              Still need help?
            </h2>
            <p className="text-gray-600 mb-6 text-[20px]">
              Don't hesitate to contact us about any question you might be
              interested in
            </p>
            <button style={{background:color}}  className=" text-white px-6 py-3 rounded-md font-medium hover:bg-green-600 transition">
              Ask your question here
            </button>
          </div>

          
          <div className="flex justify-center">
            <img 
              src="https://martex-tailwindcss.ibthemespro.com/images/help.png"
              alt="Help Illustration"
              className="max-100"
            />
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
};

export default Help;
