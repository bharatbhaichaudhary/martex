import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import { motion } from "framer-motion";
import Navbar from "../Navbar";
import PageFooter from "../PageFooter";
import MartexPopup from "./about/component/MartexPopUp";
import { useStore } from "../../Stores/color.store";
import Appbb from "../Swi";

function Pricing() {
  const { darkMode, color } = useStore();
  const [open, setOpen] = useState(false);
  const [yearly, setYearly] = useState(false);
  const navigate = useNavigate();

  const LogNavLink = () => {
    navigate("/login");
  };

  return (
    <div className={`transition-colors duration-300 min-h-screen ${darkMode ? "bg-gray-950 text-white" : "bg-gray-150 text-gray-800"}`}>
      <Navbar />
      <MartexPopup />
      <div className="w-[87%] mx-auto pb-1 pt-20">
        <div className="my-20">
          <h1 className={`text-center text-6xl font-bold font-sans ${darkMode ? "text-white" : "text-gray-900"}`}>
            Simple, Flexible Pricing
          </h1>
          <div className="mt-10">
            <div className="flex items-center space-x-3 text-[20px] mb-4 justify-center">
              <span className={darkMode ? "text-gray-300" : "text-gray-700"}>Billed monthly</span>
              <button
                style={{ background: yearly ? color : "#ef4444" }}
                onClick={() => setYearly(!yearly)}
                className="relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform 
            ${yearly ? "translate-x-6" : "translate-x-1"}`}
                />
              </button>
              <span className={darkMode ? "text-gray-300" : "text-gray-700"}>Billed yearly</span>
            </div>
            <div className="flex justify-center">
              <samp className="text-[18px] text-[#00C853] font-sans font-medium">
                Save up to 35% with yearly billing
              </samp>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 2, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col lg:flex-row gap-6 mb-20 justify-center"
        >
          {/* Card 1: Starter */}
          <div className={`rounded-2xl shadow-lg px-10 py-10 flex-1 border ${darkMode ? "bg-gray-900 border-gray-800 text-white" : "bg-white border-gray-200 text-gray-800"}`}>
            <h3 className="text-4xl font-semibold py-5">Starter</h3>
            <div className="my-8">
              <span className={`text-5xl font-bold ${darkMode ? "text-white" : "text-gray-850"}`}>
                $ <samp className="text-6xl font-bold">0</samp>
              </span>
              <span className="text-2xl text-gray-500"> / forever</span>
            </div>
            <p className="text-[18px] font-normal text-gray-500 mb-6">
              For professionals getting started with smaller projects.
            </p>
            <button
              style={{ background: color }}
              className="text-[20px] text-white font-medium py-3 rounded-lg w-full hover:brightness-110 transition cursor-pointer"
            >
              Get Started - it's free
            </button>
            <p className="text-gray-500 text-[18px] mt-3 text-center">
              No credit card required
            </p>
            <div className="text-left mt-6 space-y-3">
              <div className="flex items-center font-medium">
                <FaCheck className="text-green-500" />
                <span className="text-[18px] ml-2"> 2 free projects</span>
              </div>
              <div className="flex items-center font-medium">
                <FaCheck className="text-green-500" />
                <span className="text-[18px] ml-2">1 GB of cloud storage</span>
              </div>
              <div className="flex items-center font-medium">
                <FaCheck className="text-green-500" />
                <span className="text-[18px] ml-2">For personal use</span>
              </div>
              <div className="flex items-center text-gray-400 font-medium">
                <span className="text-[18px] ml-6">No premium support</span>
              </div>
            </div>
          </div>

          {/* Card 2: Basic */}
          <div
            className={`relative rounded-2xl shadow-xl border-4 px-10 py-10 flex-1 ${darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-800"}`}
            style={{ borderColor: color }}
          >
            <span
              style={{ background: color }}
              className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-white px-4 py-1 text-sm font-bold rounded-full uppercase"
            >
              Popular
            </span>
            <h3 className="text-4xl font-semibold py-5">Basic</h3>
            <div className="my-8">
              {yearly ? (
                <div>
                  <span className={`text-5xl font-bold ${darkMode ? "text-white" : "text-gray-855"}`}>
                    $ <samp className="text-6xl font-bold">116.99</samp>
                  </span>
                  <span className="text-2xl text-gray-500"> / yr</span>
                </div>
              ) : (
                <div>
                  <span className={`text-5xl font-bold ${darkMode ? "text-white" : "text-gray-855"}`}>
                    $ <samp className="text-6xl font-bold">14.99</samp>
                  </span>
                  <span className="text-2xl text-gray-500"> / mo</span>
                </div>
              )}
            </div>
            <p className="text-[18px] font-normal text-gray-500 mb-6">
              For teams starting out and seeking core operational services.
            </p>
            <button
              style={{ background: color }}
              className="text-[20px] text-white font-medium py-3 rounded-lg w-full hover:brightness-110 transition cursor-pointer"
            >
              Upgrade your plan
            </button>
            <p className="text-gray-500 text-[18px] mt-3 text-center">
              7-Day Money Back Guarantee
            </p>
            <div className="text-left mt-6 space-y-3">
              <div className="flex items-center font-medium">
                <FaCheck className="text-green-500" />
                <span className="text-[18px] ml-2">Everything in Starter</span>
              </div>
              <div className="flex items-center font-medium">
                <FaCheck className="text-green-500" />
                <span className="text-[18px] ml-2">15 active projects</span>
              </div>
              <div className="flex items-center font-medium">
                <FaCheck className="text-green-500" />
                <span className="text-[18px] ml-2">10 GB database storage</span>
              </div>
              <div className="flex items-center font-medium">
                <FaCheck className="text-green-500" />
                <span className="text-[18px] ml-2">Shared team workspace</span>
              </div>
              <div className="flex items-center font-medium">
                <FaCheck className="text-green-500" />
                <span className="text-[18px] ml-2">Email support</span>
              </div>
            </div>
          </div>

          {/* Card 3: Premium */}
          <div className={`rounded-2xl shadow-lg px-10 py-10 flex-1 border ${darkMode ? "bg-gray-900 border-gray-800 text-white" : "bg-white border-gray-200 text-gray-800"}`}>
            <h3 className="text-4xl font-semibold py-5">Premium</h3>
            <div className="my-8">
              {yearly ? (
                <div>
                  <span className={`text-5xl font-bold ${darkMode ? "text-white" : "text-gray-855"}`}>
                    $ <samp className="text-5xl font-bold">194.99</samp>
                  </span>
                  <span className="text-2xl text-gray-500"> / yr</span>
                </div>
              ) : (
                <div>
                  <span className={`text-5xl font-bold ${darkMode ? "text-white" : "text-gray-855"}`}>
                    $ <samp className="text-6xl font-bold">24.99</samp>
                  </span>
                  <span className="text-2xl text-gray-500"> / mo</span>
                </div>
              )}
            </div>
            <p className="text-[18px] font-normal text-gray-500 mb-6">
              For growing teams that need more services and flexibility.
            </p>
            <button
              style={{ background: color }}
              className="text-[20px] text-white font-medium py-3 rounded-lg w-full hover:brightness-110 transition cursor-pointer"
            >
              Upgrade your plan
            </button>
            <p className="text-gray-500 text-[18px] mt-3 text-center">
              7-Day Money Back Guarantee
            </p>
            <div className="text-left mt-6 space-y-3">
              <div className="flex items-center font-medium">
                <FaCheck className="text-green-500" />
                <span className="text-[18px] ml-2">Everything in Basic</span>
              </div>
              <div className="flex items-center font-medium">
                <FaCheck className="text-green-500" />
                <span className="text-[18px] ml-2">Private cloud hosting</span>
              </div>
              <div className="flex items-center font-medium">
                <FaCheck className="text-green-500" />
                <span className="text-[18px] ml-2">Custom security layer</span>
              </div>
              <div className="flex items-center font-medium">
                <FaCheck className="text-green-500" />
                <span className="text-[18px] ml-2">Advanced user controls</span>
              </div>
              <div className="flex items-center font-medium">
                <FaCheck className="text-green-500" />
                <span className="text-[18px] ml-2">24/7 dedicated support</span>
              </div>
            </div>
          </div>
        </motion.div>

        <Appbb />

        {/* Pricing comparison Table */}
        <div className="mt-20">
          <div>
            <h1 className={`text-6xl font-medium text-center ${darkMode ? "text-white" : "text-gray-800"}`}>
              Compare Our Plans
            </h1>
            <h6 className="text-center text-2xl text-gray-500 font-medium my-8">
              Complete list of features available in our pricing plans
            </h6>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 2, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`w-full overflow-hidden border rounded-2xl ${darkMode ? "border-gray-800" : "border-gray-200"}`}
          >
            <table className={`w-full text-[18px] border-collapse ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
              <thead>
                <tr className={`${darkMode ? "bg-gray-900 border-gray-800 text-white" : "bg-gray-100 border-gray-200 text-gray-800"} text-[22px] border-b`}>
                  <th className="p-4 font-semibold text-left">Feature Details</th>
                  <th className="p-4 font-semibold text-center">Starter</th>
                  <th className="p-4 font-semibold text-center">Basic</th>
                  <th className="p-4 font-semibold text-center">Premium</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${darkMode ? "divide-gray-800 bg-gray-950" : "divide-gray-200 bg-white"}`}>
                {/* Available Projects */}
                <tr>
                  <td className="p-4 font-semibold text-left">Available Projects</td>
                  <td className="p-4 text-center">Up to 2</td>
                  <td className="p-4 text-center">Up to 250</td>
                  <td className="p-4 text-center">Unlimited</td>
                </tr>

                {/* Available Storage */}
                <tr>
                  <td className="p-4 font-semibold text-left">Available Storage</td>
                  <td className="p-4 text-center">2Gb</td>
                  <td className="p-4 text-center">50Gb</td>
                  <td className="p-4 text-center">350Gb</td>
                </tr>

                {/* Private Cloud Hosting */}
                <tr>
                  <td className="p-4 font-semibold text-left">Private Cloud Hosting</td>
                  <td className="p-4 text-center text-red-500 font-bold">✘</td>
                  <td className="p-4 text-center text-red-500 font-bold">✘</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                </tr>

                {/* User Permissions */}
                <tr>
                  <td className="p-4 font-semibold text-left">User Permissions</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                </tr>

                {/* Direct Integrations */}
                <tr>
                  <td className="p-4 font-semibold text-left">Direct Integrations</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                </tr>

                {/* Reusable Components */}
                <tr>
                  <td className="p-4 font-semibold text-left">Reusable Components</td>
                  <td className="p-4 text-center text-red-500 font-bold">✘</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                </tr>

                {/* Data Backup */}
                <tr>
                  <td className="p-4 font-semibold text-left">Data Backup</td>
                  <td className="p-4 text-center">Weekly</td>
                  <td className="p-4 text-center">Daily</td>
                  <td className="p-4 text-center">Daily</td>
                </tr>

                {/* No Ads */}
                <tr>
                  <td className="p-4 font-semibold text-left">No Ads. No Trackers</td>
                  <td className="p-4 text-center text-red-500 font-bold">✘</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                </tr>

                {/* Advanced Security */}
                <tr>
                  <td className="p-4 font-semibold text-left">Advanced Security</td>
                  <td className="p-4 text-center text-red-500 font-bold">✘</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                </tr>

                {/* Shared Team Workspace */}
                <tr>
                  <td className="p-4 font-semibold text-left">Shared Team Workspace</td>
                  <td className="p-4 text-center text-red-500 font-bold">✘</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                </tr>

                {/* Team Management */}
                <tr>
                  <td className="p-4 font-semibold text-left">Team Management</td>
                  <td className="p-4 text-center text-red-500 font-bold">✘</td>
                  <td className="p-4 text-center text-red-500 font-bold">✘</td>
                  <td className="p-4 text-center text-green-600 font-bold">✔</td>
                </tr>

                {/* Customer Support */}
                <tr>
                  <td className="p-4 font-semibold text-left">Customer Support</td>
                  <td className="p-4 text-center">Limited</td>
                  <td className="p-4 text-center">Basic</td>
                  <td className="p-4 text-center text-green-600">Priority</td>
                </tr>
              </tbody>
            </table>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 2, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="my-20 flex flex-col md:flex-row gap-10 items-center justify-between"
          >
            <div className="flex-1">
              <h3 className={`text-[21px] font-bold mb-6 ${darkMode ? "text-white" : "text-gray-800"}`}>
                Accepted Payment Methods
              </h3>
              <div className="flex gap-4 flex-wrap">
                <img className="w-12 h-8" src="https://martex-tailwindcss.ibthemespro.com/images/png_icons/visa.png" alt="Visa" />
                <img className="w-12 h-8" src="https://martex-tailwindcss.ibthemespro.com/images/png_icons/am.png" alt="Amex" />
                <img className="w-12 h-8" src="https://martex-tailwindcss.ibthemespro.com/images/png_icons/discover.png" alt="Discover" />
                <img className="w-12 h-8" src="https://martex-tailwindcss.ibthemespro.com/images/png_icons/paypal.png" alt="Paypal" />
                <img className="w-12 h-8" src="https://martex-tailwindcss.ibthemespro.com/images/png_icons/jcb.png" alt="JCB" />
                <img className="w-12 h-8" src="https://martex-tailwindcss.ibthemespro.com/images/png_icons/shopify.png" alt="Shopify" />
              </div>
            </div>

            <div className="flex-1">
              <h3 className={`text-[21px] font-bold mb-4 ${darkMode ? "text-white" : "text-gray-800"}`}>
                Money-back Guarantee
              </h3>
              <p className="text-[17px] font-medium text-gray-500 leading-relaxed">
                Explore Martex Premium for 14 days. If it’s not a perfect fit, receive a full refund. No questions asked.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
      <div className={`w-full h-[1px] ${darkMode ? "bg-gray-800" : "bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50"} mt-15`}></div>
      <PageFooter />
    </div>
  );
}

export default Pricing;
