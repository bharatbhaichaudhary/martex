import React from "react";
import Navbar from "../Navbar";
import PageFooter from "../PageFooter";
import { useStore } from "./../../Stores/color.store";

import "swiper/css";
import Appbb from "../Swi";
import { FaRegStar, FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import SubscribePopup from "../SubscribePopup";

function AboutUs() {
  const { darkMode, color } = useStore();
  return (
    <>
    <SubscribePopup/>
      <div className="overflow-hidden">
        <Navbar />
        <div className="w-[87%] mx-auto  pt-24">
          <div className=" mt-24">
            <h1 className=" w-200 text-6xl font-bold text-gray-800 ">
              We provide solutions for your creative ideas
            </h1>
            <p className="w-230 text-[20px] font-medium text-gray-500 mt-10 leading-relaxed ">
              An enim nullam tempor sapien gravida donec pretium ipsum porta
              justo integer and purus velna vitae auctor integer undo congue
              diam purus pretium and ligula tempor primis libero at tempus,
              blandit and cursus varius magnis at sapien egestas purus vitae
              purus an ipsum
            </p>
          </div>
        </div>
        <div className="flex gap-7 my-20">
          <div>
            <img
              className="ml-20 w-109 rounded-2xl"
              src="https://martex-tailwindcss.ibthemespro.com/images/a2-1.jpg"
              alt=""
            />
            <img
              className="w-214 mt-9"
              src="https://martex-tailwindcss.ibthemespro.com/images/a2-2.jpg"
              alt=""
            />
          </div>
          <div>
            <img
              className="rounded-2xl"
              src="https://martex-tailwindcss.ibthemespro.com/images/a2-3.jpg"
              alt=""
            />
            <div className="flex mt-10 gap-8">
              <div className="w-88 p-8  bg-gray-700 text-white rounded-2xl">
                <p className="text-[19px] mt-8">
                  Nullam tempor pretium a gravida donec congue ipsum porta justo
                  integer dolor odio auctor a neque suscipit an ipsum integer
                  congue purus at pretium turpis egestas and volute laoreet
                  quaerat
                </p>
                <h5 className="font-medium text-[18px] mt-7">
                  Charlie Cheever
                </h5>
                <h5 className="text-[18px]">CEO & CO-FOUNDER</h5>
              </div>
              <img
                className="w-93 h-66 rounded-2xl"
                src="https://martex-tailwindcss.ibthemespro.com/images/a2-4.jpg"
                alt=""
              />
            </div>
          </div>
        </div>

        <div className="w-[87%] mx-auto">
          <div className=" flex gap-5">
            <div className="w-1/2">
              <h3 className="text-3xl font-medium text-gray-600">
                Mission and impact
              </h3>
              <p className="text-gray-500 text-[19px] font-medium my-4 leading-[32px]">
                Sodales tempor sapien quaerat ipsum undo congue laoreet turpis
                neque auctor turpis vitae dolor luctus placerat magna and ligula
                cursus purus vitae purus an ipsum suscipit
              </p>
              <ul className="list-disc  text-gray-500 font-light mt-2 pl-5">
                <li className="text-[19px] font-medium mb-4 leading-[32px]">
                  Sapien quaerat tempor an ipsum laoreet purus and sapien dolor
                  an ultrice ipsum aliquam undo congue cursus dolor
                </li>
                <li className="text-[18px] font-medium mb-4 leading-[32px]">
                  Purus suscipit cursus vitae cubilia magnis volute egestas
                  vitae sapien turpis ultrice auctor congue magna placerat
                </li>
              </ul>
            </div>
            <div className="w-1/2">
              <h3 className="text-3xl font-medium text-gray-600">
                We deliver results
              </h3>
              <p className="text-gray-500 text-[19px] font-medium my-4 leading-[32px]">
                Nemo ipsam egestas volute turpis egestas ipsum and purus sapien
                ultrice an aliquam quaerat ipsum augue turpis sapien cursus
                congue magna purus quaerat at ligula purus egestas magna cursus
                undo varius purus magnis sapien quaerat
              </p>
              <p className="text-gray-500 text-[19px] font-medium leading-[32px] ">
                Egestas volute nemo ipsam turpis egestas ipsum and purus sapien
                ultrice an aliquam quaerat ipsum augue turpis sapien cursus
                congue magna purus quaerat at ligula purus egestas magna cursus
                undo varius purus quaerat sapien magnis
              </p>
            </div>
          </div>

          <div className="flex justify-between my-20">
            <div className="w-82">
              <h1 className=" w-63 text-5xl font-bold text-gray-700 pb-7 border-b font-sans">
                26.62k
              </h1>
              <h4 className="text-2xl font-medium text-gray-700 my-2">
                Happy Customers
              </h4>
              <p className="text-[18px] font-medium text-gray-400">
                Porta justo integer and velna vitae auctor and magna quaerat
                ligula
              </p>
            </div>

            <div className="w-82">
              <h1 className=" w-63 text-5xl font-bold text-gray-700 pb-7 border-b font-sans">
                13.54k
              </h1>
              <h4 className="text-2xl font-medium text-gray-700 my-2">
                Positive Ratings
              </h4>
              <p className="text-[18px] font-medium text-gray-400">
                Porta justo integer and velna vitae auctor and magna quaerat
                ligula
              </p>
            </div>

            <div className="w-82">
              <h1 className=" w-63 text-5xl font-bold text-gray-700 pb-7 border-b font-sans">
                4.87/5{" "}
              </h1>
              <h4 className="text-2xl font-medium text-gray-700 my-2">
                Rating
              </h4>
              <p className="text-[18px] font-medium text-gray-400">
                Porta justo integer and velna vitae auctor and magna quaerat
                ligula
              </p>
            </div>
          </div>
        </div>

        <div className="flex p-21 justify-between bg-purple-50">
          <div className="w-1/2">
            <h3 className="text-[18px] font-medium text-gray-400 uppercase my-10">
              Co-founder at Martex
            </h3>
            <h1 className="text-6xl font-medium text-gray-600 mb-7">
              Henry Adams
            </h1>
            <p className="text-[20px] font-normal text-gray-400 leading-[32px]">
              "Sodales tempor sapien diam purus ipsum quaerat and volute fusce a
              congue laoreet turpis neque diam auctor turpis vitae dolor magna
              luctus placerat neque ipsum fusce cursus ligula cursus purus vitae
              purus and ipsum suscipit. Nemo ipsam cubilia donec turpis undo
              egestas ipsum a purus sapien ultrice aliquam lacus and quaerat an
              ipsum augue turpis sapien cursus congue augue"
            </p>
          </div>
          <div className="">
            <img
              className="rounded-2xl w-125"
              src="https://martex-tailwindcss.ibthemespro.com/images/img-17.jpg"
              alt=""
            />
          </div>
        </div>

        <div className="w-[70%] mx-auto text-center my-24 ">
          <h1 className="text-6xl font-bold mb-8 text-gray-600">
            We make your business gain more revenue at a glance
          </h1>
          <span className="text-2xl font-medium text-gray-400">
            Ligula risus auctor tempus magna feugiat lacinia.
          </span>
        </div>

        <div className="w-[87%] mx-auto">
          <div className="flex flex-wrap gap-15">
            <div className="w-[46%] flex gap-5">
              <div className="">
                <img
                  className="w-25"
                  src="https://www.svgrepo.com/show/483013/market-research.svg"
                  alt=""
                />
              </div>
              <div>
                <span className="text-2xl font-medium text-gray-600">
                  Market Research
                </span>
                <p className="text-[19px] text-gray-500 mt-5">
                  Porta semper lacus cursus feugiat primis ultrice ligula risus
                  ociis auctor and tempus feugiat impedit felis cursus auctor
                  augue mauris blandit ipsum
                </p>
              </div>
            </div>

            <div className="w-[46%] flex gap-5">
              <div className="">
                <img
                  className="w-25"
                  src="https://www.svgrepo.com/show/472702/lightbulb-on.svg"
                  alt=""
                />
              </div>
              <div>
                <span className="text-2xl font-medium text-gray-600">
                  User Experience
                </span>
                <p className="text-[19px] text-gray-500 mt-5">
                  Porta semper lacus cursus feugiat primis ultrice ligula risus
                  ociis auctor and tempus feugiat impedit felis cursus auctor
                  augue mauris blandit ipsum
                </p>
              </div>
            </div>

            <div className="w-[46%] flex gap-5">
              <div className="">
                <img
                  className="w-25"
                  src="https://www.svgrepo.com/show/523271/chart.svg"
                  alt=""
                />
              </div>
              <div>
                <span className="text-2xl font-medium text-gray-600">
                  Digital Marketing
                </span>
                <p className="text-[19px] text-gray-500 mt-5">
                  Porta semper lacus cursus feugiat primis ultrice ligula risus
                  ociis auctor and tempus feugiat impedit felis cursus auctor
                  augue mauris blandit ipsum
                </p>
              </div>
            </div>

            <div className="w-[46%] flex gap-5">
              <div className="">
                <img
                  className="w-25"
                  src="https://www.svgrepo.com/show/10903/web-development.svg"
                  alt=""
                />
              </div>
              <div>
                <span className="text-2xl font-medium text-gray-600">
                  Web Development
                </span>
                <p className="text-[19px] text-gray-500 mt-5">
                  Porta semper lacus cursus feugiat primis ultrice ligula risus
                  ociis auctor and tempus feugiat impedit felis cursus auctor
                  augue mauris blandit ipsum
                </p>
              </div>
            </div>

            <div className="w-[46%] flex gap-5">
              <div className="">
                <img
                  className="w-25"
                  src="https://www.svgrepo.com/show/530575/trophy.svg"
                  alt=""
                />
              </div>
              <div>
                <span className="text-2xl font-medium text-gray-600">
                  Brand Design Identity
                </span>
                <p className="text-[19px] text-gray-500 mt-5">
                  Porta semper lacus cursus feugiat primis ultrice ligula risus
                  ociis auctor and tempus feugiat impedit felis cursus auctor
                  augue mauris blandit ipsum
                </p>
              </div>
            </div>

            <div className="w-[46%] flex gap-5">
              <div className="">
                <img
                  className="w-25"
                  src="https://www.svgrepo.com/show/261559/services.svg"
                  alt=""
                />
              </div>
              <div>
                <span className="text-2xl font-medium text-gray-600">
                  SEO & SMM Services
                </span>
                <p className="text-[19px] text-gray-500 mt-5">
                  Porta semper lacus cursus feugiat primis ultrice ligula risus
                  ociis auctor and tempus feugiat impedit felis cursus auctor
                  augue mauris blandit ipsum
                </p>
              </div>
            </div>
          </div>

          <div className="py-10 overflow-hidden">
            <h6 className="text-center text-2xl font-medium text-[#424242] my-10">
              Martex is loved and trusted by thousands:
            </h6>
            <Appbb />
          </div>

          <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>

          <div className="w-200 mx-auto text-center my-15">
            <h1 className="text-6xl text-gray-700 font-bold mb-13">
              All we do is dream and craft amazing products
            </h1>
            <h6 className="text-[25px] text-gray-500 font-medium">
              Ligula risus auctor tempus magna feugiat lacinia.
            </h6>
          </div>

          <div className="flex flex-wrap gap-7 ">
            <div className=" w-63">
              <img
                className="rounded-2xl w-full h-76"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dXNlciUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D"
                alt=""
              />
              <h3 className="text-2xl font-medium mt-6 text-gray-700">
                Jonathan Barnes
              </h3>
              <span className="text-[20px] mt-3 text-gray-400">
                Founder and CEO
              </span>
            </div>

            <div className=" w-63">
              <img
                className="rounded-2xl w-full h-76"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dXNlciUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D"
                alt=""
              />
              <h3 className="text-2xl font-medium mt-6 text-gray-700">
                Jaime Fletcher
              </h3>
              <span className="text-[20px] mt-3 text-gray-400">
                Software Engineer
              </span>
            </div>

            <div className=" w-63">
              <img
                className="rounded-2xl w-full h-76"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dXNlciUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D"
                alt=""
              />
              <h3 className="text-2xl font-medium mt-6 text-gray-700">
                Les Bakker
              </h3>
              <span className="text-[20px] mt-3 text-gray-400">
                Software Engineer
              </span>
            </div>

            <div className=" w-63">
              <img
                className="rounded-2xl w-full h-76"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dXNlciUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D"
                alt=""
              />
              <h3 className="text-2xl font-medium mt-6 text-gray-700">
                Alyssa Garrison
              </h3>
              <span className="text-[20px] mt-3 text-gray-400">
                Web Development
              </span>
            </div>

            <div className=" w-63 mt-10">
              <img
                className="rounded-2xl w-full h-76"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dXNlciUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D"
                alt=""
              />
              <h3 className="text-2xl font-medium mt-6 text-gray-700">
                Charlotte Johnson
              </h3>
              <span className="text-[20px] mt-3 text-gray-400">
                Content Manager
              </span>
            </div>

            <div className=" w-63 mt-10">
              <img
                className="rounded-2xl w-full h-76"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dXNlciUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D"
                alt=""
              />
              <h3 className="text-2xl font-medium mt-6 text-gray-700">
                Olivia Steiner
              </h3>
              <span className="text-[20px] mt-3 text-gray-400">
                Head of Marketing
              </span>
            </div>

            <div className=" w-63 mt-10">
              <img
                className="rounded-2xl w-full h-76"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dXNlciUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D"
                alt=""
              />
              <h3 className="text-2xl font-medium mt-6 text-gray-700">
                Charles Fairless
              </h3>
              <span className="text-[20px] mt-3 text-gray-400">
                Operations Manager
              </span>
            </div>

            <div className=" w-63 mt-10">
              <img
                className="rounded-2xl w-full h-76"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dXNlciUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D"
                alt=""
              />
              <h3 className="text-2xl font-medium mt-6 text-gray-700">
                Grow with Us!
              </h3>
              <span className="text-[20px] mt-3 text-gray-400">
                hireme@domain.com
              </span>
            </div>
          </div>
          <div className="mt-10 text-center">
            <button  className={`border-2 px-7 py-2 text-[22px] rounded font-medium font-sans `}>
              Join our team
            </button>
          </div>
          <div className="flex gap-10 items-center my-10 bg-purple-50 p-18 font-medium rounded-2xl">
            <div className="w-120">
              <span className="text-[18px] text-gray-400 uppercase">
                Why Choose Us
              </span>
              <h1 className="text-[50px] font-bold text-gray-700">
                With knowledge, skills & hard work
              </h1>
              <p className="text-[20px] mb-3 text-gray-500">
                Sodales tempor sapien quaerat congue eget ipsum laoreet turpis
                neque auctor vitae eros dolor luctus placerat magna ligula
                cursus and purus pretium
              </p>
              <h5 className="text-[26px] text-gray-700">
                Your road to success!
              </h5>
              <p className="text-[20px] text-gray-500">
                Sapien tempor sodales quaerat ipsum undo congue laoreet turpis
                neque auctor turpis vitae dolor luctus placerat magna and ligula
                cursus purus vitae
              </p>
            </div>
            <img
              className="w-115"
              src="https://martex-tailwindcss.ibthemespro.com/images/img-08.png"
              alt=""
            />
          </div>

          <div className="flex items-center gap-14 pt-10">
            <img
              className="w-123"
              src="https://martex-tailwindcss.ibthemespro.com/images/img-07.png"
              alt=""
            />
            <div className="">
              <span className="text-[20px] uppercase text-gray-400 font-medium">
                Strategies That Work
              </span>
              <h1 className="text-[55px] text-gray-700 font-medium mt-8">
                Right strategies & implementations
              </h1>
              <p className="text-[20px] text-gray-500 my-5">
                Sodales tempor sapien quaerat ipsum undo congue laoreet turpis
                neque auctor turpis vitae dolor luctus placerat magna and ligula
                cursus purus vitae purus an ipsum suscipit
              </p>
              <p className="text-[20px] text-gray-500">
                Nemo ipsam egestas volute turpis egestas ipsum and purus sapien
                ultrice an aliquam quaerat ipsum augue turpis sapien cursus
                congue magna purus quaerat at ligula purus egestas magna cursus
                undo varius purus magnis sapien quaerat
              </p>
            </div>
          </div>

          <div className="w-200 mx-auto text-center my-15">
            <h1 className="text-6xl text-gray-700 font-bold mb-8">
              Here’s what our amazing clients are saying
            </h1>
            <h6 className="text-[25px] text-gray-500 font-medium">
              Ligula risus auctor tempus magna feugiat lacinia.
            </h6>
          </div>

          <div className="w-400 flex flex-wrap items-center gap-10 ">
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
                  <span className="text-[20px] text-gray-400">
                    @scott_boxer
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
                An augue cubilia laoreet magna suscipit egestas and ipsum a
                lectus purus ipsum primis and augue ultrice ligula and egestas a
                suscipit lectus gestas undo auctor tempus feugiat impedit
                quaerat
              </p>
              <div className="flex gap-5 items-center mt-5">
                <img
                  className="w-18 rounded-full"
                  src="https://martex-tailwindcss.ibthemespro.com/images/review-author-5.jpg"
                  alt=""
                />
                <div>
                  <h4 className="text-2xl font-medium">Jennifer Harper</h4>
                  <span className="text-[20px] text-gray-400">
                    App Developer
                  </span>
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
        </div>

        <div className="bg-[#eceaef] my-15 py-20">
          <div className="w-[87%] mx-auto flex items-center my-10 gap-10">
            <div className="w-141">
              <h4 className="text-[18px] uppercase font-medium text-gray-400 mb-15">
                One-Stop Solution
              </h4>
              <h1 className="text-[55px] font-medium text-gray-600 mb-10">
                Data-driven digital marketing
              </h1>
              <ul className="list-disc  text-gray-500 font-light mt-2 pl-5">
                <li className="text-[19px] font-medium mb-4 leading-[32px]">
                  empor sapien quaerat undo ipsum laoreet purus and sapien dolor
                  ociis ultrice ipsum aliquam undo congue dolor cursus congue
                  varius magnis
                </li>
                <li className="text-[19px] font-medium mb-4 leading-[32px]">
                  Cursus purus suscipit vitae cubilia magnis diam volute egestas
                  sapien ultrice auctor
                </li>
              </ul>
            </div>
            <div className="w-183">
              <img
                src="https://martex-tailwindcss.ibthemespro.com/images/img-14.png"
                alt=""
              />
            </div>
          </div>
        </div>

        <div className="w-[87%] mx-auto ">
          <div className="text-center mt-24">
            <h1 className="text-[60px] text-gray-700 font-sans font-medium my-5">
              Articles & Resources
            </h1>
            <span className="text-[23px] text-gray-400 font-medium ">
              Ligula risus auctor tempus magna feugiat lacinia.
            </span>
          </div>
          <div className="flex gap-7 mt-20 ">
            <div className="w-1/3">
              <img
                className="rounded-2xl"
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-8-img.jpg"
                alt=""
              />
              <p className="text-[#FF1744] uppercase font-medium my-6">
                Product News
              </p>

              <h2 className="text-2xl font-bold text-gray-700 mt-3 mb-6 hover:underline ">
                Aliqum mullam porta blandit: tempor sapien and gravida
              </h2>
              <p className="text-[18px] text-gray-500 font-medium  mb-6">
                Egestas luctus vitae augue and ipsum ultrice quisque in cursus
                lacus feugiat congue diam ultrice laoreet sagittis
              </p>
              <div>
                <span className="pr-4 text-[20px] font-bold text-gray-700">
                  By Helen J.
                </span>
                <span className="pl-4 text-[18px] border-l">Apr 28, 2023</span>
              </div>
            </div>

            <div className="w-1/3">
              <img
                className="rounded-2xl"
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-2-img.jpg"
                alt=""
              />
              <p className="text-green-500 uppercase font-medium my-6">
                Community
              </p>

              <h2 className="text-2xl font-bold text-gray-700 mt-3 mb-6 hover:underline ">
                Porttitor cursus fusce egestas CEO cursus at magna sapien
                suscipit and egestas ipsum
              </h2>
              <p className="text-[18px] text-gray-500 font-medium  mb-6">
                Aliqum mullam ipsum vitae and blandit vitae tempor sapien and
                donec lipsum
              </p>
              <div>
                <span className="pr-4 text-[20px] font-bold text-gray-700">
                  By Martex Team
                </span>
                <span className="pl-4 text-[18px] border-l">Apr 14, 2023</span>
              </div>
            </div>

            <div className="w-1/3">
              <img
                className="rounded-2xl"
                src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-5-img.jpg"
                alt=""
              />
              <p className="text-[#5C6BC0] uppercase font-medium my-6">
                Freelancer Tips
              </p>

              <h2 className="text-2xl font-bold text-gray-700 mt-3 mb-6 hover:underline ">
                Cubilia laoreet augue egestas and Martex magna impedit
              </h2>
              <p className="text-[18px] text-gray-500 font-medium  mb-6">
                Luctus vitae egestas augue and ipsum ultrice quisque in cursus
                lacus feugiat egets congue ultrice sagittis laoreet
              </p>
              <div>
                <span className="pr-4 text-[20px] font-bold text-gray-700">
                  By Miranda Green
                </span>
                <span className="pl-4 text-[18px] border-l">Mar 27, 2023</span>
              </div>
            </div>
          </div>
          <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>

          <div>
            <div className="flex items-center mt-10 py-8 justify-between">
              <h3 className="text-[39px] font-medium w-130">
                Stay up to date with our news, ideas and updates
              </h3>
              <div>
                <input
                  type="email"
                  placeholder="Your email address"
                  className="text-[18px] border py-3 px-5 rounded mr-5 w-72 focus:outline-none"
                />
                <button style={{backgroundColor: color}} className="text-[18px] border py-3 px-5 rounded font-medium text-white hover:text-gray-100">
                  subscribe Now
                </button>
              </div>
            </div>

            <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
          </div>
        </div>

        <PageFooter />
      </div>
    </>
  );
}

export default AboutUs;
