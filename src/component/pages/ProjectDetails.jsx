import React from "react";
import Navbar from "../Navbar";
import PageFooter from "../PageFooter";
import { FaChevronRight } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { FaCheck } from "react-icons/fa";

const ProjectDetails = () => {
  return (
    <div>
      <Navbar />
      <div className="w-[87%] mx-auto pt-24">
        <div className="mt-20 w-[84%] mx-auto ">
          <h1 className="text-[64px] font-bold text-gray-600">
            Online shopping concept for
          </h1>
          <h1 className="text-[64px] font-bold text-gray-600">
            mobile app templates
          </h1>
          <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
          <div className="flex flex-wrap mt-10 gap-x-10">
            <div>
              <div className=" ">
                <span className="text-[20px] font-medium text-gray-700">
                  Category:
                </span>
                <span className="text-[20px] text-gray-400"> Development</span>
              </div>
              <div className=" ">
                <span className="text-[20px] font-medium text-gray-700">
                  Client:
                </span>
                <span className="text-[20px] text-gray-400">
                  {" "}
                  elite-themes24
                </span>
              </div>
            </div>
            <div>
              <div className=" ">
                <span className="text-[20px] font-medium text-gray-700">
                  Start Date:
                </span>
                <span className="text-[20px] text-gray-400"> 2023-02-28</span>
              </div>
              <div className=" ">
                <span className="text-[20px]  text-green-700">
                  www.website.com
                </span>
              </div>
            </div>
            <div className="">
              <span className="text-[20px] font-medium text-gray-700">
                Handover:
              </span>
              <span className="text-[20px] text-gray-400"> 2023-04-30</span>
            </div>
          </div>

          <div className="mt-24">
            <img
              className="w-full rounded-2xl"
              src="https://martex-tailwindcss.ibthemespro.com/images/projects/project-07.jpg"
              alt=""
            />
          </div>
          <p className="text-[20px] mt-15 text-gray-500">
            Integer congue sagittis augue egestas velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque diam augue fusce sapien nulla a primis lacinia
            ipsum a molestie blandit and justo an aliquet eget molestie sagittis
            at quaerat sodales
          </p>
          <ul className="text-[19px] mt-5 text-gray-500 list-disc pl-3">
            <li className="mb-3">
              Quaerat sodales sapien undo velna purus euismod purus velna
              blandit vitae auctor and congue magna tempor sapien gravida
              laoreet turpis urna augue, viverra a augue eget tempor diam
            </li>
            <li>
              Nemo ipsam egestas volute turpis dolores ut aliquam quaerat
              sodales sapien congue and augue egestas
            </li>
          </ul>
          <h4 className="text-4xl font-medium text-gray-700 my-10">
            Overview & Challenge
          </h4>

          <p className="text-[20px] mt-15 text-gray-500">
            Congue sagittis augue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce aliquam
          </p>

          <p className="text-[20px] mt-15 text-gray-500">
            Congue augue sagittis egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lorem nulla an aliquam lacinia
            justo molestie blandit justo diam an aliquet tortor sagittis lacinia
            molestie diam egestas
          </p>

          <ul className="text-[19px] mt-5 text-gray-500 list-disc pl-3">
            <li className="mb-3">
              Quaerat sodales sapien undo velna purus euismod purus velna
              blandit vitae auctor and congue magna tempor sapien gravida
              laoreet turpis urna augue, viverra a augue eget tempor diam
            </li>
            <li>
              Nemo ipsam egestas volute turpis dolores ut aliquam quaerat
              sodales sapien congue and augue egestas
            </li>
          </ul>

          <div className="grid grid-cols-2 gap-4 max-w-4xl mx-auto py-4 mt-20">
            {/* First Row (2 images side by side) */}
            <div className="overflow-hidden rounded-lg">
              <img
                src="https://martex-tailwindcss.ibthemespro.com/images/projects/project-10.jpg"
                alt="Image 1"
                className="w-full h-98 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>

            <div className="overflow-hidden rounded-lg">
              <img
                src="https://martex-tailwindcss.ibthemespro.com/images/projects/project-11.jpg"
                alt="Image 2"
                className="w-full h-98 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>

            {/* Second Row (1 full width image) */}
            <div className="col-span-2 overflow-hidden rounded-lg">
              <img
                src="https://martex-tailwindcss.ibthemespro.com/images/projects/project-08.jpg"
                alt="Image 3"
                className="w-full h-114 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
          </div>

          <h4 className="text-4xl font-medium text-gray-700 my-10">
            Project Summary
          </h4>

          <p className="text-[20px] mt-15 text-gray-500">
            Congue augue sagittis egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lorem nulla an aliquam lacinia
            justo molestie blandit justo diam an aliquet tortor sagittis lacinia
            molestie diam egestas
          </p>

          <ul className="text-[19px] mt-5 text-gray-500 list-disc pl-3">
            <li className="mb-2">
              Aliqum mullam blandit tempor sapien gravida donec ipsum porta
              justo. Laoreet turpis urna augue, viverra a augue eget, dictum
              tempor diam pulvinar dictum tempor
            </li>
            <li className="mb-2">
              Blandit velna vitae auctor and congue magna tempor sapien eget
              gravida laoreet turpis
            </li>
            <li>
              Nemo ipsam egestas volute turpis dolores ut aliquam quaerat
              sodales sapien congue and augue egestas
            </li>
          </ul>

          <p className="text-[20px] mt-15 text-gray-500">
            Sagittis augue congue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque aliquam fusce blandit
          </p>

          <div className="mt-10">
            <img
              className="w-full rounded-2xl"
              src="https://martex-tailwindcss.ibthemespro.com/images/projects/project-09.jpg"
              alt=""
            />
          </div>

          <h4 className="text-4xl font-medium text-gray-700 my-10">
            Solution & Results
          </h4>

          <p className="text-[20px] mt-15 text-gray-500">
            Sagittis congue augue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lacinia placerat and nulla justo
            molestie blandit justo diam aliquet tortor molestie sagittis lacinia
            undo and mullam molestie diam luctus donec bibendum aliquet massa
            elementum. Libero quisque lacus and ligula massa lorem
          </p>

          <ul className="text-[19px] mt-5 text-gray-500 list-disc pl-3">
            <li className="mb-2">
              Sagittis congue augue egestas volutpat egestas magna suscipit
              egestas magna ipsum and vitae efficitur purus and ipsum primis in
              cubilia laoreet augue egestas luctus donec.
            </li>
            <li className="mb-2">
              Aliqum mullam blandit tempor sapien gravida donec ipsum porta
              justo. Laoreet turpis urna augue, viverra a augue eget, dictum
              tempor diam pulvinar dictum tempor
            </li>
          </ul>

          <p className="text-[20px] mt-15 text-gray-500">
            Sagittis augue congue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque aliquam fusce blandit
          </p>

          <div className="flex justify-end">
            <Link to="/our-project" className="flex gap-2 text-gray-600  text-5xl font-bold">More Projects <FaChevronRight className="mt-2"/></Link>
          </div>
        </div>
      </div>
      <div className="text-white bg-[#3F51B5] py-20 mt-15">
                <div className="w-[60%] mx-auto text-center">
                  <h1 className="text-[55px] font-medium">
                    Give it a try, it's free!
                  </h1>
                  <h6 className="text-2xl my-7">
                    It only takes a few clicks to get started
                  </h6>
                  <button className="text-[20px] font-medium bg-green-600 px-8 py-3 rounded">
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
      <PageFooter />
    </div>
  );
};

export default ProjectDetails;
