import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";
import {
  MapPin,
  Phone,
  Mail,
  Briefcase,
  ShoppingBag,
  Star,
  ShieldCheck,
  Truck,
  Headphones,
} from "lucide-react";

const Contact = () => {
  return (
    <div>
      {/* Page Title */}
      <div className="pt-10 text-2xl text-center border-t">
        <Title text1={"CONTACT"} text2={"US"} />
      </div>

      {/* Contact Section */}
      <div className="flex flex-col justify-center gap-10 my-10 md:flex-row mb-28">
        <img
          src={assets.contact_img}
          className="w-full md:max-w-[480px] rounded-lg shadow-lg hover:shadow-2xl transition duration-500"
          alt="Contact"
        />
        <div className="flex flex-col items-start justify-center gap-6">
          <p className="text-xl font-semibold text-gray-700">Our Store</p>
          <p className="text-gray-500">
            23-3-275 Abdul Kalam 4 Avenue <br />
            Monsoon Nagar, Nellore, India.
          </p>
          <p className="text-gray-500">
            Tel: 7013131897 <br /> Email: pathan@gmail.com
          </p>
          <p className="text-xl font-semibold text-gray-700">
            Careers at Forever
          </p>
          <p className="text-gray-500">
            Learn more about our teams and job openings.
          </p>
          <button className="px-8 py-3 font-medium transition-all duration-300 border border-blue-600 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:scale-105 shadow-md hover:shadow-lg">
            Explore Jobs
          </button>
        </div>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 gap-6 mb-20 sm:grid-cols-2 lg:grid-cols-4">
        {/* Address Card */}
        <div className="flex flex-col items-center p-6 text-center transition duration-500 bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg rounded-2xl hover:scale-105 hover:shadow-2xl hover:from-blue-100 hover:to-blue-200">
          <MapPin className="w-10 h-10 mb-3 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-800">Visit Us</h3>
          <p className="mt-2 text-gray-600">
            23-3-275 Abdul Kalam 4 Avenue, <br /> Nellore, India
          </p>
        </div>

        {/* Phone Card */}
        <div className="flex flex-col items-center p-6 text-center transition duration-500 bg-gradient-to-br from-green-50 to-green-100 shadow-lg rounded-2xl hover:scale-105 hover:shadow-2xl hover:from-green-100 hover:to-green-200">
          <Phone className="w-10 h-10 mb-3 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-800">Call Us</h3>
          <p className="mt-2 text-gray-600">+91 70131 31897</p>
        </div>

        {/* Email Card */}
        <div className="flex flex-col items-center p-6 text-center transition duration-500 bg-gradient-to-br from-red-50 to-pink-100 shadow-lg rounded-2xl hover:scale-105 hover:shadow-2xl hover:from-red-100 hover:to-pink-200">
          <Mail className="w-10 h-10 mb-3 text-red-600" />
          <h3 className="text-lg font-semibold text-gray-800">Email Us</h3>
          <p className="mt-2 text-gray-600">pathan@gmail.com</p>
        </div>

        {/* Careers Card */}
        <div className="flex flex-col items-center p-6 text-center transition duration-500 bg-gradient-to-br from-purple-50 to-purple-100 shadow-lg rounded-2xl hover:scale-105 hover:shadow-2xl hover:from-purple-100 hover:to-purple-200">
          <Briefcase className="w-10 h-10 mb-3 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-800">Work With Us</h3>
          <p className="mt-2 text-gray-600">
            Explore exciting career opportunities and grow with us.
          </p>
          <button className="px-6 py-2 mt-3 text-white transition-all bg-gradient-to-r from-purple-500 to-indigo-600 rounded-lg shadow-md hover:scale-105 hover:shadow-lg">
            Apply Now
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="text-xl py-6">
        <Title text1={"OUR"} text2={"FEATURES"} />
      </div>

      <div className="grid gap-8 px-6 sm:grid-cols-2 lg:grid-cols-3 mb-20">
        {/* Card 1 */}
        <div className="group p-6 bg-gradient-to-br from-indigo-50 to-white border rounded-2xl shadow hover:shadow-indigo-200 hover:-translate-y-2 transition-all duration-300">
          <div className="p-3 w-12 h-12 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition">
            <ShoppingBag size={22} />
          </div>
          <h3 className="mt-4 font-semibold text-gray-800">Wide Selection</h3>
          <p className="mt-2 text-gray-600 text-sm">
            From fashion to electronics, explore thousands of products at your
            fingertips.
          </p>
        </div>

        {/* Card 2 */}
        <div className="group p-6 bg-gradient-to-br from-purple-50 to-white border rounded-2xl shadow hover:shadow-purple-200 hover:-translate-y-2 transition-all duration-300">
          <div className="p-3 w-12 h-12 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition">
            <Star size={22} />
          </div>
          <h3 className="mt-4 font-semibold text-gray-800">
            Top-Rated Products
          </h3>
          <p className="mt-2 text-gray-600 text-sm">
            We bring only the best-reviewed items so you can shop with
            confidence.
          </p>
        </div>

        {/* Card 3 */}
        <div className="group p-6 bg-gradient-to-br from-green-50 to-white border rounded-2xl shadow hover:shadow-green-200 hover:-translate-y-2 transition-all duration-300">
          <div className="p-3 w-12 h-12 flex items-center justify-center rounded-full bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white transition">
            <ShieldCheck size={22} />
          </div>
          <h3 className="mt-4 font-semibold text-gray-800">Secure Payments</h3>
          <p className="mt-2 text-gray-600 text-sm">
            Your transactions are always safe with our top-grade security
            systems.
          </p>
        </div>

        {/* Card 4 */}
        <div className="group p-6 bg-gradient-to-br from-yellow-50 to-white border rounded-2xl shadow hover:shadow-yellow-200 hover:-translate-y-2 transition-all duration-300">
          <div className="p-3 w-12 h-12 flex items-center justify-center rounded-full bg-yellow-100 text-yellow-600 group-hover:bg-yellow-600 group-hover:text-white transition">
            <Truck size={22} />
          </div>
          <h3 className="mt-4 font-semibold text-gray-800">Fast Delivery</h3>
          <p className="mt-2 text-gray-600 text-sm">
            Get your orders delivered quickly and reliably right to your
            doorstep.
          </p>
        </div>

        {/* Card 5 */}
        <div className="group p-6 bg-gradient-to-br from-pink-50 to-white border rounded-2xl shadow hover:shadow-pink-200 hover:-translate-y-2 transition-all duration-300">
          <div className="p-3 w-12 h-12 flex items-center justify-center rounded-full bg-pink-100 text-pink-600 group-hover:bg-pink-600 group-hover:text-white transition">
            <Headphones size={22} />
          </div>
          <h3 className="mt-4 font-semibold text-gray-800">
            24/7 Customer Care
          </h3>
          <p className="mt-2 text-gray-600 text-sm">
            We’re always here to help, anytime you need assistance.
          </p>
        </div>
      </div>

      {/* Newsletter Section */}
      <NewsletterBox />
    </div>
  );
};

export default Contact;
