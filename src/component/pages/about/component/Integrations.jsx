import React from "react";
import { FaCheck } from "react-icons/fa6";
import { motion } from "framer-motion";

function Integrations() {
  return (
    <div id="integrations" className="w-[87%] mx-auto">
      <div className="flex items-center">
        <motion.div
          initial={{ opacity: 0, x: 300 }}
          animate={{ opacity: 2, x: 0 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="w-1/2 mr-18"
        >
          <img
            src="https://martex-tailwindcss.ibthemespro.com/images/img-03.png"
            alt=""
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -300 }}
          animate={{ opacity: 2, x: 0 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="w-1/2"
        >
          <h4 className="text-3xl mb-5 font-bold text-[#37474F]">
            The smarter way to work
          </h4>
          <p className="text-[#55636b] text-[18px] font-medium">
            Sodales tempor sapien quaerat ipsum undo congue laoreet turpis neque
            auctor turpis vitae dolor luctus placerat magna and ligula cursus
            purus vitae purus an ipsum suscipit
          </p>
          <h4 className="text-3xl my-5 font-bold text-[#37474F]">
            Full access to all features
          </h4>

          <ul className="list-disc  text-[#90A4AE] font-light mt-2">
            <li className="text-[18px] font-medium mb-4">
              Cursus purus suscipit vitae cubilia magnis volute egestas vitae
              sapien turpis sodales magna undo aoreet primis
            </li>
            <li className="text-[18px] font-medium mb-4">
              Tempor sapien quaerat an ipsum laoreet purus and sapien dolor an
              ultrice ipsum aliquam undo congue dolor cursus purus congue and
              ipsum purus sapien a blandit
            </li>
          </ul>
          <button className=" border-2 px-5 py-2 text-[18px] font-medium mt-5 rounded-md">
            Whati's possible?
          </button>
        </motion.div>
      </div>

      <div className="my-20 flex items-center">
        <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 2, x: 0 }}
            transition={{ duration: 3, ease: "easeOut" }}iv className="w-1/2 mr-10">
          <span className="text-[18px] font-medium text-[#78909C]">
            ONE-STOP SOLUTION
          </span>
          <h1 className="text-6xl my-5 font-medium text-[#263238]">
            Smart solutions, real-time results
          </h1>
          <p className="text-[18px] font-medium text-[#78909C]">
            Sodales tempor sapien quaerat ipsum and congue undo laoreet turpis
            neque auctor turpis vitae dolor luctus placerat magna ligula and
            cursus vitae
          </p>
          <div className="flex items-center mt-5">
            <FaCheck className="text-green-700" />
            <span className="ml-3 text-[19px] font-medium text-[#78909C]">
              Magna dolor luctus at egestas sapien
            </span>
          </div>

          <div className="flex items-center mt-5">
            <FaCheck className="text-green-700 text-3xl" />
            <span className="ml-3 text-[19px] font-medium text-[#78909C]">
              Cursus purus suscipit vitae cubilia magnis volute egestas vitae
              sapien turpis ultrice auctor congue varius magnis
            </span>
          </div>

          <div className="flex items-center mt-5">
            <FaCheck className="text-green-700" />
            <span className="ml-3 text-[19px] font-medium text-[#78909C]">
              Volute turpis dolores and sagittis congue
            </span>
          </div>
        </motion.div>
        <motion.div
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 2, x: 0 }}
            transition={{ duration: 3, ease: "easeOut" }} className="flex flex-wrap w-1/2 justify-between bg-gray-100 p-1">
          <div className="w-[46%] p-6 bg-white rounded-2xl shadow-lg mb-15 mr-10">
            <img
              className="w-[60px]"
              src="https://www.svgrepo.com/show/349313/buffer.svg"
              alt=""
            />
            <h4 className="text-[22px] my-4 font-medium text-[#263238]">
              Content Marketing
            </h4>
            <p className="text-[18px] font-medium text-[#78909C]">
              Porta semper lacus and cursus feugiat at primis ultrice a ligula
              auctor
            </p>
          </div>
          <div className="w-[46%] p-6 bg-white rounded-2xl shadow-lg mb-15">
            <img
              className="w-[60px]"
              src="https://www.svgrepo.com/show/271592/pay-per-click.svg"
              alt=""
            />
            <h4 className="text-[22px] my-4 font-medium text-[#263238]">
              Content Marketing
            </h4>
            <p className="text-[18px] font-medium text-[#78909C]">
              Porta semper lacus and cursus feugiat at primis ultrice a ligula
              auctor
            </p>
          </div>

          <div className="w-[46%] p-6 bg-white rounded-2xl shadow-lg">
            <img
              className="w-[60px]"
              src="https://www.svgrepo.com/show/7382/video-marketing.svg"
              alt=""
            />
            <h4 className="text-[22px] my-4 font-medium text-[#263238]">
              Content Marketing
            </h4>
            <p className="text-[18px] font-medium text-[#78909C]">
              Porta semper lacus and cursus feugiat at primis ultrice a ligula
              auctor
            </p>
          </div>

          <div className="w-[46%] p-6 bg-white rounded-2xl shadow-lg">
            <img
              className="w-[60px]"
              src="https://www.svgrepo.com/show/420386/analytics-bussiness-finance.svg"
              alt=""
            />
            <h4 className="text-[22px] my-4 font-medium text-[#263238]">
              Content Marketing
            </h4>
            <p className="text-[18px] font-medium text-[#78909C]">
              Porta semper lacus and cursus feugiat at primis ultrice a ligula
              auctor
            </p>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-baseline my-10">
        <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 2, x: 0 }}
            transition={{ duration: 3, ease: "easeOut" }} className="w-[47%] mr-5">
          <img
            className="w-90%"
            src="https://martex-tailwindcss.ibthemespro.com/images/img-02.png"
            alt=""
          />
        </motion.div>
        <motion.div
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 2, x: 0 }}
            transition={{ duration: 3, ease: "easeOut" }} className="w-[50%] ml-13">
          <span className="text-[18px] font-medium text-[#78909C]">
            EASY INTEGRATION
          </span>
          <h1 className="text-6xl my-8 font-medium text-[#263238]">
            Plug your essential tools in few clicks
          </h1>
          <ul className="list-disc  text-[#90A4AE] font-light mt-2">
            <li className="text-[18px] font-medium mb-4">
              Cursus purus suscipit vitae cubilia magnis volute egestas vitae
              sapien turpis sodales magna undo aoreet primis
            </li>
            <li className="text-[18px] font-medium mb-4">
              Tempor sapien quaerat an ipsum laoreet purus and sapien dolor an
              ultrice ipsum aliquam undo congue dolor cursus purus congue and
              ipsum purus sapien a blandit
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

export default Integrations;
