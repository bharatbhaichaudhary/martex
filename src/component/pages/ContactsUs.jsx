import React, { useState } from "react";
import Navbar from "../Navbar";
import PageFooter from "../PageFooter";

import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import { useStore } from "../../Stores/color.store";
import api from "../../utils/api";

function ContactsUs() {
  const { darkMode, color } = useStore();
  const [topic, setTopic] = useState("General Inquiry");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleTopicChange = (event) => {
    setTopic(event.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg("");

    if (!name || !email || !message) {
      setStatusMsg("Please fill in all fields.");
      setIsSuccess(false);
      return;
    }

    try {
      await api.post("/contacts", {
        topic,
        name,
        email,
        message,
      });

      setIsSuccess(true);
      setStatusMsg("Thank you! Your message has been sent successfully.");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      setIsSuccess(false);
      setStatusMsg("Failed to send message. Please try again later.");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="w-[60%] mx-auto pt-20">
        <h1 className="text-6xl font-bold text-gray-700 text-center pt-10">
          Questions? Let's Talk
        </h1>
        <p className="text-[20px] font-medium text-gray-500 text-center pt-10">
          Want to learn more about Martex, get a quote, or speak with an expert?
          Let us know what you are looking for and we’ll get back to you right
          away
        </p>

        <div className="mt-10">
          {statusMsg && (
            <div
              className={`mb-6 p-4 rounded-lg text-sm font-semibold text-center ${
                isSuccess ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }`}
            >
              {statusMsg}
            </div>
          )}

          <div>
            <label className="block mb-2 font-semibold text-[21px] text-gray-700 mt-5">
              This question is about:
            </label>
            <p className="text-[18px] my-3">
              Choose a topic, so we know who to send your request to:
            </p>
            <FormControl sx={{ m: 0, minWidth: 756 }}>
              <InputLabel id="topic-select-label">Topic</InputLabel>
              <Select
                labelId="topic-select-label"
                id="topic-select"
                value={topic}
                label="Topic"
                onChange={handleTopicChange}
              >
                <MenuItem value="General Inquiry">General Inquiry</MenuItem>
                <MenuItem value="Technical Support">Technical Support</MenuItem>
                <MenuItem value="Sales/Pricing">Sales/Pricing</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </Select>
            </FormControl>
          </div>

          <form onSubmit={handleSubmit} className="mt-3 w-full">
            <label className="block mb-2 font-semibold text-[21px] text-gray-700 mt-5">
              Your Name:
            </label>
            <p className="text-[18px] my-3">Please enter your real name:</p>
            <TextField
              fullWidth
              label="Your Name*"
              value={name}
              onChange={(e) => setName(e.target.value)}
              id="fullWidth-name"
            />

            <label className="block mb-2 font-semibold text-[21px] text-gray-700 mt-5">
              Your Email Address:
            </label>
            <p className="text-[18px] my-3">
              Please carefully check your email address for accuracy
            </p>
            <TextField
              fullWidth
              label="Email Address*"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              id="fullWidth-email"
            />

            <label className="block mb-2 font-semibold text-[21px] text-gray-700 mt-5">
              Explain your question in details:
            </label>
            <p className="text-sm text-gray-500 mb-3">
              Your OS version, Martex version & build, steps you did. Be VERY
              precise!
            </p>
            <TextField
              multiline
              rows={6}
              placeholder="I have a problem with..."
              variant="outlined"
              fullWidth
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button
              type="submit"
              style={{ background: color }}
              className="duration-300 mt-10 text-white px-10 py-3 text-[18px] font-semibold rounded hover:brightness-110"
            >
              Submit Request
            </button>
          </form>
          <p className="mt-10 text-[16px] text-gray-600">
            We are committed to your privacy. Martex uses the information you
            provide us to contact you about our relevant content, products, and
            services. You may unsubscribe from these communications at any time.
            For more information, check out our
            <a
              href="#"
              className="text-[18px] font-semibold border-b-2 ml-1 hover:border-0 duration-70"
            >
              Privacy Policy.
            </a>
          </p>
        </div>
      </div>
      <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
      <div className=" w-[87%] mx-auto">
        <div className="flex items-center mt-10 py-8 justify-between">
          <h3 className="text-[42px] font-medium w-130 text-gray-700">
            Stay up to date with our news, ideas and updates
          </h3>
          <div>
            <input
              type="email"
              placeholder="Your email address"
              className="text-[18px] border border-gray-200 py-3 px-5 rounded mr-5 w-72 focus:outline-none"
            />
            <button style={{background:color}}  className="text-[18px] border py-3 px-5 rounded font-medium text-white  hover:text-gray-100">
              subscribe Now
            </button>
          </div>
        </div>
      </div>
      <div class="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
      <PageFooter />
    </div>
  );
}

export default ContactsUs;
