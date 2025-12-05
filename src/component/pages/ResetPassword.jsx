import React, { useState } from "react";

function ResetPassowrd() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError("This field is required.");
      return;
    }
    setError("");
    // ✅ Here you can call your API to send reset link
    console.log("Password reset link sent to:", email);
  };
  return (

    <div className="flex flex-col gap-10 justify-center items-center min-h-screen bg-gray-100">
      <img
          className=" w-52 mx-auto"
          src="https://martex-tailwindcss.ibthemespro.com/images/logo-blue.png"
          alt=""
        />
      <div className="bg-white shadow-lg rounded-2xl px-13 py-8 w-[480px] mt-2">
        <h2 className="text-[35px] font-bold text-center text-gray-800">
          Forgot your password?
        </h2>
        <p className="text-gray-600 text-center mt-3 text-[18px]">
          Enter your email address, if an account exists we‘ll send you a link
          to reset your password.
        </p>

        <form onSubmit={handleSubmit} className="mt-6">
          <input
            type="email"
            placeholder="example@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

          <button
            type="submit"
            className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg shadow transition duration-200"
          >
            Reset My Password
          </button>
        </form>

        <div className="text-center mt-4">
          <a href="#" className="text-sm text-blue-600 hover:underline">
            Never mind, I remembered!
          </a>
        </div>
      </div>
    </div>
  );
}

export default ResetPassowrd;
