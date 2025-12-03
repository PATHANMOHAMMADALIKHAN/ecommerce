import React from "react";
import { assets } from "../assets/assets";
import { FaFacebookF, FaInstagram, FaTwitter, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-4 text-gray-300 shadow-lg bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-2xl font-outfit">
      {/* Main Footer */}
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 py-14 px-6 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
        
        {/* Brand Info */}
        <div>
          <img src={assets.logo} className="w-32 mb-5 bg-white" alt="Forever Logo" />
          <p className="leading-relaxed text-gray-400">
            Forever is your premium fashion destination. We bring you
            high-quality, stylish clothing that speaks your personality.  
            Comfort meets style — shop with confidence.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-5">
            <a href="#" className="p-2 transition-all duration-300 bg-gray-700 rounded-full hover:bg-purple-500">
              <FaFacebookF />
            </a>
            <a href="#" className="p-2 transition-all duration-300 bg-gray-700 rounded-full hover:bg-pink-500">
              <FaInstagram />
            </a>
            <a href="#" className="p-2 transition-all duration-300 bg-gray-700 rounded-full hover:bg-blue-500">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Company Links */}
        <div>
          <p className="mb-5 text-xl font-semibold text-white">COMPANY</p>
          <ul className="flex flex-col gap-2">
            {["Home", "About Us", "Delivery", "Privacy Policy"].map((link, index) => (
              <li
                key={index}
                className="transition-colors duration-300 cursor-pointer hover:text-purple-400"
              >
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <p className="mb-5 text-xl font-semibold text-white">Get In Touch</p>
          <ul className="flex flex-col gap-3">
            <li className="flex items-center gap-2 transition-colors duration-300 hover:text-purple-400">
              <FaPhoneAlt /> +91 7013131897
            </li>
            <li className="flex items-center gap-2 transition-colors duration-300 hover:text-purple-400">
              <FaEnvelope /> pathan1508@gmail.com
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="py-5 text-sm text-center text-gray-400 border-t border-gray-700">
        © 2025 Forever.com — All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
