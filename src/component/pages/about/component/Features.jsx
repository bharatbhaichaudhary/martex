import React from "react";
import { motion } from "framer-motion";

function Features() {
  return (
    <div id="features">
      <div className="w-[87%] mx-auto py-20 border-b border-gray-300">
        <div className="w-[65%] m-auto text-center">
          <h3 className="text-6xl font-bold pb-10 text-[#37474F]">
            Build a customer-centric marketing strategy
          </h3>
          <span className="text-3xl text-[#616161]">
            Ligula risus auctor tempus magna feugiat lacinia.
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 2, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex pt-10"
        >
          <div className=" w-[25%] text-center p-3">
            <img
              className="w-[80px] mx-auto mb-4 "
              src="https://www.svgrepo.com/show/107876/market-analysis.svg"
              alt=""
            />
            <h4 className="text-2xl font-semibold mb-4">Market Research</h4>
            <span className="text-[20px] text-[#616161]">
              Luctus augue egestas undo ultrice and quisque lacus
            </span>
          </div>

          <div className="w-[25%] text-center p-3">
            <img
              className="w-[80px] mx-auto mb-4"
              src="https://www.svgrepo.com/show/499853/idea.svg"
              alt=""
            />
            <h4 className="text-2xl font-semibold mb-4">User Experience</h4>
            <span className="text-[20px] text-[#616161]">
              Luctus augue egestas undo ultrice and quisque lacus
            </span>
          </div>

          <div className=" w-[25%] text-center p-3 ">
            <img
              className="w-[80px] mx-auto mb-4"
              src="https://www.svgrepo.com/show/391997/marketing-office-performance.svg"
              alt=""
            />
            <h4 className="text-2xl font-semibold mb-4">Digital Marketing</h4>
            <span className="text-[20px] text-[#616161]">
              Luctus augue egestas undo ultrice and quisque lacus
            </span>
          </div>

          <div className="w-[25%] text-center p-3">
            <img
              className="w-[80px] mx-auto mb-4"
              src="https://www.svgrepo.com/show/289617/profits-seo-and-web.svg"
              alt=""
            />
            <h4 className="text-2xl font-semibold mb-4">SEO Services</h4>
            <span className="text-[20px] text-[#616161]">
              Luctus augue egestas undo ultrice and quisque lacus
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Features;
