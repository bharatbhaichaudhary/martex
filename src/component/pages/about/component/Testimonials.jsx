import React from "react";
import { FaCheck, FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { FaRegStar } from "react-icons/fa";

function Testimonials() {
  const testimonials = [
    {
      name: "Jonathan Barnes",
      role: "jQuery Programmer",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Mike Harris",
      role: "Graphic Designer",
      img: "https://randomuser.me/api/portraits/men/33.jpg",
    },
    {
      name: "Evelyn Martinez",
      role: "WordPress Consultant",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Sophia Lee",
      role: "UI/UX Designer",
      img: "https://randomuser.me/api/portraits/women/22.jpg",
    },
    {
      name: "David Chen",
      role: "Frontend Developer",
      img: "https://randomuser.me/api/portraits/men/40.jpg",
    },
    {
      name: "Maria Gomez",
      role: "SEO Specialist",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      name: "Liam Patel",
      role: "Backend Engineer",
      img: "https://randomuser.me/api/portraits/men/21.jpg",
    },
    {
      name: "Olivia Brown",
      role: "Content Writer",
      img: "https://randomuser.me/api/portraits/women/30.jpg",
    },
  ];
  return (
    <>
      <div id="testimonials" className="bg-[#ECEFF1] pt-20">
        <div className="w-[87%] mx-auto">
          <div className="w-[70%] mx-auto text-center">
            <h1 className="text-6xl font-bold mb-5 leading-snug text-[#37474F]">
              Here’s what our amazing clients are saying
            </h1>
            <span className="text-[25px] font-medium text-[#78909C]">
              Ligula risus auctor tempus magna feugiat lacinia.
            </span>
          </div>

          <div className="overflow-hidden overflow-x-auto w-ful py-10">
            <div className="flex animate-scroll gap-6">
              {/* repeat twice for infinite loop */}
              {[...testimonials, ...testimonials].map((t, i) => (
                <div
                  key={i}
                  className="shrink-0 w-72 bg-white shadow-md rounded-2xl p-6"
                >
                  <p className="text-gray-600 leading-relaxed">
                    “Lorem ipsum dolor sit amet, consectetur adipiscing elit...”
                  </p>
                  <div className="flex items-center gap-4 mt-6">
                    <img
                      src={t.img}
                      alt={t.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900">{t.name}</h4>
                      <p className="text-sm text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-[70%] mx-auto items-center py-10">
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

          <div className="bg-[#E8EAF6] rounded-2xl py-15">
            <div className="w-[70%] mx-auto text-center">
              <h1 className="text-center text-[#263238] text-6xl font-bold mb-7 leading-tight">
                Automate your workflow with our integrations
              </h1>
              <span className="text-2xl">
                Ligula risus auctor tempus magna feugiat lacinia.
              </span>
            </div>

            <div className="flex justify-around my-15 px-15">
              <div className="text-center w-1/6">
                <div className="bg-white flex shadow-lg w-42 h-42 justify-center items-center rounded-2xl mb-5">
                  <img className="w-[70px]" src="/public/tool-1.png" alt="" />
                </div>
                <span className="text-[20px] font-medium text-gray-800">
                  Zapier
                </span>
              </div>

              <div className="text-center w-1/6">
                <div className="bg-white flex shadow-lg w-42 h-42 justify-center items-center rounded-2xl mb-5">
                  <img className="w-[70px]" src="/public/tool-2.png" alt="" />
                </div>
                <span className="text-[20px] font-medium text-gray-800">
                  Google Analytics
                </span>
              </div>

              <div className="text-center w-1/6">
                <div className="bg-white flex shadow-lg w-42 h-42 justify-center items-center rounded-2xl mb-5">
                  <img className="w-[70px]" src="/public/tool-3.png" alt="" />
                </div>
                <span className="text-[20px] font-medium text-gray-800">
                  Amplitude
                </span>
              </div>

              <div className="text-center w-1/6">
                <div className="bg-white flex shadow-lg w-42 h-42 justify-center items-center rounded-2xl mb-5">
                  <img className="w-[70px]" src="/public/tool-4.png" alt="" />
                </div>
                <span className="text-[20px] font-medium text-gray-800">
                  Hubspot
                </span>
              </div>

              <div className="text-center w-1/6">
                <div className="bg-white flex shadow-lg w-42 h-42 justify-center items-center rounded-2xl mb-5">
                  <img className="w-[70px]" src="/public/tool-5.png" alt="" />
                </div>
                <span className="text-[20px] font-medium text-gray-800">
                  MailChimp
                </span>
              </div>
            </div>
            <div className="text-center">
              <button className="border-2 rounded border-[#455A64] px-8 py-3 text-[18px] text-[#455A64] font-bold">
                View all integrations
              </button>
            </div>
          </div>

          <div>
            <div className="text-center py-15">
              <h1 className="text-6xl text-gray-700 font-bold mb-7">
                Questions & Answers
              </h1>
              <h6 className="text-2xl text-gray-500 font-medium">
                Ligula risus auctor tempus magna feugiat lacinia.
              </h6>
            </div>
            <div className="flex gap-12">
              <div className="w-1/2">
                <div>
                  <h3 className="text-[28px] text-gray-700 font-medium">
                    1. Getting started with Martex
                  </h3>
                  <p className="text-[19px] font-medium text-gray-600 mt-4 mb-10">
                    Etiam amet mauris suscipit in odio integer congue metus and
                    vitae arcu mollis blandit ultrice ligula egestas magna
                    suscipit lectus magna suscipit luctus blandit and laoreet
                  </p>
                </div>

                <div>
                  <h3 className="text-[28px] text-gray-700 font-medium">
                    2. What's inside the package?
                  </h3>
                  <p className="text-[19px] font-medium text-gray-600 mt-4 mb-10">
                    An enim nullam tempor sapien gravida donec ipsum and enim
                    porta justo integer at velna vitae auctor integer congue
                    undo magna laoreet augue pretium purus pretium ligula
                  </p>
                </div>

                <div>
                  <h3 className="text-[28px] text-gray-700 font-medium">
                    3. How do I choose a plan?
                  </h3>
                  <ul className="list-disc ml-5 font-medium text-gray-600 mt-5">
                    <li className="text-[19px] font-medium mb-5">
                      Sapien quaerat tempor an ipsum laoreet purus and sapien
                      dolor an ultrice ipsum aliquam undo congue cursus dolor
                    </li>
                    <li className="text-[19px] font-medium mb-4">
                      Purus suscipit cursus vitae cubilia magnis volute egestas
                      vitae sapien turpis ultrice auctor congue magna placerat
                    </li>
                  </ul>
                </div>
              </div>

              <div className="w-1/2">
                <div>
                  <h3 className="text-[28px] text-gray-700 font-medium">
                    4. How does Martex handle my privacy?
                  </h3>
                  <p className="text-[19px] font-medium text-gray-600 py-6">
                    Quaerat sodales sapien euismod blandit purus a purus ipsum
                    primis in cubilia laoreet augue luctus dolor luctus
                  </p>
                  <p className="text-[19px] font-medium text-gray-600 pb-10">
                    An enim nullam tempor sapien gravida donec congue metus.
                    Vitae arcu mollis blandit integer nemo volute velna
                  </p>
                </div>

                <div>
                  <h3 className="text-[28px] text-gray-700 font-medium">
                    5. I have an issue with my account
                  </h3>
                  <p className="text-[19px] font-medium text-gray-600 mt-4 mb-8">
                    Cubilia laoreet augue egestas and luctus donec curabite diam
                    vitae dapibus libero and quisque gravida donec neque blandit
                    justo aliquam molestie nunc sapien justo
                  </p>
                </div>

                <div>
                  <h3 className="text-[28px] text-gray-700 font-medium">
                    6. Can I cancel at anytime?
                  </h3>
                  <p className="text-[19px] font-medium text-gray-600 mt-4">
                    An enim nullam tempor sapien gravida donec ipsum and enim
                    porta justo integer at velna vitae auctor integer congue
                    undo magna laoreet augue pretium purus pretium ligula
                  </p>
                </div>
              </div>
            </div>
            <div className="text-center py-15">
              <div class="bg-[#CFD8DC] rounded-full px-10 py-4 text-center inline-block">
                <span class="text-gray-700 text-[22px] font-medium">
                  Have any questions?{" "}
                </span>
                <a
                  href="#"
                  class="text-[20px] font-bold text-green-600 underline transition-colors duration-[1000ms] hover:text-gray-900"
                >
                  Get in Touch
                </a>
              </div>
            </div>

            <div className="text-white bg-[#6d54a5] rounded-2xl py-20">
              <div className="w-[60%] mx-auto text-center">
                <h1 className="text-6xl font-medium">Starting with Martex is easy, fast and free</h1>
                <h6 className="text-2xl my-7">It only takes a few clicks to get started</h6>
                <button className="text-[20px] font-medium bg-green-600 px-8 py-3 rounded">Gat Started - it's free</button>
                <div className="w-[60%] mx-auto flex items-center mt-5 ">
                  <FaCheck className="" />
                  <span className="ml-3 text-[19px] font-medium">
                    Free for 14 days, no credit card required.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Testimonials;
