import React from "react";
import Navbar from "../Navbar";
import PageFooter from "../PageFooter";
import { motion } from "framer-motion";
import SubscribePopup from "../SubscribePopup";
import { useStore } from "../../Stores/color.store";

function Careers() {
  const { darkMode, color } = useStore();
  return (
    <div>
      <Navbar />
      <SubscribePopup/>
      <div className="relative bg-[#3F51B5] overflow-hidden">
        {/* SVG Wave at bottom */}
        <svg
          className="absolute bottom-0 left-0 w-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="#6b46c1"
            fillOpacity="1"
            d="M0,224L48,224C96,224,192,224,288,192C384,160,480,96,576,90.7C672,85,768,139,864,154.7C960,171,1056,149,1152,154.7C1248,160,1344,192,1392,208L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>

        <div className="w-[87%] mx-auto mt-10">
          {/* Content */}
          <div className="relative  max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6 py-16">
            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 2, x: 0 }}
              transition={{ duration: 3, ease: "easeOut" }}
              className="text-white"
            >
              <span className="text-[16px] bg-white/20 px-7 py-2 rounded-2xl font-bold  uppercase">
                Careers
              </span>
              <h1 className="text-6xl font-bold mt-4 leading-tight">
                We are looking for creative and fun individuals
              </h1>
              <p className="mt-4 text-white text-[23px]">
                Sodales tempor sapien quaerat ipsum congue undo laoreet turpis
                neque auctor turpis vitae dolor luctus placerat magna ipsum
                ligula purus cursus
              </p>
            </motion.div>

            {/* Right image */}
            <motion.div
          initial={{ opacity: 0, x: -300 }}
          animate={{ opacity: 2, x: 0 }}
          transition={{ duration: 3, ease: "easeOut" }} className="">
              <img
                src="https://martex-tailwindcss.ibthemespro.com/images/img-18.png"
                alt="Person with laptop"
                className="rounded-2xl shadow-xl "
              />
            </motion.div>
          </div>
        </div>
      </div>

      <div className="w-[87%] mx-auto mt-15">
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
                Tempor sapien quaerat an ipsum laoreet purus and sapien dolor an
                ultrice ipsum aliquam undo congue dolor cursus
              </li>
              <li className="text-[18px] font-medium mb-4 leading-[32px]">
                Cursus purus suscipit vitae cubilia magnis volute egestas vitae
                sapien turpis ultrice auctor congue magna placerat
              </li>
            </ul>
          </div>
          <div className="w-1/2">
            <h3 className="text-3xl font-medium text-gray-600">
              We deliver results
            </h3>
            <p className="text-gray-500 text-[19px] font-medium my-4 leading-[32px]">
              Nemo ipsam egestas volute turpis egestas ipsum and purus sapien
              ultrice an aliquam quaerat ipsum augue turpis sapien cursus congue
              magna purus quaerat at ligula purus egestas magna cursus undo
              varius purus magnis sapien quaerat
            </p>
            <p className="text-gray-500 text-[19px] font-medium leading-[32px] ">
              Egestas volute nemo ipsam turpis egestas ipsum and purus sapien
              ultrice an aliquam quaerat ipsum augue turpis sapien cursus congue
              magna purus quaerat at ligula purus egestas magna cursus undo
              varius purus quaerat sapien magnis
            </p>
          </div>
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
              <h5 className="font-medium text-[18px] mt-7">Charlie Cheever</h5>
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

      <div className="w-[70%] mx-auto text-center my-24 ">
        <h1 className="text-6xl font-bold mb-8 text-gray-600">
          Benefits and Perks
        </h1>
        <span className="text-2xl font-medium text-gray-400">
          Ligula risus auctor tempus magna feugiat lacinia.
        </span>
      </div>

      <div className="w-[87%] mx-auto mb-24 pb-10">
        <motion.div
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 2, y: 0 }}
                  transition={{ duration: 3, ease: "easeOut" }} className="flex flex-wrap gap-15">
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
                Healthcare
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
                Flexible Schedules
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
                401k Matching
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
                Hardware & Software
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
                In-office Lunch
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
                Competitive Salary
              </span>
              <p className="text-[19px] text-gray-500 mt-5">
                Porta semper lacus cursus feugiat primis ultrice ligula risus
                ociis auctor and tempus feugiat impedit felis cursus auctor
                augue mauris blandit ipsum
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="flex p-21 justify-between bg-purple-50">
        <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 2, x: 0 }}
              transition={{ duration: 3, ease: "easeOut" }} className="w-1/2">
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
        </motion.div>
        <motion.div
              initial={{ opacity: 0, x: -300 }}
              animate={{ opacity: 2, x: 0 }}
              transition={{ duration: 3, ease: "easeOut" }} className="">
          <img
            className="rounded-2xl w-125"
            src="https://martex-tailwindcss.ibthemespro.com/images/img-17.jpg"
            alt=""
          />
        </motion.div>
      </div>

      <div className="w-[87%] mx-auto mb-24 pb-10">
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
        <div className="h-120 text-white flex relative mt-20 items-center border rounded-2xl px-20 bg-[#7C4DFF]">
          <div className="w-130">
            <h1 className="text-[53px] font-bold leading-tight">
              We are looking for talented individuals
            </h1>
            <p className="text-[21px] font-medium my-8">
              We're constantly looking for talented people to join our team.
              Don't hesitate to get in touch with us
            </p>
            <button style={{background:color}}  className=" text-[20px] font-medium rounded py-3 px-8">
              yourdomain@mail.com
            </button>
          </div>
          <img
            className="w-120 absolute -right-10"
            src="https://martex-tailwindcss.ibthemespro.com/images/img-16.png"
            alt=""
          />
        </div>
      </div>

      <PageFooter />
    </div>
  );
}

export default Careers;
