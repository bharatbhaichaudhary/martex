import React from "react";
import { FaSquareFacebook } from "react-icons/fa6";
import { IoLogoTwitter } from "react-icons/io5";
import { AiFillInstagram } from "react-icons/ai";
import { FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-20 ">
      <div className="w-[87%] mx-auto ">
        <div className="flex gap-16 border-b pb-20 border-gray-700">
          {/* Logo */}
          <div className="col-span-1 mr-15">
            <img src="/public/logo-pink.png" alt="Logo" className="w-40 " />
          </div>

          {/* Company */}
          <div>
            <h3 className=" text-[21px] font-bold text-gray-800 mb-3">
              Company
            </h3>
            <ul className="space-y-4 text-gray-600">
              <li>
                <a href="#" className="text-[20px]  hover:text-black">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-[20px] hover:text-black">
                  Our Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-[20px] hover:text-black">
                  Customers
                </a>
              </li>
              <li>
                <a href="#" className="text-[20px] hover:text-black">
                  Community
                </a>
              </li>
            </ul>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-[21px] font-bold text-gray-800 mb-3">
              Product
            </h3>
            <ul className="space-y-4 text-gray-600">
              <li>
                <a href="#" className="text-[20px] hover:text-black">
                  Integration
                </a>
              </li>
              <li>
                <a href="#" className="text-[20px] hover:text-black">
                  What’s New
                </a>
              </li>
              <li>
                <a href="#" className="text-[20px] hover:text-black">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="text-[20px] hover:text-black">
                  Help Center
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-[21px] font-bold text-gray-800 mb-3">Legal</h3>
            <ul className="space-y-4 text-gray-600">
              <li>
                <a href="#" className="text-[20px] hover:text-black">
                  Terms of Use
                </a>
              </li>
              <li>
                <a href="#" className="text-[20px] hover:text-black">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-[20px] hover:text-black">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-[20px] hover:text-black">
                  Site Map
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-[23px] font-bold text-gray-800 mb-3">
              Follow the Best
            </h3>
            <div className="flex items-center bg-gray-100 rounded-md overflow-hidden">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-7 py-3 bg-gray-100 focus:outline-none"
              />
              <button className="pr-3 text-green-600 text-2xl">➝</button>
            </div>
          </div>
        </div>
        <div className="flex justify-between py-15">
          <span>© 2025 Martex. All Rights Reserved</span>
          <div className="flex gap-4 text-2xl text-gray-500">
            <FaSquareFacebook/>
            <IoLogoTwitter/>
            <AiFillInstagram/>
            <FaYoutube/>
          </div>
        </div>
      </div>
    </footer>
  );
}
