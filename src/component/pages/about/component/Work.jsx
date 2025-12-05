import React from "react";
import Appbb from "../../../Swi";
import { motion } from "framer-motion";

function Work() {
  return (
    <>
      <div id="work" className="bg-[#E8EAF6] pt-20 relative h-[900px]">
        <div className=" w-[87%] mx-auto ">
          <div className="mt-5">
            <div className=" px-8 text-center">
              <h2 className="text-6xl font-bold mb-7">
                Track the progress towards objectives with key results
              </h2>
              <h6 className="text-2xl font-medium">
                Ligula risus auctor tempus magna feugiat lacinia.
              </h6>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 300 }}
            animate={{ opacity: 2, y: 0 }}
            transition={{ duration: 3, ease: "easeOut" }} className="mt-20 absolute bottom-[-100px] w-[87%]">
            <img
              src="https://martex-tailwindcss.ibthemespro.com/images/dashboard-01.png"
              alt=""
            />
          </motion.div>
        </div>
      </div>
      <div className="w-[87%] mx-auto mt-26 py-20 border-b border-gray-200  overflow-hidden">
        <h6 className="text-center text-2xl font-medium text-[#424242] my-10">
          Martex is loved and trusted by thousands:
        </h6>
        <Appbb />
      </div>
    </>
  );
}

export default Work;
