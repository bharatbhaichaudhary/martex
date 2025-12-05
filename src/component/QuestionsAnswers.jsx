import React, { useState } from "react";
import Navbar from "./Navbar";
import PageFooter from "./PageFooter";
import { IoMdAdd } from "react-icons/io";
import { MdLightbulbOutline } from "react-icons/md";
import { GoDash } from "react-icons/go";
import SubscribePopup from "./SubscribePopup";

const QuestionsAnswers = () => {
  const [getting, setGetting] = useState(true);
  const [manage, setManage] = useState(true);
  const [purchase, setPurchase] = useState(true);
  const [Policy, setPolicy] = useState(true);
  const [Questions, setQuestions] = useState(true);
  console.log(getting);

  return (
    <div>
      <Navbar />
      <SubscribePopup/>
      <div className="w-230 pt-23 mx-auto">
        <div className="text-center mt-22">
          <h1 className="text-6xl font-bold mb-6">Questions & Answers</h1>
          <span className="text-[22px] text-gray-400 fonr-medium">
            Some common questions we get about Martex
          </span>
        </div>
        <div>
          <div
            onClick={() => setGetting(!getting)}
            className="flex justify-between items-center mt-15 border-b border-gray-400 pb-6 text-4xl font-medium text-gray-700"
          >
            <h2 className="">Getting Started</h2>
            {!getting ? <IoMdAdd /> : <GoDash />}
          </div>
          {getting && (
            <div className="mt-10">
              <h1 className="text-3xl font-medium text-gray-700 mb-5">
                1. What is Martex and how does it work?
              </h1>
              <p className="text-[19px] text-gray-500">
                Sagittis congue augue egestas volutpat egestas magna suscipit
                egestas magna ipsum vitae purus congue efficitur and ipsum
                primis in cubilia laoreet augue egestas luctus donec and
                curabitur dapibus
              </p>

              <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-11">
                2. What's inside the package?
              </h1>
              <p className="text-[19px] text-gray-500 mb-4">
                Sagittis congue augue egestas volutpat egestas magna suscipit
                egestas and magna ipsum vitae purus and efficitur ipsum primis
                in cubilia laoreet tempor gravida congue laoreet turpis neque
                auctor
              </p>
              <p className="text-[19px] text-gray-500">
                Sapien egestas, congue gestas posuere cubilia congue ipsum
                mauris undo lectus laoreet and gestas neque vitae auctor eros
                dolor luctus placerat a magna cursus congue magna impedit ligula
                congue maecenas
              </p>

              <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-10">
                3. Which languages does Martex support?
              </h1>
              <ul className="text-[19px] text-gray-500 list-disc pl-4">
                <li className="mb-3">
                  Sagittis congue augue egestas volutpat egestas magna suscipit
                  egestas and magna ipsum vitae purus and efficitur ipsum primis
                  in cubilia laoreet tempor gravida congue laoreet turpis neque
                  auctor
                </li>
                <li>
                  Sagittis congue augue egestas volutpat egestas magna suscipit
                  egestas magna ipsum undo purus vitae efficitur ipsum primis in
                  cubilia laoreet augue donec egestas luctus curabitur dapibus
                  libero
                </li>
              </ul>

              <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-10">
                4. Automate testing with API
              </h1>

              <p className="text-[19px] text-gray-500">
                An augue cubilia laoreet and magna suscipit egestas magna ipsum
                purus ipsum primis and augue ultrice ligula egestas suscipit
                lectus gestas integer congue a lectus porta phasellus neque
                blandit tristique
              </p>
            </div>
          )}
        </div>

        <div
          onClick={() => setManage(!manage)}
          className="flex justify-between items-center mt-5 border-b border-gray-400 pb-6 text-4xl font-medium text-gray-700"
        >
          <h2 className="">Manage your account</h2>
          {!manage ? <IoMdAdd /> : <GoDash />}
        </div>
        {manage && (
          <div className="mt-10">
            <h1 className="text-3xl font-medium text-gray-700 mb-5">
              1. Sign up and manage your account
            </h1>
            <p className="text-[19px] text-gray-500">
              Curabitur ac dapibus libero eu congue tristique neque
            </p>

            <p className="text-[19px] text-gray-500">
              Sagittis congue augue egestas volutpat egestas
            </p>

            <p className="text-[19px] text-gray-500">
              An aliquam justo suscipit congue augue
            </p>

            <p className="text-[19px] text-gray-500">
              Gestas integer congue a lectus porta
            </p>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-11">
              2. Manage account settings
            </h1>
            <p className="text-[19px] text-gray-500 mb-4">
              Sagittis congue augue egestas volutpat egestas magna suscipit
              egestas magna ipsum vitae purus congue and efficitur ipsum primis
              in cubilia laoreet augue egestas luctus donec and curabitur
              dapibus
            </p>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-10">
              3. Sign up and manage your account
            </h1>
            <p className="text-[19px] text-gray-500">
              Sapien egestas, congue gestas posuere cubilia congue ipsum mauris
              lectus laoreet gestas neque pulvinar vitae auctor eros dolor
              luctus placerat a magna cursus congue magna nihil mpedit ligula
              congue. Maecenas gravida porttitor nunc, quis vehicula magna
              luctus tempor. Quisque vel laoreet turpis. Viverra augue augue
              eget, dictum tempor diam. Sed pulvinar a consectetur nibh,
              imperdiet varius viverra
            </p>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-10">
              4. Automate testing with API
            </h1>

            <p className="text-[19px] text-gray-500">
              An augue cubilia laoreet and magna suscipit egestas magna ipsum
              purus ipsum primis and augue ultrice ligula egestas suscipit
              lectus gestas integer congue a lectus porta phasellus neque
              blandit tristique
            </p>

            <p className="text-[19px] text-gray-500">
              Sagittis congue augue egestas volutpat egestas magna suscipit
              egestas and magna ipsum vitae
            </p>

            <p className="text-[19px] text-gray-500">
              Sagittis congue augue egestas volutpat egestas and magna suscipit
              egestas magna ipsum vitae efficitur purus congue ipsum primis in
              cubilia laoreet augue egestas luctus donec and curabitur dapibus
            </p>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-10">
              4. manage accessibility settings
            </h1>

            <p className="text-[19px] text-gray-500">
              Sapien egestas, congue gestas posuere cubilia congue ipsum mauris
              lectus laoreet at gestas neque cubilia vitae auctor eros dolor
              luctus placerat a magna cursus congue magna nihil mpedit ligula
              congue. Maecenas gravida porttitor nunc, quis vehicula magna
              luctus tempor. Quisque vel laoreet turpis augue
            </p>

            <p className="text-[19px] text-gray-500">
              Sagittis congue augue egestas volutpat egestas magna suscipit
              egestas and magna ipsum and vitae purus efficitur ipsum primis in
              cubilia laoreet tempor gravida sapien cursus congue magna purus
              quaerat
            </p>
          </div>
        )}

        <div
          onClick={() => setPurchase(!purchase)}
          className="flex justify-between items-center mt-5 border-b border-gray-400 pb-6 text-4xl font-medium text-gray-700"
        >
          <h2 className="">Purchase and License</h2>
          {!purchase ? <IoMdAdd /> : <GoDash />}
        </div>
        {purchase && (
          <div className="mt-10">
            <h1 className="text-3xl font-medium text-gray-700 mb-5">
              1. How much does Martex cost?
            </h1>
            <p className="text-[19px] text-gray-500">
              An augue cubilia laoreet and magna suscipit egestas magna ipsum
              purus ipsum primis and augue ultrice ligula egestas suscipit
              lectus gestas integer congue a lectus porta phasellus neque
              blandit tristique
            </p>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-11">
              2. Do you offer discounts for annual plans?
            </h1>
            <p className="text-[19px] text-gray-500 mb-4">
              Sagittis congue augue egestas volutpat egestas magna suscipit
              egestas and magna ipsum vitae
            </p>
            <p className="text-[19px] text-gray-500">
              Sagittis congue augue egestas volutpat egestas and magna suscipit
              egestas magna ipsum vitae purus congue efficitur ipsum primis in
              cubilia laoreet augue egestas luctus donec and curabitur dapibus
            </p>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-10">
              3. I didn't receive the license key after purchased
            </h1>
            <ul className="text-[19px] text-gray-500 list-disc pl-4">
              <li className="mb-3">
                Curabitur ac dapibus libero. Quisque eu congue tristique neque
                phasellus blandit tristique justo aliquam. Aliquam vitae undo
                molestie nunc. Quisque sapien justo, aliquet non molestie purus
                tempor
              </li>
              <li>
                Sagittis congue augue egestas volutpat egestas magna suscipit
                egestas magna ipsum undo purus vitae efficitur ipsum primis in
                cubilia laoreet augue donec egestas luctus curabitur dapibus
                libero
              </li>
            </ul>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-10">
              4. I can't activate Martex
            </h1>

            <p className="text-[19px] text-gray-500 mb-2">
              Sapien egestas, congue gestas posuere cubilia congue ipsum mauris
              lectus laoreet gestas neque pulvinar vitae auctor eros dolor
              luctus placerat a magna cursus congue magna nihil mpedit ligula
              congue. Maecenas gravida porttitor nunc, quis vehicula magna
              luctus tempor. Quisque vel laoreet turpis. Viverra augue augue
              eget, dictum tempor diam. Sed pulvinar a consectetur nibh,
              imperdiet varius viverra
            </p>
            <p className="text-[19px] text-gray-500">
              Sagittis congue augue egestas volutpat egestas magna suscipit
              egestas and magna ipsum vitae purus and efficitur ipsum primis in
              cubilia laoreet tempor gravida
            </p>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-10">
              3. How to request a refund?
            </h1>
            <ul className="text-[19px] text-gray-500 list-disc pl-4">
              <li className="mb-3">
                Curabitur ac dapibus libero. Quisque eu congue tristique
              </li>
              <li className="mb-3">
                Congue tristique neque phasellus blandit tristique justo undo
                aliquam aliquam vitae molestie quisque sapien justo, aliquet non
                molestie purus tempor
              </li>
              <li>
                Sagittis congue augue egestas volutpat egestas magna suscipit
                egestas magna ipsum
              </li>
            </ul>
          </div>
        )}

        <div
          onClick={() => setPolicy(!Policy)}
          className="flex justify-between items-center mt-5 border-b border-gray-400 pb-6 text-4xl font-medium text-gray-700"
        >
          <h2 className="">Policy, Safety & Copyright</h2>
          {!Policy ? <IoMdAdd /> : <GoDash />}
        </div>
        {Policy && (
          <div className="mt-10">
            <h1 className="text-3xl font-medium text-gray-700 mb-5">
              1. How much does Martex cost?
            </h1>
            <p className="text-[19px] text-gray-500">
              An augue cubilia laoreet and magna suscipit egestas magna ipsum
              purus ipsum primis and augue ultrice ligula egestas suscipit
              lectus gestas integer congue a lectus porta phasellus neque
              blandit tristique
            </p>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-11">
              2. Do you offer discounts for annual plans?
            </h1>
            <p className="text-[19px] text-gray-500 mb-4">
              Sagittis congue augue egestas volutpat egestas magna suscipit
              egestas and magna ipsum vitae
            </p>
            <p className="text-[19px] text-gray-500">
              Sagittis congue augue egestas volutpat egestas and magna suscipit
              egestas magna ipsum vitae purus congue efficitur ipsum primis in
              cubilia laoreet augue egestas luctus donec and curabitur dapibus
            </p>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-10">
              3. I didn't receive the license key after purchased
            </h1>
            <ul className="text-[19px] text-gray-500 list-disc pl-4">
              <li className="mb-3">
                Curabitur ac dapibus libero. Quisque eu congue tristique neque
                phasellus blandit tristique justo aliquam. Aliquam vitae undo
                molestie nunc. Quisque sapien justo, aliquet non molestie purus
                tempor
              </li>
              <li>
                Sagittis congue augue egestas volutpat egestas magna suscipit
                egestas magna ipsum undo purus vitae efficitur ipsum primis in
                cubilia laoreet augue donec egestas luctus curabitur dapibus
                libero
              </li>
            </ul>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-10">
              4. I can't activate Martex
            </h1>

            <p className="text-[19px] text-gray-500 mb-2">
              Sapien egestas, congue gestas posuere cubilia congue ipsum mauris
              lectus laoreet gestas neque pulvinar vitae auctor eros dolor
              luctus placerat a magna cursus congue magna nihil mpedit ligula
              congue. Maecenas gravida porttitor nunc, quis vehicula magna
              luctus tempor. Quisque vel laoreet turpis. Viverra augue augue
              eget, dictum tempor diam. Sed pulvinar a consectetur nibh,
              imperdiet varius viverra
            </p>
            <p className="text-[19px] text-gray-500">
              Sagittis congue augue egestas volutpat egestas magna suscipit
              egestas and magna ipsum vitae purus and efficitur ipsum primis in
              cubilia laoreet tempor gravida
            </p>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-10">
              3. How to request a refund?
            </h1>
            <ul className="text-[19px] text-gray-500 list-disc pl-4">
              <li className="mb-3">
                Curabitur ac dapibus libero. Quisque eu congue tristique
              </li>
              <li className="mb-3">
                Congue tristique neque phasellus blandit tristique justo undo
                aliquam aliquam vitae molestie quisque sapien justo, aliquet non
                molestie purus tempor
              </li>
              <li>
                Sagittis congue augue egestas volutpat egestas magna suscipit
                egestas magna ipsum
              </li>
            </ul>
          </div>
        )}

        <div
          onClick={() => setQuestions(!Questions)}
          className="flex justify-between items-center mt-5 border-b border-gray-400 pb-6 text-4xl font-medium text-gray-700"
        >
          <h2 className="">Other Questions</h2>
          {!Questions ? <IoMdAdd /> : <GoDash />}
        </div>
        {Questions && (
          <div className="mt-10">
            <h1 className="text-3xl font-medium text-gray-700 mb-5">
              1. How much does Martex cost?
            </h1>
            <p className="text-[19px] text-gray-500">
              An augue cubilia laoreet and magna suscipit egestas magna ipsum
              purus ipsum primis and augue ultrice ligula egestas suscipit
              lectus gestas integer congue a lectus porta phasellus neque
              blandit tristique
            </p>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-11">
              2. Do you offer discounts for annual plans?
            </h1>
            <p className="text-[19px] text-gray-500 mb-4">
              Sagittis congue augue egestas volutpat egestas magna suscipit
              egestas and magna ipsum vitae
            </p>
            <p className="text-[19px] text-gray-500">
              Sagittis congue augue egestas volutpat egestas and magna suscipit
              egestas magna ipsum vitae purus congue efficitur ipsum primis in
              cubilia laoreet augue egestas luctus donec and curabitur dapibus
            </p>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-10">
              3. I didn't receive the license key after purchased
            </h1>
            <ul className="text-[19px] text-gray-500 list-disc pl-4">
              <li className="mb-3">
                Curabitur ac dapibus libero. Quisque eu congue tristique neque
                phasellus blandit tristique justo aliquam. Aliquam vitae undo
                molestie nunc. Quisque sapien justo, aliquet non molestie purus
                tempor
              </li>
              <li>
                Sagittis congue augue egestas volutpat egestas magna suscipit
                egestas magna ipsum undo purus vitae efficitur ipsum primis in
                cubilia laoreet augue donec egestas luctus curabitur dapibus
                libero
              </li>
            </ul>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-10">
              4. I can't activate Martex
            </h1>

            <p className="text-[19px] text-gray-500 mb-2">
              Sapien egestas, congue gestas posuere cubilia congue ipsum mauris
              lectus laoreet gestas neque pulvinar vitae auctor eros dolor
              luctus placerat a magna cursus congue magna nihil mpedit ligula
              congue. Maecenas gravida porttitor nunc, quis vehicula magna
              luctus tempor. Quisque vel laoreet turpis. Viverra augue augue
              eget, dictum tempor diam. Sed pulvinar a consectetur nibh,
              imperdiet varius viverra
            </p>
            <p className="text-[19px] text-gray-500">
              Sagittis congue augue egestas volutpat egestas magna suscipit
              egestas and magna ipsum vitae purus and efficitur ipsum primis in
              cubilia laoreet tempor gravida
            </p>

            <h1 className="text-3xl font-medium text-gray-700 mb-5 mt-10">
              3. How to request a refund?
            </h1>
            <ul className="text-[19px] text-gray-500 list-disc pl-4">
              <li className="mb-3">
                Curabitur ac dapibus libero. Quisque eu congue tristique
              </li>
              <li className="mb-3">
                Congue tristique neque phasellus blandit tristique justo undo
                aliquam aliquam vitae molestie quisque sapien justo, aliquet non
                molestie purus tempor
              </li>
              <li>
                Sagittis congue augue egestas volutpat egestas magna suscipit
                egestas magna ipsum
              </li>
            </ul>
          </div>
        )}
      </div>
      <div className="text-center mt-15">
        <button className="text-[20px] text-gray-500 bg-gray-50 rounded-3xl px-5 py-3 font-medium">
          Have any questions?
          <span className="font-bold text-green-600 border-b-2 border-green-600 hover:text-gray-500 hover:border-gray-500 duration-300">
            Get in Touch
          </span>
        </button>
      </div>
      
      <PageFooter />
    </div>
  );
};

export default QuestionsAnswers;
