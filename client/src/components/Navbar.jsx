import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "/logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b text-black border-gray-300 bg-[#F9D6B4] transition-all sticky top-0 z-50">
      <Link to="/" className="flex items-center space-x-2">
        <img src={logo} alt="Shuttle Pool Logo" className="h-10 w-auto" />
      </Link>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <Link to="/products" className="hover:text-orange-600 transition">
          Products
        </Link>
        <Link to="/about" className="hover:text-orange-600 transition">
          About
        </Link>

        <div className="hidden lg:flex items-center text-sm gap-2 border border-black px-3 rounded-full">
          <input
            className="py-1.5 w-full bg-transparent outline-none placeholder-black"
            type="text"
            placeholder="Search products"
          />
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.836 10.615 15 14.695"
              stroke="#000"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              clipRule="evenodd"
              d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783"
              stroke="#000"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="relative cursor-pointer">
          <svg
            width="18"
            height="18"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0"
              stroke="#000"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <button className="absolute -top-2 -right-3 text-xs text-white bg-black w-[18px] h-[18px] rounded-full">
            3
          </button>
        </div>

        <button className="cursor-pointer px-8 py-2 bg-black hover:bg-gray-800 transition text-white rounded-full">
          Login
        </button>
      </div>

      <button
        onClick={() => setOpen(!open)}
        aria-label="Menu"
        className="sm:hidden"
      >
        {open ? (
          // Close Icon
          <svg
            width="21"
            height="21"
            viewBox="0 0 21 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 1l19 19M20 1L1 20"
              stroke="#426287"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          // Menu Icon
          <svg
            width="21"
            height="15"
            viewBox="0 0 21 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="21" height="1.5" rx=".75" fill="#426287" />
            <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
            <rect
              x="6"
              y="13"
              width="15"
              height="1.5"
              rx=".75"
              fill="#426287"
            />
          </svg>
        )}
      </button>

      {/* Mobile Menu */}
      <div
        className={`${
          open ? "flex" : "hidden"
        } absolute top-[65px] left-0 w-full bg-[#F9D6B4] border-t border-gray-300 shadow-lg py-6 flex-col items-start gap-2 px-6 text-base sm:hidden`}
      >
        <Link
          to="/products"
          className="w-full py-2 hover:text-orange-600 transition font-medium"
          onClick={() => setOpen(false)}
        >
          Products
        </Link>
        <Link
          to="/about"
          className="w-full py-2 hover:text-orange-600 transition font-medium"
          onClick={() => setOpen(false)}
        >
          About
        </Link>

        {/* Mobile Login Button */}
        <button
          className="w-full cursor-pointer px-8 py-3 bg-black hover:bg-gray-800 transition text-white rounded-full font-medium"
          onClick={() => setOpen(false)}
        >
          Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
