import React from "react";
import Navbar from "../Navbar";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { useStore } from "../../Stores/color.store";

function CareerDetails() {
  const { darkMode, color } = useStore();
  return (
    <div className="pb-20">
      <Navbar />
      <div className="w-[73%] mx-auto pt-24">
        <div className="mt-20">
          <span className="text-[20px] uppercase text-gray-500">
            Engineering
          </span>
          <h1 className="mt-5 mb-2 text-[63px] font-bold text-gray-700">
            Engineering Tech Lead
          </h1>
          <span className="text-[23px] text-gray-500">
            Vancouver, British Columbia, Canada / Remote
          </span>

          <p className="text-[20px] text-gray-500 mt-13">
            Sagittis congue augue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lacinia placerat and nulla justo
            molestie blandit justo diam aliquet tortor molestie sagittis lacinia
            undo and mullam molestie diam luctus donec bibendum aliquet massa
            elementum. Libero quisque lacus and ligula massa lorem fusce cursus
            fusce nulla vitae massa placerat and mollis, sapien gravida aliquet
            ipsum ultrices aliquet lorem diam purus undo vitae aliquam auris
            dapibus libero fusce blandit.
          </p>
          <p className="text-[20px] text-gray-500 mt-13">
            Congue augue sagittis egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lorem nulla an aliquam lacinia
            justo molestie blandit justo diam an aliquet tortor sagittis lacinia
            molestie diam egestas
          </p>

          <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>

          <h4 className="mt-10 text-3xl font-medium text-gray-700">
            What would you do at Martex?
          </h4>

          <p className="text-[20px] text-gray-500 mt-13">
            Congue sagittis augue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce aliquam
          </p>
          <p className="text-[20px] text-gray-500 mt-13">
            Congue augue sagittis egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lorem nulla an aliquam lacinia
            justo molestie blandit justo diam an aliquet tortor sagittis lacinia
            molestie diam egestas
          </p>

          <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>

          <h4 className="mt-10 text-3xl font-medium text-gray-700">
            Responsibilities
          </h4>

          <ul className="list-disc  text-gray-500  mt-2 pl-5">
            <li className="text-[20px]  mb-2 ">
              Blandit velna vitae auctor congue magna and tempor sapien a
              gravida laoreet turpis
            </li>
            <li className="text-[20px]  mb-2 ">
              Nemo ipsam egestas volute turpis dolores an aliquam quaerat
              sodales sapien congue and egestas
            </li>

            <li className="text-[20px]  mb-2 ">
              Quaerat sodales sapien euismod and purus blandit velna a vitae
              auctor congue magna tempor sapien ipsum gravida laoreet turpis
              urna augue, viverra a augue eget pulvinar
            </li>

            <li className="text-[20px]  mb-2 ">
              Vitae auctor blandit velna congue magna and tempor sapien a turpis
              laoreet gravida
            </li>

            <li className="text-[20px]  mb-2 ">
              Laoreet turpis urna augue, viverra a augue eget, dictum tempor
              diam pulvinar dictum tempor sagittis
            </li>

            <li className="text-[20px]  mb-2 ">
              Euismod purus blandit viverra undo augue dictum sapien tempor diam
              pulvinar
            </li>

            <li className="text-[20px]  mb-2 ">
              Vitae auctor ipsum congue magna tempor sapien eget gravida laoreet
              turpis
            </li>
          </ul>

          <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>

          <h4 className="mt-10 text-3xl font-medium text-gray-700">
            Who we're looking for
          </h4>
          <ul className="list-disc  text-gray-500  mt-2 pl-5">
            <li className="text-[20px]  mb-2 ">
              Sodales sapien quaerat euismod and purus blandit velna a vitae
              auctor congue magna tempor sapien ipsum gravida laoreet turpis
              urna augue, augue eget a viverra pulvinar laoreet augue luctus
              donec.
            </li>
            <li className="text-[20px]  mb-2 ">
              Sodales sapien quaerat euismod and purus blandit velna a vitae
              auctor congue magna tempor sapien ipsum gravida laoreet turpis
              urna augue, augue eget a viverra pulvinar
            </li>

            <li className="text-[20px]  mb-2 ">
              QBlandit velna vitae auctor congue magna and tempor sapien a
              gravida laoreet turpis
            </li>

            <li className="text-[20px]  mb-2 ">
              Nemo ipsam egestas volute turpis dolores an aliquam quaerat
              sodales sapien congue and egestas
            </li>

            <li className="text-[20px]  mb-2 ">
              Quaerat sodales sapien euismod and purus blandit velna a vitae
              auctor congue magna tempor sapien ipsum gravida laoreet turpis
              urna augue, viverra a augue eget pulvinar
            </li>
          </ul>

          <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>

          <h4 className="mt-10 text-3xl font-medium text-gray-700">
            Benefits with you in mind
          </h4>
          <p className="text-[19px] text-gray-500 mt-13">
            Sagittis congue augue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lacinia placerat and nulla justo
            molestie blandit justo diam aliquet tortor molestie sagittis lacinia
            undo and mullam molestie diam luctus donec bibendum aliquet massa
            elementum. Libero quisque lacus and ligula massa lorem.
          </p>

          <div className="flex flex-wrap px-10 py-6 bg-[#ECEFF1] mt-15 rounded-2xl gap-5">
            <div className="w-102 ">
              <h4 className="mt-10 text-[25px] font-medium text-gray-700">
                Flexible time off
              </h4>
              <p className="text-[20px] text-gray-500">
                Aliqum mullam blandit tempor sapien gravida donec ipsum, at
                porta justo velna vitae auctor congue magna nihil impedit ligula
                risus.
              </p>
            </div>

            <div className="w-102 ">
              <h4 className="mt-10 text-[25px] font-medium text-gray-700">
                Healthcare
              </h4>
              <p className="text-[19px] text-gray-500">
                Blandit tempor sapien aliqum mullam gravida donec ipsum, at
                porta justo velna vitae auctor congue mauris and donec magnis
                sapien
              </p>
            </div>

            <div className="w-102 ">
              <h4 className="mt-10 text-[25px] font-medium text-gray-700">
                The latest hardware
              </h4>
              <p className="text-[19px] text-gray-500">
                Mauris donec mullam blandit at tempor sapien gravida donec
                ipsum, at porta justo velna vitae auctor congue magna nihil
                impedit ligula
              </p>
            </div>

            <div className="w-102 ">
              <h4 className="mt-10 text-[25px] font-medium text-gray-700">
                Ergonomic equipment
              </h4>
              <p className="text-[19px] text-gray-500">
                Sapien gravida donec ipsum porta justo velna vitae auctor congue
                magna nihil impedit ligula risus. Mauris donec ociis sagittis
                tempor
              </p>
            </div>
          </div>

          <p className="text-[19px] text-gray-500 mt-13">
            Sagittis augue congue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque aliquam fusce blandit
          </p>

          <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>

          <h4 className="mt-10 text-3xl font-medium text-gray-700">
            What is our hiring process like?
          </h4>
          <p className="font-medium text-[18px] text-gray-500 mt-13 ">
            Aliqum mullam blandit tempor sapien gravida donec ipsum, at porta
            justo velna vitae auctor congue magna nihil impedit ligula risus.
            Mauris donec ociis et magnis sapien sagittis sapien congue tempor
          </p>

          <div className="py-6 text-gray-500 font-medium text-[18px]">
            <ol className="list-decimal space-y-2 ">
              <li>Curabitur ac dapibus libero eu congue tristique neque</li>
              <li>
                Sagittis congue augue blandit velna vitae auctor egestas
                volutpat egestas
              </li>
              <li>An aliquam justo suscipit congue augue</li>
              <li>Gestas integer congue a lectus porta</li>
            </ol>
          </div>

          <p className="font-medium text-[18px] text-gray-500 mt-5 ">
            Integer congue sagittis augue egestas velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque diam augue fusce sapien
          </p>
          <p className="font-medium text-[18px] text-gray-500 mt-5">
            Integer congue sagittis augue egestas velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque diam augue fusce sapien nulla a primis lacinia
            ipsum a molestie blandit and justo an aliquet eget molestie sagittis
            at quaerat sodales
          </p>

          <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>

          <h4 className="mt-10 text-3xl font-medium text-gray-700">
            How to apply
          </h4>

          <p className="font-medium text-[18px] text-gray-500 mt-5 ">
            Sagittis congue augue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lacinia placerat and nulla justo
            molestie blandit justo diam aliquet tortor molestie sagittis lacinia
            undo and mullam molestie diam luctus donec bibendum aliquet massa
            elementum. Libero quisque lacus and ligula massa lorem.
          </p>
          <p className="font-medium text-[18px] text-gray-500 mt-5">
            Sagittis augue congue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque aliquam fusce blandit
          </p>

          <button style={{background:color}}  className="w-full py-3  rounded my-15 text-white text-[18px] font-medium hover:bg-green-600 duration-800">
            Apply to this jib!
          </button>

          <img
            className="w-55 mx-auto mb-10"
            src="https://martex-tailwindcss.ibthemespro.com/images/logo-black.png"
            alt=""
          />
          <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
        </div>
      </div>

      <footer className="mt-15">
        <div className="container mx-auto flex justify-center space-x-6 text-gray-600 text-[20px]">
          <a href="#" className="hover:text-gray-900 duration-300">
            About
          </a>
          <a href="#" className="hover:text-gray-900 duration-300">
            Blog
          </a>
          <a href="#" className="hover:text-gray-900 duration-300">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-gray-900 duration-300">
            Cookie Policy
          </a>
          <a href="#" className="hover:text-gray-900 duration-300">
            Contact Us
          </a>
        </div>
        <div className="flex gap-8 mt-10 justify-center">
          <FaFacebookSquare className="text-[25px] text-gray-500 hover:text-gray-600 cursor-pointer duration-300" />
          <FaTwitter className="text-[25px] text-gray-500 hover:text-gray-600 cursor-pointer duration-300" />
          <FaInstagramSquare className="text-[25px] text-gray-500 hover:text-gray-600 cursor-pointer duration-300" />
        </div>
      </footer>
    </div>
  );
}

export default CareerDetails;
