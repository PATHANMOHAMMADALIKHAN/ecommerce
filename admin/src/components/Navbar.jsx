import React from "react";
import { assets } from "../assets/assets.js";

const Navbar = ({ onLogout }) => {
  return (
    <header className="flex items-center justify-between py-3 px-6 sm:px-10 bg-gradient-to-r from-blue-200 via-purple-100 to-pink-200 shadow-lg">
      {/* Logo */}
      <img
        className="w-[max(10%,80px)]"
        src={assets.logo}
        alt="Admin Logo"
      />

      {/* Logout Button */}
      <button
        onClick={onLogout}
        className="bg-white text-purple-600 font-semibold px-5 py-2 sm:px-7 sm:py-2 rounded-full shadow-md hover:bg-purple-100 hover:text-purple-700 hover:shadow-lg transition-all duration-300"
      >
        Log Out
      </button>
    </header>
  );
};

export default Navbar;
