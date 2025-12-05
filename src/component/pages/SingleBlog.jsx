import React from "react";
import Navbar from "../Navbar";
import PageFooter from "../PageFooter";
import { FaFacebook, FaTwitter } from "react-icons/fa";
import { IoSave } from "react-icons/io5";
import { BsArrow90DegLeft } from "react-icons/bs";
import SubscribePopup from "../SubscribePopup";

const SingleBlog = () => {
  return (
    <div>
      <SubscribePopup/>
      <Navbar />
      <div className="w-230 mx-auto pt-24">
        <div className="text-center mt-16">
          <span className="text-green-600 uppercase text-[18px]">
            Community
          </span>
          <h1 className="text-[55px] font-bold text-gray-700 leading-snug mt-4">
            Maecenas congue augue sagittis egestas integer velna purus
          </h1>
          <div className="mt-10">
            <span className="text-[20px] font-medium text-gray-700 mr-5">
              By Melissa McClone
            </span>
            <span className="pl-5 border-l text-[17px]">April 29, 2023</span>
          </div>
        </div>
        <div className="mt-10">
          <img
            className="rounded-2xl"
            src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-12-img.jpg"
            alt=""
          />
          <p className="text-[19px] text-gray-500 font-normal mt-10">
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
          <p className="text-[19px] text-gray-500 font-normal mt-3 ">
            Congue augue sagittis egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lorem nulla an aliquam lacinia
            justo molestie blandit justo diam an aliquet tortor sagittis lacinia
            molestie diam egestas
          </p>
          <h1 className="text-4xl font-medium text-gray-700 mt-10">
            1. Lorem egestas a dolor fusce posuere
          </h1>
          <p className="text-[19px] text-gray-500 font-normal mt-9">
            Congue sagittis augue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce aliquam
          </p>
          <ul className="list-disc pl-4">
            <li className="text-[20px] text-gray-500 font-normal mt-5">
              Sagittis congue augue egestas volutpat egestas magna suscipit
              egestas magna ipsum and vitae efficitur purus and ipsum primis in
              cubilia laoreet augue egestas luctus donec.
            </li>

            <li className="text-[20px] text-gray-500 font-normal mt-5">
              Aliqum mullam blandit tempor sapien gravida donec ipsum porta
              justo. Laoreet turpis urna augue, viverra a augue eget, dictum
              tempor diam pulvinar dictum tempor
            </li>

            <li className="text-[20px] text-gray-500 font-normal mt-5">
              Blandit velna vitae auctor and congue magna tempor sapien eget
              gravida laoreet turpis
            </li>

            <li className="text-[20px] text-gray-500 font-normal mt-5">
              Quaerat sodales sapien undo{" "}
              <span className="text-fuchsia-700 border-b-2 font-medium hover:text-gray-800 duration-200">
                create an API Key
              </span>
              blandit velna vitae auctor and congue magna tempor sapien eget
              gravida laoreet turpis urna augue, viverra a augue eget tempor
              diam
            </li>
          </ul>
          <p className="text-[19px] text-gray-500 font-normal mt-4">
            Congue augue sagittis egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lorem nulla an aliquam lacinia
            justo molestie blandit justo diam an aliquet tortor sagittis lacinia
            molestie diam egestas
          </p>
          <h1 className="text-[32px] font-medium text-gray-700 mt-10">
            Lorem egestas a dolor @luctus donec/porta curabitur diam
          </h1>
          <p className="text-[19px] text-gray-500 font-normal mt-4">
            Sagittis congue augue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lacinia placerat and nulla justo
            molestie blandit justo diam aliquet tortor molestie sagittis lacinia
            undo and mullam molestie diam luctus donec bibendum aliquet massa
            elementum. Libero quisque lacus and ligula massa lorem.
          </p>
          <p className="text-[20px] text-gray-900 font-normal mt-4 bg-gray-100 p-5 rounded-2xl">
            Tempor sapien and gravida donec ipsum
            <span className="bg-black text-white px-2 text-[18px] rounded mx-[2px]">
              cd
            </span>
            consectetur vel imperdiet dui varius. Purus efficitur ipsum primis
            in cubilia laoreet augue egestas
            <span className="bg-black text-white px-2 text-[18px] rounded mx-[2px]">
              ctrl + ,
            </span>
          </p>
          <p className="text-[19px] text-gray-500 font-normal mt-4">
            Sagittis augue congue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque aliquam fusce blandit
          </p>
          <div className="mt-17">
            <img
              className="rounded-2xl"
              src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-12-img.jpg"
              alt=""
            />
          </div>
          <p className="mt-10 text-[29px] font-extralight">
            "Nulla tincidunt volutpat lectus purus diam ipsum primis felis a
            congue tempor gravida habitant morbi and tristique senectus netus
            malesuada famesa an augue luctus suscipit sapien neque undo purus
            neque dolor primis sodales dapibus egestas volute".
          </p>
          <div className="text-gray-500 text-[20px] mt-6 font-medium">
            <span className="not-italic mr-2">—</span>
            Daniel Wells,
            <span className="italic">Engineering Manager, Company Name</span>
          </div>
          <p className="text-[19px] text-gray-500 font-normal mt-4">
            Integer congue sagittis augue egestas velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque diam augue fusce sapien
          </p>
          <p className="text-[19px] text-gray-500 font-normal mt-4">
            Integer congue sagittis augue egestas velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque diam augue fusce sapien nulla a primis lacinia
            ipsum a molestie blandit and justo an aliquet eget molestie sagittis
            at quaerat sodales
          </p>
          <h1 className="text-[32px] font-medium text-gray-700 mt-10">
            2. Volutpat egestas and magna suscipit
          </h1>
          <p className="text-[19px] text-gray-500 font-normal mt-4">
            Sagittis congue augue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lacinia placerat and nulla justo
            molestie blandit justo diam aliquet tortor molestie sagittis lacinia
            undo and mullam molestie diam luctus donec bibendum aliquet massa
            elementum. Libero quisque lacus and ligula massa lorem
          </p>
          <pre className="bg-gray-50 p-4 rounded-lg overflow-x-auto mt-5">
            <code className="text-[20px] text-gray-800">
              {`module.exports = {
             content: ['./src/**/*.{ts,tsx,html}'],
            // …
                }`}
            </code>
          </pre>
          <p className="text-[19px] text-gray-500 font-normal mt-4">
            Sagittis augue congue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque aliquam fusce blandit
          </p>
          <h1 className="text-[32px] font-medium text-gray-700 mt-10">
            Primis and augue "ligula" efficitur (viverra bibendum aliquet
            dapibus aliquet dictum tempor diam as an example).
          </h1>
          <p className="text-[19px] text-gray-500 font-normal mt-4">
            Sagittis congue augue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lacinia placerat and nulla justo
            molestie blandit justo diam aliquet tortor molestie sagittis lacinia
            undo and mullam molestie diam luctus donec bibendum aliquet massa
            elementum. ibero quisque lacus and ligula massa lorem fusce cursus
            fusce nulla vitae massa placerat and mollis, sapien gravida aliquet
            ipsum ultrices aliquet lorem diam purus undo vitae aliquam auris
            dapibus libero fusce blandit.
          </p>
          <p className="text-[18px] text-gray-900 font-normal mt-4 bg-gray-100 p-5 rounded-2xl">
            Quisque laoreet turpis
            <span className="bg-black text-white px-2 text-[18px] rounded mx-[2px]">
              cmd
            </span>
            urna augue, viverra a augue eget, dictum tempor diam in cubilia
            laoreet augue egestas
            <span className="bg-black text-white px-2 text-[18px] rounded mx-[2px]">
              Alt + F1
            </span>
            congue and egestas volutpat egestas magna suscipit.
          </p>
          <p className="text-[19px] text-gray-500 font-normal mt-4">
            Congue augue sagittis egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae gestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lorem nulla an aliquam lacinia
            justo molestie blandit justo diam an aliquet tortor sagittis lacinia
            molestie diam egestas
          </p>
          <h1 className="text-[32px] font-medium text-gray-700 mt-10">
            Vitae massa placerat undo purus?
          </h1>
          <p className="text-[19px] text-gray-500 font-normal mt-4">
            Sagittis augue congue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque aliquam fusce blandit
          </p>

          <ul className="list-disc pl-4">
            <li className="text-[20px] text-gray-500 font-normal mt-5">
              Aliqum mullam blandit tempor sapien gravida donec ipsum porta
              justo. Laoreet turpis urna augue, viverra a augue eget, dictum
              tempor diam pulvinar dictum tempor
            </li>

            <li className="text-[20px] text-gray-500 font-normal mt-5">
              Blandit velna vitae auctor and congue magna tempor sapien eget
              gravida laoreet turpis
            </li>

            <li className="text-[20px] text-gray-500 font-normal mt-5">
              Nemo ipsam egestas volute turpis dolores ut aliquam quaerat
              sodales sapien congue augue egestas
            </li>

            <li className="text-[20px] text-gray-500 font-normal mt-5">
              Quaerat sodales sapien undo euismod purus blandit velna vitae
              auctor and congue magna tempor sapien eget gravida laoreet turpis
              urna augue, viverra a augue eget tempor diam
            </li>
          </ul>
          <div className="mt-17">
            <img
              className="rounded-2xl w-full"
              src="https://martex-tailwindcss.ibthemespro.com/images/blog/post-14-img.jpg"
              alt=""
            />
          </div>
          <p className="text-[19px] text-gray-500 font-normal mt-4">
            Congue sagittis augue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce aliquam
          </p>
          <p className="text-[19px] text-gray-500 font-normal mt-4">
            Sagittis congue augue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lacinia placerat and nulla justo
            molestie blandit justo diam aliquet tortor molestie sagittis lacinia
            undo and mullam molestie diam luctus donec bibendum aliquet massa
            elementum. Libero quisque lacus and ligula massa lorem.
          </p>
          <h1 className="text-[32px] font-medium text-gray-700 mt-10">
            3. Egestas volute turpis dolores
          </h1>
          <p className="text-[19px] text-gray-500 font-normal mt-4">
            Congue augue sagittis egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque blandit fusce lorem nulla an aliquam lacinia
            justo molestie blandit justo diam an aliquet tortor sagittis lacinia
            molestie diam egestas
          </p>
          <p className="text-[19px] text-gray-500 font-normal mt-4">
            Sagittis augue congue egestas integer velna purus purus magna nec
            suscipit and egestas magna aliquam ipsum vitae purus justo lacus
            ligula ipsum primis cubilia donec undo augue luctus vitae egestas a
            molestie donec libero sapien dapibus congue tempor undo quisque
            fusce cursus neque aliquam fusce blandit
          </p>

          <div className="flex gap-6 mt-10 text-2xl text-gray-500">
            <FaTwitter />
            <FaFacebook />
            <IoSave />
          </div>
        </div>
        <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
        <div className=" flex gap-5 py-20">
          <img
            className="rounded-full w-20 h-20"
            src="https://martex-tailwindcss.ibthemespro.com/images/post-author.jpg"
            alt=""
          />
          <div>
            <div className="flex justify-between mb-4">
              <h2 className="text-[26px] text-gray-700 font-medium">
                Melissa McClone
              </h2>
              <button className="border border-gray-600 px-4 rounded text-[20px]">
                Follow
              </button>
            </div>
            <p className="text-[20px] text-gray-500">
              Lorem ipsum dolor sit amet, consectetur elit eiusmod tempor sapien
              dolore and incidide labore dolore labore incididunt turpis vitae
              raesent a varius dolor sagittis luctus placerat a magna cursus
              congue magna nihil mpedit.
            </p>
          </div>
        </div>
        <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>

        <div className="pt-20 border-b pb-5">
          <h2 className="text-[30px] mb-10 font-medium">4 Comments</h2>
          <div className=" flex gap-5 mb-5 ">
            <img
              className="rounded-full w-20 h-20"
              src="https://martex-tailwindcss.ibthemespro.com/images/comment-author-1.jpg"
              alt=""
            />
            <div>
              <div className="mb-4">
                <h2 className="text-[26px] text-gray-700 font-medium">
                  Jack H.
                </h2>
                <div className="flex gap-2 text-[20px]">
                  <span>2 days ago</span>-{" "}
                  <button className="flex gap-2 items-center text-[18px] font-medium">
                    <BsArrow90DegLeft />
                    Reply
                  </button>
                </div>
              </div>
              <p className="text-[20px] text-gray-500 border-b border-gray-500 pb-10">
                Ratione mollis undo risus aenean arcu lectus rutrum porta primis
                and puruss augue luctus neque purus and ipsum neque dolor primis
                libero tempus eget tempor ligula posuere varius impedit enim
                tempor vitae pulvinar at congue egestas vitae augue
              </p>
            </div>
          </div>

          <div className=" flex  gap-5 ml-24  pt-6">
            <img
              className="rounded-full w-20 h-20"
              src="https://martex-tailwindcss.ibthemespro.com/images/comment-author-2.jpg"
              alt=""
            />
            <div>
              <div className="mb-4">
                <h2 className="text-[26px] text-gray-700 font-medium">
                  S. Parker
                </h2>
                <div className="flex gap-2 text-[20px]">
                  <span>4 days ago</span>-{" "}
                  <button className="flex gap-2 items-center text-[18px] font-medium">
                    <BsArrow90DegLeft />
                    Reply
                  </button>
                </div>
              </div>
              <p className="text-[20px] text-gray-500">
                Etiam sapien magna at vitae pulvinar congue egestas and undo
                pretium neque viverra porta suscipit ratione, mollis risus a
                lectus aliquet
              </p>
            </div>
          </div>
        </div>

        <div className="pt-7 border-b">
          <div className=" flex gap-5 mb-5 ">
            <img
              className="rounded-full w-20 h-20"
              src="https://martex-tailwindcss.ibthemespro.com/images/comment-author-3.jpg"
              alt=""
            />
            <div>
              <div className="mb-4">
                <h2 className="text-[26px] text-gray-700 font-medium">
                  Sarah Griffi
                </h2>
                <div className="flex gap-2 text-[20px]">
                  <span>16 days ago</span>-{" "}
                  <button className="flex gap-2 items-center text-[18px] font-medium">
                    <BsArrow90DegLeft />
                    Reply
                  </button>
                </div>
              </div>
              <p className="text-[20px] text-gray-500 pb-10">
                Porta ratione mollis risus aenean arcu lectus rutrum porta
                primis and puruss augue luctus neque purus and ipsum neque dolor
                primis libero tempus eget tempor ligula posuere varius impedit
                enim tempor vitae pulvinar at congue an augue egestas vitae
              </p>
            </div>
          </div>
        </div>

        <div className="pt-7 border-b">
          <div className=" flex gap-5 mb-5 ">
            <img
              className="rounded-full w-20 h-20"
              src="https://martex-tailwindcss.ibthemespro.com/images/comment-author-4.jpg"
              alt=""
            />
            <div>
              <div className="mb-4">
                <h2 className="text-[26px] text-gray-700 font-medium">
                  Joshua A.
                </h2>
                <div className="flex gap-2 text-[20px]">
                  <span>30 days ago</span>-{" "}
                  <button className="flex gap-2 items-center text-[18px] font-medium">
                    <BsArrow90DegLeft />
                    Reply
                  </button>
                </div>
              </div>
              <p className="text-[20px] text-gray-500 pb-10">
                Congue augue egestas integer velna purus undo purus magna nec
                suscipit egestas magna and neque egestas a porta ratione mollis
                risus lectus porta quisque lacus
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-medium text-gray-700">
            Leave a Comment
          </h2>
          <p className="text-[20px] text-gray-500 mt-2">
            Your email address will not be published. Required fields are marked
            *
          </p>

          <div className="mt-5">
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 text-[22px] font-medium mb-2">
                  Add Comment <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="comment"
                  placeholder="Enter Your Comment Here* ..."
                  required
                  className="w-full text-[18px] p-3  rounded-md focus:outline-none focus:ring focus:ring-blue-400 bg-gray-50"
                  rows="7"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium text-[20px] mb-2">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter Your Name*"
                  required
                  className="w-full p-3 text-[18px]  rounded-md focus:outline-none focus:ring focus:ring-blue-400 bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium text-[20px]  mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Your Email*"
                  required
                  className="w-full p-3 bg-gray-50 rounded-md focus:outline-none focus:ring focus:ring-blue-400"
                />
              </div>

              <button className="bg-blue-600 text-white text-[20px] font-semibold px-6 py-3 mt-4 rounded-md hover:bg-blue-700 transition w-full md:w-auto">
                Post Comment
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="p-20 mt-20 bg-gray-50">
        <h1 className="text-center text-6xl font-bold text-gray-700 mb-5">Keep Reading...</h1>
        <p className="text-center mb-19 text-2xl text-gray-500">
          Ligula risus auctor tempus magna feugiat lacinia.
        </p>
        <div className="flex gap-7">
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
              Porttitor cursus fusce egestas CEO cursus at magna sapien suscipit
              and egestas ipsum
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
      </div>

      <PageFooter />
    </div>
  );
};

export default SingleBlog;
