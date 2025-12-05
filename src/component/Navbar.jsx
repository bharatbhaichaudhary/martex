import { useEffect, useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../Stores/color.store";

const Navbar = () => {
  const navigate = useNavigate();
  const { color } = useStore();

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

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-md text-black py-3"
            : "bg-transparent shadow-none py-6 "
        }`}
      >
        <div className="flex justify-between w-[87%] mx-auto">
          <div>
            <img className="w-40 " src="/public/logo-blue.png" alt="" />
          </div>

          <div className="flex gap-10 items-center ml-15 text-[20px] font-medium text-gray-700">
            <div className="group ">
              <Link className="flex gap-1 items-center">
                Company <IoMdArrowDropdown />
              </Link>
              <div className="w-50  absolute bg-blue-400  hidden rounded-lg shadow-md px-8 py-8 text-white  group-hover:flex justify-between z-10 ">
                <div className="flex flex-col text-[20px] gap-4 font-medium">
                  <Link to="/about-us">About Us</Link>
                  <Link to="/careers">
                    Careers
                    <span
                      className={`ml-3 bg-green-500 text-white px-2 w-[8px] rounded-full`}
                    >
                      4
                    </span>
                  </Link>
                  <Link to="/pricing">Pricing</Link>
                  <Link to="/blogs">Uur Blog</Link>
                  <Link to="/contacts-us">Contact Us</Link>
                </div>
              </div>
            </div>
            <Link>Case Studies</Link>
            <Link>Pricing</Link>
            <Link>FAQs</Link>
          </div>
          <div>
            <button
              className=" text-[20px] font-medium mr-5 px-[10px] py-[5px] border-none"
              onClick={LogNavLink}
            >
              Sing in
            </button>
            <button
              style={{ background: color }}
              className="py-[5px] px-5 text-white bg-[#fc0e52] text-[18px] rounded-[6px]"
              onClick={singInNavLink}
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
