import React from "react";
import { FaGithubSquare, } from "react-icons/fa";
import { FaSquareFacebook } from "react-icons/fa6";
import { IoLogoTwitter } from "react-icons/io5";
import { IoIosBasketball } from "react-icons/io";
import { IoIosHeart } from "react-icons/io";



function PageFooter() {
  return (
    <div className="w-[87%] mx-auto">
      <footer className=" pt-20 ">
        <div className="">
          <div className="flex gap-16 border-b pb-20 border-gray-700">
           
            <div className="col-span-1 mr-15">
              <img src="/public/logo-pink.png" alt="Logo" className="w-40 " />
            </div>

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
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[20px] hover:text-black">
                    Our Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[20px] hover:text-black">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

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
                    Customers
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
            <div>
              <h3 className="text-[21px] font-bold text-gray-800 mb-3">
                Legal
              </h3>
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

            <div>
              <h3 className="text-[23px] font-bold text-gray-800 mb-3">
                Connect With Us
              </h3>
              <ul className="space-y-4 text-gray-600">
                <li>
                  <a href="#">hello@yourdomain.com</a>
                </li>
              </ul>
              <div className="flex gap-4 mt-5">
                <FaSquareFacebook className="text-3xl text-gray-500" />
                <IoLogoTwitter className="text-3xl text-gray-500" />
                <FaGithubSquare className="text-3xl text-gray-500" />
                <IoIosBasketball className="text-3xl text-gray-500" />
              </div>
            </div>
          </div>
          <div className="flex justify-between py-10">
            <span>© 2025 Martex. All Rights Reserved</span>
            <span className="flex items-center">
              Made with <IoIosHeart className="text-red-600 mx-1" /> by
              @elite-themes24
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default PageFooter;
