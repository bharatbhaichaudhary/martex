import { useEffect, useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../Stores/color.store";
import { useAuthStore } from "../Stores/authStore";

const Navbar = () => {
  const navigate = useNavigate();
  const { color } = useStore();
  const { user, isAuthenticated, logout } = useAuthStore();

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const singInNavLink = () => {
    navigate("/singIn");
  };

  const LogNavLink = () => {
    navigate("/login");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-md text-black py-3"
            : "bg-transparent shadow-none py-6 "
        }`}
      >
        <div className="flex justify-between w-[87%] mx-auto items-center">
          <div>
            <Link to="/">
              <img className="w-40 " src="/public/logo-blue.png" alt="Martex logo" />
            </Link>
          </div>

          <div className="flex gap-10 items-center ml-15 text-[20px] font-medium text-gray-700">
            <Link to="/">Home</Link>
            <div className="group relative">
              <span className="flex gap-1 items-center cursor-pointer">
                Company <IoMdArrowDropdown />
              </span>
              <div className="w-50 absolute bg-blue-400 hidden rounded-lg shadow-md px-8 py-8 text-white group-hover:flex flex-col gap-4 z-10 top-full left-0">
                <Link to="/about-us">About Us</Link>
                <Link to="/careers">Careers</Link>
                <Link to="/pricing">Pricing</Link>
                <Link to="/blogs">Our Blog</Link>
                <Link to="/contacts-us">Contact Us</Link>
              </div>
            </div>
            <Link to="/pricing">Pricing</Link>
            <Link to="/faq">FAQs</Link>
            {isAuthenticated && user?.role === "admin" && (
              <Link to="/admin" className="text-purple-600 font-bold border-b-2 border-purple-600">
                Dashboard
              </Link>
            )}
          </div>
          <div className="flex items-center">
            {isAuthenticated ? (
              <>
                <span className="text-[16px] text-gray-500 mr-4 font-semibold">
                  Hello, {user.name}
                </span>
                <button
                  style={{ background: color }}
                  className="py-[5px] px-5 text-white text-[18px] rounded-[6px]"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  className="text-[20px] font-medium mr-5 px-[10px] py-[5px] border-none text-gray-700"
                  onClick={LogNavLink}
                >
                  Sign in
                </button>
                <button
                  style={{ background: color }}
                  className="py-[5px] px-5 text-white text-[18px] rounded-[6px]"
                  onClick={singInNavLink}
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

