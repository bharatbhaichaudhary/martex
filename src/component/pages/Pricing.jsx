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
    <div className="bg-gray-100">
      <Navbar />
      <MartexPopup />
      <div className="w-[87%] mx-auto pb-1 pt-20">
        <div className="my-20">
          <h1 className="text-center text-6xl font-bold font-sans">
            Simple, Flexible Pricing
          </h1>
          <div className=" mt-10">
            <div className="flex items-center space-x-3 text-[20px] mb-4 justify-center">
              <span>Billed monthly</span>
              <button
                style={{ background: yearly ? color : "red" }}
                onClick={() => setYearly(!yearly)}
                className={`relative inline-flex h-6 w-12 items-center rounded-full transition-colors`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform 
            ${yearly ? "translate-x-6" : "translate-x-1"}`}
                />
              </button>
              <span>Billed yearly</span>
            </div>
            <div className="flex justify-center">
              <samp className="text-[18px] text-[#00C853] font-sans font-medium">
                Save up to 35% with yearly billing
              </samp>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 2, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex gap-6 mb-20"
        >
          <div className="bg-white rounded-2xl shadow-lg px-10 py-10">
            <h3 className="text-4xl font-medium py-5">Starter</h3>

            <div className="my-8">
              <span className="text-5xl text-gray-700 font-bold">
                $ <samp className="text-6xl font-bold">0</samp>
              </span>
              <span className="text-2xl text-gray-500"> / forever</span>
            </div>

            <p className="text-[18px] font-normal text-gray-500 mb-6">
              For professionals getting started with smaller projects.
            </p>

            <button
              style={{ background: color }}
              className="text-[20px]   text-white font-medium py-3  rounded-lg w-full transition"
            >
              Get Started -it's free
            </button>

            <p className="text-gray-500 text-[18px] mt-3 text-center">
              No credit card required
            </p>

            <div className="text-gray-700 text-left mt-6">
              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2"> 2 free projects</span>
              </div>

              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">1 GB of cloud storage</span>
              </div>

              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">For personal use</span>
              </div>

              <div className="flex items-center text-gray-400  mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2"> Weekly data backup</span>
              </div>

              <div className="flex items-center text-gray-400 mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">No Ads. No trackers</span>
              </div>

              <div className=" flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">12/5 email support</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg px-10 py-10">
            <div className="flex justify-between my-5 items-center ">
              <h3 className="text-4xl font-medium ">Basic</h3>
              {yearly && (
                <div className="bg-amber-400 rounded-2xl px-5 py-1 text-[18px] font-medium">
                  <span>Save 30%</span>
                </div>
              )}
            </div>
            {yearly ? (
              <div className="my-8">
                <span className="text-5xl text-gray-700 font-bold">
                  $ <samp className="text-5xl font-bold">142.75</samp>
                </span>
                <span className="text-2xl text-gray-500"> / yer</span>
              </div>
            ) : (
              <div className="my-8">
                <span className="text-5xl text-gray-700 font-bold">
                  $ <samp className="text-6xl font-bold">16.99</samp>
                </span>
                <span className="text-2xl text-gray-500"> / mo</span>
              </div>
            )}

            <p className="text-[18px] font-normal text-gray-500 mb-6">
              For personal use or small teams with simple workflows.
            </p>
            <button
              style={{ background: color }}
              className=" hover:bg-green-600 text-white font-medium py-4  rounded-lg w-full transition"
            >
              Start 14-day trial
            </button>

            {/* Guarantee */}
            <p className="text-gray-500 text-[18px] mt-3 text-center">
              7-Day Money Back Guarantee
            </p>

            <div className="text-gray-700 text-left mt-6">
              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">Up to 250 projects</span>
              </div>

              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">15 GB of Cloud Storage</span>
              </div>

              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">Shared team workspace</span>
              </div>

              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">Daily data backup</span>
              </div>

              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">No Ads. No trackers</span>
              </div>

              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">12/7 email support</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg px-10 py-10">
            <div className="flex justify-between my-5 items-center ">
              <h3 className="text-[26px] font-medium">Advanced</h3>
              {yearly && (
                <div className="bg-amber-400 rounded-2xl px-5 py-1 text-[18px] font-medium">
                  <span>Save 35%</span>
                </div>
              )}
            </div>
            <div className="my-8">
              {yearly ? (
                <div>
                  <span className="text-5xl text-gray-700 font-bold">
                    $ <samp className="text-5xl font-bold">194.99</samp>
                  </span>
                  <span className="text-2xl text-gray-500"> / hr</span>
                </div>
              ) : (
                <div>
                  <span className="text-5xl text-gray-700 font-bold">
                    $ <samp className="text-6xl font-bold">24.99</samp>
                  </span>
                  <span className="text-2xl text-gray-500"> / mo</span>
                </div>
              )}
            </div>

            {/* Description */}
            <p className="text-[18px] font-normal text-gray-500 mb-6">
              For growing teams that need more services and flexibility.
            </p>

            {/* Button */}
            <button
              style={{ background: color }}
              className=" hover:bg-green-600 text-white font-medium py-4  rounded-lg w-full transition"
            >
              Upgrade your plan
            </button>

            {/* Guarantee */}
            <p className="text-gray-500 text-[18px] mt-3 text-center">
              7-Day Money Back Guarantee
            </p>

            {/* Features */}

            <div className="text-gray-700 text-left mt-6">
              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">Everything in Basic</span>
              </div>

              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">Private cloud hosting</span>
              </div>

              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">Custom security</span>
              </div>

              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">
                  Advanced user permissions
                </span>
              </div>

              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">Multi-team management</span>
              </div>

              <div className="flex items-center mt-3 font-medium">
                <FaCheck />
                <span className="text-[18px] ml-2">24/7 email support</span>
              </div>
            </div>
          </div>
        </motion.div>

        <Appbb/>

        <div className="mt-10">
          <div>
            <h1 className="text-6xl font-medium text-center text-gray-800 ">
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
            className="w-full overflow-hidden"
          >
            <table className="w-full text-[18px] ">
              <thead>
                <tr className="bg-gray-100 text-gray-700 text-[22px] divide-y divide-gray-200">
                  <th className="p-4 font-semibold"></th>
                  <th className="p-4 font-semibold text-center">Starter</th>
                  <th className="p-4 font-semibold text-center">Basic</th>
                  <th className="p-4 font-semibold text-center">Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {/* Available Projects */}
                <tr>
                  <td className="p-4 font-medium">Available Projects</td>
                  <td className="p-4 text-center">Up to 2</td>
                  <td className="p-4 text-center">Up to 250</td>
                  <td className="p-4 text-center">Unlimited</td>
                </tr>

                {/* Available Storage */}
                <tr>
                  <td className="p-4 font-medium">Available Storage</td>
                  <td className="p-4 text-center">2Gb</td>
                  <td className="p-4 text-center">50Gb</td>
                  <td className="p-4 text-center">350Gb</td>
                </tr>

                {/* Private Cloud Hosting */}
                <tr>
                  <td className="p-4 font-medium">Private Cloud Hosting</td>
                  <td className="p-4 text-center">✘</td>
                  <td className="p-4 text-center">✘</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                </tr>

                {/* User Permissions */}
                <tr>
                  <td className="p-4 font-medium">User Permissions</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                </tr>

                {/* Direct Integrations */}
                <tr>
                  <td className="p-4 font-medium">Direct Integrations</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                </tr>

                {/* Reusable Components */}
                <tr>
                  <td className="p-4 font-medium">Reusable Components</td>
                  <td className="p-4 text-center">✘</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                </tr>

                {/* Data Backup */}
                <tr>
                  <td className="p-4 font-medium">Data Backup</td>
                  <td className="p-4 text-center">Weekly</td>
                  <td className="p-4 text-center">Daily</td>
                  <td className="p-4 text-center">Daily</td>
                </tr>

                {/* No Ads */}
                <tr>
                  <td className="p-4 font-medium">No Ads. No Trackers</td>
                  <td className="p-4 text-center">✘</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                </tr>

                {/* Advanced Security */}
                <tr>
                  <td className="p-4 font-medium">Advanced Security</td>
                  <td className="p-4 text-center">✘</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                </tr>

                {/* Shared Team Workspace */}
                <tr>
                  <td className="p-4 font-medium">Shared Team Workspace</td>
                  <td className="p-4 text-center">✘</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                </tr>

                {/* Team Management */}
                <tr>
                  <td className="p-4 font-medium">Team Management</td>
                  <td className="p-4 text-center">✘</td>
                  <td className="p-4 text-center">✘</td>
                  <td className="p-4 text-center text-green-600">✔</td>
                </tr>

                {/* Customer Support */}
                <tr>
                  <td className="p-4 font-medium">Customer Support</td>
                  <td className="p-4 text-center">Limited</td>
                  <td className="p-4 text-center">Basic</td>
                  <td className="p-4 text-center">Priority</td>
                </tr>
              </tbody>
            </table>

            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 2, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="my-10 flex gap-4"
            >
              <div className="w-210">
                <h3 className="text-[21px] font-medium mb-8">
                  Accepted Payment Methods
                </h3>
                <div className="flex gap-3">
                  <img
                    className="w-11 h-7"
                    src="https://martex-tailwindcss.ibthemespro.com/images/png_icons/visa.png"
                    alt=""
                  />
                  <img
                    className="w-11 h-7"
                    src="https://martex-tailwindcss.ibthemespro.com/images/png_icons/am.png"
                    alt=""
                  />
                  <img
                    className="w-11 h-7"
                    src="https://martex-tailwindcss.ibthemespro.com/images/png_icons/discover.png"
                    alt=""
                  />
                  <img
                    className="w-11 h-7"
                    src="https://martex-tailwindcss.ibthemespro.com/images/png_icons/paypal.png"
                    alt=""
                  />
                  <img
                    className="w-11 h-7"
                    src="https://martex-tailwindcss.ibthemespro.com/images/png_icons/jcb.png"
                    alt=""
                  />
                  <img
                    className="w-11 h-7"
                    src="https://martex-tailwindcss.ibthemespro.com/images/png_icons/shopify.png"
                    alt=""
                  />
                </div>
              </div>

              <div>
                <h3 className="text-[21px] font-medium mb-4">
                  Accepted Payment Methods
                </h3>
                <p className="text-[17px] font-medium text-gray-500">
                  Explore Martex Premium for 14 days. If it’s not a perfect fit,
                  receive a full refund.
                </p>
              </div>

              <div>
                <h3 className="text-[21px] font-medium mb-4">
                  SSL Encrypted Payment
                </h3>
                <p className="text-[17px] font-medium text-gray-500">
                  Your information is protected by 256-bit SSL encryption.
                </p>
              </div>
            </motion.div>
          </motion.div>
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
              <motion.div
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 2, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
              >
                <h3 className="text-[28px] text-gray-700 font-medium">
                  1. Getting started with Martex
                </h3>
                <p className="text-[19px] font-medium text-gray-600 mt-4 mb-10">
                  Etiam amet mauris suscipit in odio integer congue metus and
                  vitae arcu mollis blandit ultrice ligula egestas magna
                  suscipit lectus magna suscipit luctus blandit and laoreet
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 2, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
              >
                <h3 className="text-[28px] text-gray-700 font-medium">
                  2. Getting started with Martex
                </h3>
                <p className="text-[19px] font-medium text-gray-600 mt-4 mb-10">
                  An enim nullam tempor sapien gravida donec ipsum and enim
                  porta justo integer at velna vitae auctor integer congue undo
                  magna laoreet augue pretium purus pretium ligula
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 2, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
              >
                <h3 className="text-[28px] text-gray-700 font-medium">
                  3. Do I need a credit card to sign up?
                </h3>
                <ul className="list-disc ml-5 font-medium text-gray-600 mt-5">
                  <li className="text-[19px] font-medium mb-5">
                    Fringilla risus, luctus mauris orci auctor purus ligula
                    euismod pretium purus pretium rutrum tempor sapien
                  </li>
                  <li className="text-[19px] font-medium mb-4">
                    Nemo ipsam egestas volute undo turpis purus lipsum primis
                    aliquam sapien quaerat sodales pretium a purus
                  </li>
                </ul>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 2, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="w-1/2"
            >
              <div>
                <h3 className="text-[28px] text-gray-700 font-medium">
                  4. Discounts for annual plans
                </h3>
                <p className="text-[19px] font-medium text-gray-600 py-6">
                  Quaerat sodales sapien euismod blandit purus a purus ipsum
                  primis in cubilia laoreet augue luctus dolor luctus
                </p>
                <p className="text-[19px] font-medium text-gray-600 pb-10">
                  An enim nullam tempor sapien gravida donec congue metus. Vitae
                  arcu mollis blandit integer nemo volute velna
                </p>
              </div>

              <div>
                <h3 className="text-[28px] text-gray-700 font-medium">
                  5. How to request a refund?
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
                  porta justo integer at velna vitae auctor integer congue undo
                  magna laoreet augue pretium purus pretium ligula
                </p>
              </div>
            </motion.div>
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

          <div className="text-white bg-[#3F51B5] rounded-2xl py-20">
            <div className="w-[60%] mx-auto text-center">
              <h1 className="text-[55px] font-medium">
                Give it a try, it's free!
              </h1>
              <h6 className="text-2xl my-7">
                It only takes a few clicks to get started
              </h6>
              <button
                style={{ background: color }}
                className="text-[20px] font-medium  px-8 py-3 rounded"
              >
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
        </div>

        <PageFooter />
      </div>
    </div>
  );
}

export default Pricing;
