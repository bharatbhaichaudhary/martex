import React, { useState, useEffect } from "react";
import Navbar from "../Navbar";
import { FaFacebookSquare, FaInstagramSquare, FaTwitter } from "react-icons/fa";
import { useStore } from "../../Stores/color.store";
import api from "../../utils/api";

function CareerDetails() {
  const { darkMode, color } = useStore();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // Modal form states
  const [showModal, setShowModal] = useState(false);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitMsg, setSubmitMsg] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const searchParams = new URLSearchParams(window.location.search);
  const id = searchParams.get("id");

  useEffect(() => {
    const fetchJobDetails = async () => {
      if (!id) {
        setErrorMsg("No Job ID provided.");
        setLoading(false);
        return;
      }
      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data);
      } catch (error) {
        setErrorMsg("Failed to load job details.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobDetails();
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    setSubmitMsg("");
    setSubmitLoading(true);

    if (!applicantName || !applicantEmail || !coverLetter) {
      setSubmitMsg("Please fill in all required fields.");
      setSubmitSuccess(false);
      setSubmitLoading(false);
      return;
    }

    try {
      await api.post(`/jobs/${id}/apply`, {
        applicantName,
        applicantEmail,
        coverLetter,
        resumeUrl,
      });

      setSubmitSuccess(true);
      setSubmitMsg("Application submitted successfully! Our team will get back to you soon.");
      setApplicantName("");
      setApplicantEmail("");
      setCoverLetter("");
      setResumeUrl("");
      setTimeout(() => {
        setShowModal(false);
        setSubmitMsg("");
      }, 3000);
    } catch (error) {
      setSubmitSuccess(false);
      setSubmitMsg("Failed to submit application. Please try again.");
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <p className="text-gray-500 text-2xl font-semibold">Loading job details...</p>
        </div>
      </div>
    );
  }

  if (errorMsg || !job) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center text-center p-4">
          <div>
            <p className="text-red-500 text-2xl font-bold mb-4">{errorMsg || "Job not found."}</p>
            <a href="/careers" className="text-blue-500 hover:underline text-lg font-medium">
              Back to Careers
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20 relative">
      <Navbar />
      <div className="w-[73%] mx-auto pt-24">
        <div className="mt-20">
          <span className="text-[20px] uppercase text-purple-600 font-bold">
            {job.category}
          </span>
          <h1 className="mt-5 mb-2 text-[63px] font-bold text-gray-700 leading-tight">
            {job.title}
          </h1>
          <span className="text-[23px] text-gray-500">
            {job.location} ({job.type})
          </span>

          <p className="text-[20px] text-gray-500 mt-13 leading-relaxed">
            {job.description}
          </p>

          <div className="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>

          {job.responsibilities && job.responsibilities.length > 0 && (
            <>
              <h4 className="mt-10 text-3xl font-medium text-gray-700 mb-6">
                Responsibilities
              </h4>
              <ul className="list-disc text-gray-500 mt-2 pl-6 space-y-3 text-[19px]">
                {job.responsibilities.map((resp, index) => (
                  <li key={index} className="leading-relaxed">{resp}</li>
                ))}
              </ul>
              <div className="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
            </>
          )}

          {job.requirements && job.requirements.length > 0 && (
            <>
              <h4 className="mt-10 text-3xl font-medium text-gray-700 mb-6">
                Who we're looking for (Requirements)
              </h4>
              <ul className="list-disc text-gray-500 mt-2 pl-6 space-y-3 text-[19px]">
                {job.requirements.map((req, index) => (
                  <li key={index} className="leading-relaxed">{req}</li>
                ))}
              </ul>
              <div className="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
            </>
          )}

          <h4 className="mt-10 text-3xl font-medium text-gray-700">
            Benefits with you in mind
          </h4>
          <p className="text-[19px] text-gray-500 mt-6 leading-relaxed">
            We value work-life balance and provide a supportive environment for our team members to grow, learn and succeed together. Our package is competitive and tailored to support our people's needs.
          </p>

          <div className="flex flex-wrap px-10 py-6 bg-[#ECEFF1] mt-10 rounded-2xl gap-5">
            <div className="w-[45%]">
              <h4 className="mt-4 text-[22px] font-bold text-gray-700">
                Flexible time off
              </h4>
              <p className="text-[17px] text-gray-500 mt-2">
                We believe in resting and recharging. Enjoy paid holidays and flexible PTO to spend time with family and hobbies.
              </p>
            </div>

            <div className="w-[45%]">
              <h4 className="mt-4 text-[22px] font-bold text-gray-700">
                Healthcare Coverage
              </h4>
              <p className="text-[17px] text-gray-500 mt-2">
                Comprehensive health insurance including medical, dental, and vision coverages for you and your dependents.
              </p>
            </div>

            <div className="w-[45%]">
              <h4 className="mt-4 text-[22px] font-bold text-gray-700">
                The latest hardware
              </h4>
              <p className="text-[17px] text-gray-500 mt-2">
                Get hooked up with high-spec developer laptops, mechanical keyboards, ergonomic chairs, and second monitors.
              </p>
            </div>

            <div className="w-[45%]">
              <h4 className="mt-4 text-[22px] font-bold text-gray-700">
                Professional development
              </h4>
              <p className="text-[17px] text-gray-500 mt-2">
                Annual learning stipends for courses, certifications, conferences, and technical books to grow your skills.
              </p>
            </div>
          </div>

          <div className="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>

          <button
            onClick={() => setShowModal(true)}
            style={{ background: color }}
            className="w-full py-4 rounded my-15 text-white text-[20px] font-bold hover:brightness-110 duration-300 cursor-pointer shadow-lg"
          >
            Apply to this Job!
          </button>

          <img
            className="w-55 mx-auto mb-10"
            src="https://martex-tailwindcss.ibthemespro.com/images/logo-black.png"
            alt="Martex logo"
          />
          <div className="w-full h-[1px] bg-gradient-to-r from-gray-50 via-gray-300 to-gray-50 mt-15"></div>
        </div>
      </div>

      {/* Application Modal Overlay */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm transition-opacity duration-300">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl relative max-h-[90vh] overflow-y-auto text-black">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-3xl font-bold focus:outline-none"
            >
              &times;
            </button>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Apply for Position</h2>
            <p className="text-purple-600 font-semibold mb-6">{job.title} - {job.location}</p>

            {submitMsg && (
              <div
                className={`mb-6 p-4 rounded-lg text-sm font-semibold text-center ${
                  submitSuccess ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                }`}
              >
                {submitMsg}
              </div>
            )}

            <form onSubmit={handleApply} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Your Full Name*</label>
                <input
                  type="text"
                  required
                  placeholder="Jane Doe"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Your Email Address*</label>
                <input
                  type="email"
                  required
                  placeholder="jane.doe@example.com"
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Resume Link or Details</label>
                <input
                  type="url"
                  placeholder="https://drive.google.com/resume-link"
                  value={resumeUrl}
                  onChange={(e) => setResumeUrl(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Cover Letter*</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Explain why you are the best fit for this role..."
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 border border-gray-300 rounded-lg text-gray-700 font-bold hover:bg-gray-50 focus:outline-none"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitLoading}
                  style={{ background: color }}
                  className="flex-1 py-3 text-white font-bold rounded-lg hover:brightness-110 disabled:brightness-90 focus:outline-none"
                >
                  {submitLoading ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="mt-15">
        <div className="container mx-auto flex justify-center space-x-6 text-gray-600 text-[20px]">
          <a href="#" className="hover:text-gray-900 duration-300">About</a>
          <a href="#" className="hover:text-gray-900 duration-300">Blog</a>
          <a href="#" className="hover:text-gray-900 duration-300">Privacy Policy</a>
          <a href="#" className="hover:text-gray-900 duration-300">Cookie Policy</a>
          <a href="#" className="hover:text-gray-900 duration-300">Contact Us</a>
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
