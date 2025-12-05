import React from "react";
import { motion } from "framer-motion";

function Enhance() {
  return (
    <>
      <div className="w-[87%] mx-auto py-20 " id="enhance">
        <div>
          <div className=" flex items-center ">
            <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 2, x: 0 }}
              transition={{ duration: 3, ease: "easeOut" }}
              className="w-1/2"
            >
              <img
                src="https://martex-tailwindcss.ibthemespro.com/images/img-10.png"
                alt=""
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -300 }}
              animate={{ opacity: 3, x: 0 }}
              transition={{ duration: 3, ease: "easeOut" }}
              className="w-1/2 ml-8 pt-4"
            >
              <span className="text-2xl font-medium text-[#616161]">
                Enhance Engagement
              </span>
              <h2 className="text-6xl font-medium text-[#37474F] my-7">
                Engage your most valuable visitors
              </h2>
              <p className="text-[19px] mb-7 text-[#607D8B] font-medium">
                Sodales tempor sapien quaerat ipsum undo congue laoreet turpis
                neque auctor turpis vitae dolor luctus placerat magna and ligula
                cursus purus vitae purus an ipsum suscipit
              </p>
              <h5 className="text-3xl font-medium text-[#455A64] mb-7">
                Digits that define growth
              </h5>
              <ul className="list-disc  text-gray-600 font-light mt-2">
                <li className="text-[18px] font-medium mb-4">
                  Sapien quaerat tempor an ipsum laoreet purus and sapien dolor
                  an ultrice ipsum aliquam undo congue cursus dolor
                </li>
                <li className="text-[18px] font-medium mb-4">
                  Purus suscipit cursus vitae cubilia magnis volute egestas
                  vitae sapien turpis ultrice auctor congue magna placerat
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        <div className="items-center">
          <div className="flex items-center">
            <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 2, x: 0 }}
              transition={{ duration: 3, ease: "easeOut" }}
              className="w-[50%]"
            >
              <h4 className="text-3xl font-medium mb-5">
                Solution that grows with you
              </h4>
              <p className="text-[20px] mb-5 text-[#616161]">
                Sodales tempor sapien quaerat ipsum undo congue laoreet turpis
                neque auctor turpis vitae dolor luctus placerat magna and ligula
                cursus purus vitae purus an ipsum suscipit
              </p>
              <h4 className="text-3xl font-medium mb-5">
                Connect your data sources
              </h4>
              <p className="text-[20px] mb-5 text-[#616161]">
                Tempor sapien sodales quaerat ipsum undo congue laoreet turpis
                neque auctor turpis vitae dolor luctus placerat magna and ligula
                cursus purus an ipsum vitae suscipit purus
              </p>

              <ul className="list-disc  text-[#616161] font-light mt-2">
                <li className="text-[19px] font-medium mb-4">
                  Tempor sapien quaerat an ipsum laoreet purus and sapien dolor
                  an ultrice ipsum aliquam undo congue dolor cursus
                </li>
                <li className="text-[19px] font-medium mb-4">
                  Purus suscipit cursus vitae cubilia magnis volute egestas
                  vitae sapien turpis ultrice auctor congue magna placerat
                </li>
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -300 }}
              animate={{ opacity: 3, x: 0 }}
              transition={{ duration: 3, ease: "easeOut" }}
              className="w-[48%]"
            >
              <img
                className=" ml-8 "
                src="https://martex-tailwindcss.ibthemespro.com/images/img-06.png"
                alt=""
              />
            </motion.div>
          </div>
          
        </div>

        <div className="w-[80%] mx-auto my-20 ">
          <h1 className="text-center text-6xl mb-7 font-bold text-[#37474F]">
            Reach your audience through social media marketing
          </h1>
          <h5 className="text-center text-2xl font-semibold text-[#546E7A]">
            Ligula risus auctor tempus magna feugiat lacinia.
          </h5>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 200 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 4, ease: "easeOut" }}
          className="flex"
        >
          <div className="w-1/2 bg-[#ECEFF1] shadow-lg px-18 py-10 rounded-2xl mr-5">
            <h4 className="text-center text-3xl font-medium my-6 text-[#37474F] ">
              Marketing Integrations
            </h4>
            <p className="text-center text-[19px] font-medium mb-6 text-[#607D8B]">
              Aliquam a augue suscipit luctus diam neque purus ipsum neque and
              dolor primis libero
            </p>
            <img
              src="https://martex-tailwindcss.ibthemespro.com/images/f_06.png"
              alt=""
            />
          </div>
          <div className="w-1/2 px-20 rounded-2xl bg-[#ECEFF1] shadow-lg">
            <img
              className="mt-20"
              src="https://martex-tailwindcss.ibthemespro.com/images/f_04.png"
              alt=""
            />
            <h4 className="text-center text-3xl font-medium my-4 text-[#37474F]">
              Productivity Focused
            </h4>
            <p className="text-center text-[19px] font-medium  text-[#607D8B]">
              Aliquam a augue suscipit luctus diam neque purus ipsum neque and
              dolor primis libero
            </p>
          </div>
        </motion.div>

        <div className="flex mt-20 pb-20 border-b border-gray-200 ">
          <div className="w-1/3 flex">
            <h1 className="text-5xl font-bold mr-7 text-[#37474F]">89k</h1>
            <p className="text-[20px] font-medium text-[#55636b]">
              Porta justo integer and velna vitae auctor
            </p>
          </div>

          <div className="w-1/3 flex">
            <h1 className="text-5xl font-bold mr-7 text-[#37474F]">76%</h1>
            <p className="text-[20px] font-medium text-[#55636b]">
              Ligula magna suscipit vitae and rutrum
            </p>
          </div>

          <div className="w-1/3 flex">
            <h1 className="text-5xl font-bold mr-7 text-[#37474F]">4.93</h1>
            <p className="text-[20px] font-medium text-[#55636b]">
              Sagittis congue augue egestas an egestas
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Enhance;
