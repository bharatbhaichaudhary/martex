import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../Stores/authStore";

function SingUp() {
  const navigate = useNavigate();
  const { login, isLoading, error: authError, clearError } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [validationError, setValidationError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError("");
    clearError();

    if (!email || !password) {
      setValidationError("Please enter email and password.");
      return;
    }

    const result = await login(email, password);
    if (result.success) {
      if (result.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    }
  };

  return (
    <div className=" flex items-center justify-center bg-gray-100 p-4 min-h-screen">
      <div className="w-[83%] bg-white rounded-2xl shadow-lg grid md:grid-cols-2 overflow-hidden">
        {/* Left Side - Form */}
        <div className="bg-[url(https://media.gettyimages.com/id/1497285758/vector/abstract-dark-blue-blurred-defocused-gradient-background.jpg?s=612x612&w=0&k=20&c=plb7TnTUcvdHj0LV3IS19dSR8nynG7GtvPamXxjcKzk=)] bg-cover bg-center text-white px-8 py-15 relative">
          <div className="px-10">
            <div className="mb-10">
              <img className="w-33" src="https://martex-tailwindcss.ibthemespro.com/images/logo-white.png" alt="" />
            </div>
            <h2 className="text-[50px] font-bold mb-4 leading-snug">
              <span className="block">Welcome</span>
              <span>back to Martex</span>
            </h2>
            <p className="text-gray-300 text-center text-[21px] mt-6">
              Integer congue sagittis et velna augue egestas magna suscipit purus
              aliquam
            </p>
          </div>
          <p className="absolute bottom-15 left-18 text-[17px] text-white">
            © 2025 Martex. All Rights Reserved
          </p>
        </div>

        {/* Right Side - Banner */}
        <div className="py-15 px-15 flex flex-col justify-center">
          <button className="w-full flex items-center justify-center border border-[#90A4AE] rounded-lg py-2 mb-6 hover:bg-gray-50">
            <img
              src="https://www.svgrepo.com/show/355037/google.svg"
              alt="google"
              className="w-5 mr-2"
            />
            Sign In with Google
          </button>

          <div className="flex items-center mb-6">
            <hr className="flex-grow border-gray-300" />
            <span className="px-2 text-gray-500 text-sm">
              Or, log in with your email
            </span>
            <hr className="flex-grow border-gray-300" />
          </div>

          {(validationError || authError) && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm font-medium">
              {validationError || authError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <input
                type="email"
                placeholder="example@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full bg-[#ECEFF1] rounded-lg px-3 py-4 font-normal text-[20px] outline-none focus:ring-1 focus:ring-[#3D5AFE] text-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full bg-[#ECEFF1] rounded-lg px-3 py-4 font-normal text-[20px] outline-none focus:ring-1 focus:ring-[#3D5AFE] text-black"
              />
            </div>

            <button type="button" className="text-green-500 my-4 block">Forgot your password?</button>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-green-500 text-white rounded-lg hover:bg-green-600 font-semibold disabled:bg-green-300"
            >
              {isLoading ? "Logging in..." : "Log In"}
            </button>
          </form>

          <p className="mt-6 text-[18px] text-gray-600 text-center">
            Don't have an account?
            <span
              className="text-green-500 cursor-pointer font-medium"
              onClick={() => navigate("/singIn")}
            >
              Sing Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SingUp;
