import React from "react";
import Navbar from "../Navbar";
import PageFooter from "../PageFooter";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { LiaFutbol } from "react-icons/lia";
import { FaLinkedin } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";

function Team() {
  return (
    <div>
      <Navbar />
      <div className="w-[87%] mx-auto pt-20">
        <div className="w-200 mx-auto">
          <h1 className=" text-6xl text-center font-medium text-gray-600">
            All we do is dream and craft amazing products
          </h1>
        </div>

        <div className="flex flex-wrap gap-12 mt-20">
          <div className="w-[30%] group">
            <div className="overflow-hidden rounded-2xl h-83 mb-5">
              <img
                className="w-full rounded-2xl mb-5 h-83 object-cover shadow transition-transform duration-500 group-hover:scale-110"
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt=""
              />
            </div>

            <div className="flex justify-between">
              <div>
                <h4 className="text-[23px] font-medium text-gray-400">
                  Jonathan Barnes
                </h4>
                <span className="text-[20px]">Founder and CEO</span>
              </div>
              <div className="flex gap-3">
                <FaSquareFacebook className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
                <FaTwitter className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
              </div>
            </div>
          </div>

          <div className="w-[30%] group">
            <div className="overflow-hidden rounded-2xl h-83 mb-5">
              <img
                className="w-full rounded-2xl mb-5 h-83 object-cover shadow transition-transform duration-500 group-hover:scale-110"
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8dXNlciUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D"
              />
            </div>

            <div className="flex justify-between">
              <div>
                <h4 className="text-[23px] font-medium text-gray-400">
                  Jaime Fletcher
                </h4>
                <span className="text-[20px]">Senior Software Developer</span>
              </div>
              <div className="flex gap-3">
                <FaSquareFacebook className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
                <FaTwitter className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
              </div>
            </div>
          </div>

          <div className="w-[30%] group">
            <div className="overflow-hidden rounded-2xl h-83 mb-5">
              <img
                className="w-full rounded-2xl mb-5 h-83 object-cover shadow transition-transform duration-500 group-hover:scale-110"
                src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHVzZXIlMjBwcm9maWxlfGVufDB8fDB8fHww"
                alt=""
              />
            </div>

            <div className="flex justify-between">
              <div>
                <h4 className="text-[23px] font-medium text-gray-400">
                  Les Bakker
                </h4>
                <span className="text-[20px]">Software Engineer</span>
              </div>
              <div className="flex gap-3">
                <FaSquareFacebook className="text-[22px] text-gray-500" />
                <FaTwitter className="text-[22px] text-gray-500" />
              </div>
            </div>
          </div>

          <div className="w-[30%] group">
            <div className="overflow-hidden rounded-2xl h-83 mb-5">
              <img
                className="w-full rounded-2xl mb-5 h-83 object-cover shadow transition-transform duration-500 group-hover:scale-110"
                src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTl8fHVzZXIlMjBwcm9maWxlfGVufDB8fDB8fHww"
              />
            </div>

            <div className="flex justify-between">
              <div>
                <h4 className="text-[23px] font-medium text-gray-400">
                  Alyssa Garrison
                </h4>
                <span className="text-[20px]">Web Development</span>
              </div>
              <div className="flex gap-3">
                <FaSquareFacebook className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
                <LiaFutbol className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
              </div>
            </div>
          </div>

          <div className="w-[30%] group">
            <div className="overflow-hidden rounded-2xl h-83 mb-5">
              <img
                className="w-full rounded-2xl mb-5 h-83 object-cover shadow transition-transform duration-500 group-hover:scale-110"
                src="https://images.unsplash.com/photo-1584999734482-0361aecad844?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTN8fHVzZXIlMjBwcm9maWxlfGVufDB8fDB8fHww"
              />
            </div>

            <div className="flex justify-between">
              <div>
                <h4 className="text-[23px] font-medium text-gray-400">
                  Charlotte Johnson
                </h4>
                <span className="text-[20px]">Content Manager</span>
              </div>
              <div className="flex gap-3">
                <FaSquareFacebook className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
                <LiaFutbol className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
              </div>
            </div>
          </div>

          <div className="w-[30%] group ">
            <div className="overflow-hidden rounded-2xl h-83 mb-5">
              <img
                className="w-full rounded-2xl mb-5 h-83 object-cover shadow transition-transform duration-500 group-hover:scale-110"
                src="https://images.unsplash.com/photo-1638368349569-e49499196d9f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTgzfHx1c2VyJTIwcHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D"
              />
            </div>

            <div className="flex justify-between">
              <div>
                <h4 className="text-[23px] font-medium text-gray-400">
                  Olivia Steiner
                </h4>
                <span className="text-[20px]">Customers Manager</span>
              </div>
              <div className="flex gap-3">
                <FaSquareFacebook className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
                <FaTwitter className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
              </div>
            </div>
          </div>

          <div className="w-[30%] group ">
            <div className="overflow-hidden rounded-2xl h-83 mb-5">
              <img
                className="w-full rounded-2xl mb-5 h-83 object-cover shadow transition-transform duration-500 group-hover:scale-110"
                src="https://images.unsplash.com/photo-1639149888905-fb39731f2e6c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D"
              />
            </div>

            <div className="flex justify-between">
              <div>
                <h4 className="text-[23px] font-medium text-gray-400">
                  Charles Fairless
                </h4>
                <span className="text-[20px]">Customers Manager</span>
              </div>
              <div className="flex gap-3">
                <FaSquareFacebook className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
                <FaTwitter className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
              </div>
            </div>
          </div>

          <div className="w-[30%] group ">
            <div className="overflow-hidden rounded-2xl h-83 mb-5">
              <img
                className="w-full rounded-2xl mb-5 h-83 object-cover shadow transition-transform duration-500 group-hover:scale-110"
                src="https://images.unsplash.com/photo-1546961329-78bef0414d7c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHVzZXJ8ZW58MHx8MHx8fDA%3D"
              />
            </div>

            <div className="flex justify-between">
              <div>
                <h4 className="text-[23px] font-medium text-gray-400">
                  Nancy Taylor
                </h4>
                <span className="text-[20px]">Head of Marketing</span>
              </div>
              <div className="flex gap-3">
                <FaSquareFacebook className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
                <FaTwitter className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
              </div>
            </div>
          </div>

          <div className="w-[30%] group ">
            <div className="overflow-hidden rounded-2xl h-83 mb-5">
              <img
                className="w-full rounded-2xl mb-5 h-83 object-cover shadow transition-transform duration-500 group-hover:scale-110"
                src="https://images.unsplash.com/photo-1701615004837-40d8573b6652?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHVzZXJ8ZW58MHx8MHx8fDA%3D"
              />
            </div>

            <div className="flex justify-between">
              <div>
                <h4 className="text-[23px] font-medium text-gray-400">
                  Robert Walder
                </h4>
                <span className="text-[20px]">Product Manager</span>
              </div>
              <div className="flex gap-3">
                <FaSquareFacebook className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
                <FaTwitter className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
              </div>
            </div>
          </div>

          <div className="w-[30%] group ">
            <div className="overflow-hidden rounded-2xl h-83 mb-5">
              <img
                className="w-full rounded-2xl mb-5 h-83 object-cover shadow transition-transform duration-500 group-hover:scale-110"
                src="https://plus.unsplash.com/premium_photo-1669882305273-674eff6567af?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHVzZXJ8ZW58MHx8MHx8fDA%3D"
              />
            </div>

            <div className="flex justify-between">
              <div>
                <h4 className="text-[23px] font-medium text-gray-400">
                  Michael Green
                </h4>
                <span className="text-[20px]">Marketing Manager</span>
              </div>
              <div className="flex gap-3">
                <FaSquareFacebook className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
                <FaTwitter className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
              </div>
            </div>
          </div>

          <div className="w-[30%] group ">
            <div className="overflow-hidden rounded-2xl h-83 mb-5">
              <img
                className="w-full rounded-2xl mb-5 h-83 object-cover shadow transition-transform duration-500 group-hover:scale-110"
                src="https://images.unsplash.com/flagged/photo-1573740144655-bbb6e88fb18a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fHVzZXJ8ZW58MHx8MHx8fDA%3D"
              />
            </div>

            <div className="flex justify-between">
              <div>
                <h4 className="text-[23px] font-medium text-gray-400">
                  Nadine Adams
                </h4>
                <span className="text-[20px]">Marketing Copywriter</span>
              </div>
              <div className="flex gap-3">
                <FaSquareFacebook className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
                <FaPinterest className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
              </div>
            </div>
          </div>

          <div className="w-[30%] group ">
            <div className="overflow-hidden rounded-2xl h-83 mb-5">
              <img
                className="w-full rounded-2xl mb-5 h-83 object-cover shadow transition-transform duration-500 group-hover:scale-110"
                src="https://images.unsplash.com/photo-1639149888905-fb39731f2e6c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D"
              />
            </div>

            <div className="flex justify-between">
              <div>
                <h4 className="text-[23px] font-medium text-gray-400">
                  Andrew Barker
                </h4>
                <span className="text-[20px]">Product Support Manager</span>
              </div>
              <div className="flex gap-3">
                <FaSquareFacebook className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
                <FaLinkedin className="text-[22px] text-gray-500 hover:text-gray-600 transition duration-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="h-120 text-white flex relative mt-20 items-center border rounded-2xl px-20 bg-[#7C4DFF]">
          <div className="w-130">
            <h1 className="text-[53px] font-bold leading-tight">
              We are looking for talented individuals
            </h1>
            <p className="text-[21px] font-medium my-8">
              We're constantly looking for talented people to join our team.
              Don't hesitate to get in touch with us
            </p>
            <button className="bg-green-500 text-[20px] font-medium rounded py-3 px-8">
              See open roles
            </button>
          </div>
          <img
            className="w-120 absolute -right-10"
            src="https://martex-tailwindcss.ibthemespro.com/images/img-16.png"
            alt=""
          />
        </div>

        <div className="text-center w-173 mx-auto mt-20">
          <h1 className="text-[62px] font-medium text-gray-600 ">
            Open Roles at Martex
          </h1>
          <p className="text-[22px] text-gray-400 mt-5">
            We’re building a better way to work, fueled by transparency, trust,
            and technology that is a force for positive change for the hourly
            workforce
          </p>
        </div>

        <div className="flex gap-5 flex-wrap mt-20">
          <div className="bg-gray-100 w-[49%] px-8 py-6 rounded-2xl hover:shadow-[0_0_15px_2px_rgba(0,0,0,0.1)]  transition duration-600">
            <span className="text-[18px] text-gray-500 font-medium uppercase hover:text-gray-800 transition duration-600">
              sales
            </span>
            <h3 className="text-2xl text-gray-600 font-bold my-3">
              Senior Account Executive
            </h3>
            <span className="text-[18px] text-gray-500 hover:text-gray-800 transition duration-600">
              New York, NY / Full time
            </span>
          </div>

          <div className="bg-gray-100 w-[49%] px-8 py-6 rounded-2xl hover:shadow-[0_0_15px_2px_rgba(0,0,0,0.1)]  transition duration-600">
            <span className="text-[18px] text-gray-500 font-medium uppercase hover:text-gray-800 transition duration-600">
              engineering
            </span>
            <h3 className="text-2xl text-gray-600 font-bold my-3">
              Software Engineer, Security
            </h3>
            <span className="text-[18px] text-gray-500 hover:text-gray-800 transition duration-600">
              Vancouver, British Columbia, Caneda / Remote
            </span>
          </div>

          <div className="bg-gray-100 w-[49%] px-8 py-6 rounded-2xl hover:shadow-[0_0_15px_2px_rgba(0,0,0,0.1)]  transition duration-600">
            <span className="text-[18px] text-gray-500 font-medium uppercase hover:text-gray-800 transition duration-600">
              engineering
            </span>
            <h3 className="text-2xl text-gray-600 font-bold my-3">
              Senior Backend Engineer
            </h3>
            <span className="text-[18px] text-gray-500 hover:text-gray-800 transition duration-600">
              New York, NY / Full time
            </span>
          </div>

          <div className="bg-gray-100 w-[49%] px-8 py-6 rounded-2xl hover:shadow-[0_0_15px_2px_rgba(0,0,0,0.1)]  transition duration-600">
            <span className="text-[18px] text-gray-500 font-medium uppercase hover:text-gray-800 transition duration-600">
              engineering
            </span>
            <h3 className="text-2xl text-gray-600 font-bold my-3">
              Engineering Tech Lend
            </h3>
            <span className="text-[18px] text-gray-500 hover:text-gray-800 transition duration-600">
              Vancouver, British Columbia, Caneda / Remote
            </span>
          </div>

          <div className="bg-gray-100 w-[49%] px-8 py-6 rounded-2xl hover:shadow-[0_0_15px_2px_rgba(0,0,0,0.1)]  transition duration-600">
            <span className="text-[18px] text-gray-500 font-medium uppercase hover:text-gray-800 transition duration-600">
              sales
            </span>
            <h3 className="text-2xl text-gray-600 font-bold my-3">
              Mid-Market Account Executive
            </h3>
            <span className="text-[18px] text-gray-500 hover:text-gray-800 transition duration-600">
              New York, NY / Full time
            </span>
          </div>

          <div className="bg-gray-100 w-[49%] px-8 py-6 rounded-2xl hover:shadow-[0_0_15px_2px_rgba(0,0,0,0.1)]  transition duration-600">
            <span className="text-[18px] text-gray-500 font-medium uppercase hover:text-gray-800 transition duration-600">
              engineering
            </span>
            <h3 className="text-2xl text-gray-600 font-bold my-3">
              Product Marketing manager
            </h3>
            <span className="text-[18px] text-gray-500 hover:text-gray-800 ">
              Vancouver, British Columbia, Caneda / Remote
            </span>
          </div>
        </div>

        <div className=" text-center my-24">
          <h1 className="text-[54px] text-gray-600 font-bold">
            We can't wait to meet you
          </h1>
          <button className="bg-green-500 hover:bg-green-700 transition duration-600 px-10 py-3 rounded text-[20px] text-white mt-5 font-medium">
            hollo@yourdomain.com
          </button>
        </div>

        <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
      </div>

      <PageFooter />
    </div>
  );
}

export default Team;
