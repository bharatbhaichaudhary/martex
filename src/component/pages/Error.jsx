import React from "react";
import Navbar from "../Navbar";

const Error = () => {
  return (
    <div>
      <Navbar />
      <div className="py-24 w-200 mx-auto flex flex-col items-center">
        <img
          className="w-170"
          src="https://martex-tailwindcss.ibthemespro.com/images/error-404.png"
          alt=""
        />
        <h1 className="mt-16 text-[66px] font-bold text-gray-600">
          Page Not Found
        </h1>
        <p className="text-center px-20 text-[27px] text-gray-500">
          Oops! The page you are looking for might have been moved, renamed or
          might never existed
        </p>
        <button className="bg-green-500 mt-10 px-7 py-2 rounded text-white text-[20px] font-medium">
          Back to Home
        </button>
      </div>
      <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>

      <div className="flex justify-between px-24 py-15">
        <span className="text-[18px] text-gray-500 font-medium">© 2025 Martex Labs, Inc.</span>
        <div  className="text-[18px] text-gray-500 font-medium flex">
            <span className="pr-5 border-r-2">Privacy Policy </span>
            <span className="pl-5"> Terms & Conditions</span>
        </div>
      </div>
    </div>
  );
};

export default Error;
