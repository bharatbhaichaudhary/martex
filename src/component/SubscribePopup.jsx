import React, { useState } from "react";

export default function SubscribePopup() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center  bg-opacity-50 z-50">
      <div className="bg-white rounded-2xl shadow-lg w-112 relative">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-3 right-3 text-gray-500 hover:text-black bg-white rounded-full w-7 h-7"
        >
          ✕
        </button>

        <div className="flex justify-center mb-4">
          <img
            src="https://martex-tailwindcss.ibthemespro.com/images/modal-newsletter-blue.jpg"
            alt="newsletter"
            className="w-full h-50 rounded-t-2xl"
          />
        </div>
        <div className="p-6">
          <h2 className="text-[29px] font-bold text-center text-gray-700 mb-7">
            Stay up to date with our news, ideas and updates
          </h2>
          <input
            type="email"
            placeholder="You Email Address"
            className="w-full border rounded-lg px-4 py-4 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button className="w-full bg-blue-600 text-white font-semibold py-4 rounded-lg hover:bg-blue-700 transition">
            Subscribe Now
          </button>
        </div>
      </div>
    </div>
  );
}
