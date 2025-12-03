import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";
import {
  ShoppingBag,
  Star,
  ShieldCheck,
  Truck,
  Headphones,
  ShoppingCart, // ✅ added this
} from "lucide-react";

const About = () => {
  return (
    <div>
      {/* ABOUT US */}
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16 items-center px-4">
        <img
          src={assets.about_img}
          className="w-full md:max-w-[450px] rounded-xl shadow-md"
          alt="About Us"
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            <b className="text-gray-800">Forever</b> was born from a passion for
            innovation and a desire to revolutionize the way people shop online.
            Our journey began with a simple idea: to provide a platform where
            customers can easily discover, explore, and purchase a wide range of
            products from the comfort of their homes.
          </p>
          <p>
            Since our inception, we have worked tirelessly to create a diverse
            selection of high-quality products that cater to every taste and
            preference. From fashion and beauty to electronics and home
            essentials, we offer an extensive collection sourced from trusted
            brands and suppliers.
          </p>
          <b className="text-gray-800 text-lg">Our Mission</b>
          <p>
            Our mission at Forever is to empower customers with choice,
            convenience, and confidence. We are dedicated to providing a
            seamless shopping experience that exceeds expectations—from browsing
            and ordering to delivery and beyond.
          </p>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="text-xl py-4">
        <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-20 px-4 gap-6">
        {/* Quality Assurance */}
        <div className="border border-indigo-200 px-10 md:px-16 py-10 sm:py-16 flex flex-col items-center text-center gap-4 rounded-2xl shadow hover:shadow-xl transition bg-white hover:bg-indigo-50">
          <ShieldCheck className="w-10 h-10 text-indigo-600" />
          <b className="text-lg text-gray-800">Quality Assurance</b>
          <p className="text-gray-600">
            We carefully select and inspect every product to ensure it meets our
            strict quality standards.
          </p>
        </div>

        {/* Convenience */}
        <div className="border border-green-200 px-10 md:px-16 py-10 sm:py-16 flex flex-col items-center text-center gap-4 rounded-2xl shadow hover:shadow-xl transition bg-white hover:bg-green-50">
          <ShoppingCart className="w-10 h-10 text-green-600" />
          <b className="text-lg text-gray-800">Convenience</b>
          <p className="text-gray-600">
            With our user-friendly platform and hassle-free process, shopping
            has never been easier.
          </p>
        </div>

        {/* Exceptional Support */}
        <div className="border border-pink-200 px-10 md:px-16 py-10 sm:py-16 flex flex-col items-center text-center gap-4 rounded-2xl shadow hover:shadow-xl transition bg-white hover:bg-pink-50">
          <Headphones className="w-10 h-10 text-pink-600" />
          <b className="text-lg text-gray-800">Exceptional Support</b>
          <p className="text-gray-600">
            Our dedicated team is here to help you at every step, ensuring your
            satisfaction is always the priority.
          </p>
        </div>
      </div>

      {/* FEATURE CARDS */}
      <div className="text-xl py-6">
        <Title text1={"OUR"} text2={"FEATURES"} />
      </div>

      <div className="grid gap-8 px-6 sm:grid-cols-2 lg:grid-cols-3 mb-20">
        {/* Card 1 */}
        <div className="group p-6 bg-gradient-to-br from-indigo-50 to-white border rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
          <div className="p-3 w-12 h-12 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 group-hover:scale-110 transition">
            <ShoppingBag size={22} />
          </div>
          <h3 className="mt-4 font-semibold text-gray-800">Wide Selection</h3>
          <p className="mt-2 text-gray-600 text-sm">
            From fashion to electronics, explore thousands of products at your
            fingertips.
          </p>
        </div>

        {/* Card 2 */}
        <div className="group p-6 bg-gradient-to-br from-purple-50 to-white border rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
          <div className="p-3 w-12 h-12 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 group-hover:scale-110 transition">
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
        <div className="group p-6 bg-gradient-to-br from-green-50 to-white border rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
          <div className="p-3 w-12 h-12 flex items-center justify-center rounded-full bg-green-100 text-green-600 group-hover:scale-110 transition">
            <ShieldCheck size={22} />
          </div>
          <h3 className="mt-4 font-semibold text-gray-800">Secure Payments</h3>
          <p className="mt-2 text-gray-600 text-sm">
            Your transactions are always safe with our top-grade security
            systems.
          </p>
        </div>

        {/* Card 4 */}
        <div className="group p-6 bg-gradient-to-br from-yellow-50 to-white border rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
          <div className="p-3 w-12 h-12 flex items-center justify-center rounded-full bg-yellow-100 text-yellow-600 group-hover:scale-110 transition">
            <Truck size={22} />
          </div>
          <h3 className="mt-4 font-semibold text-gray-800">Fast Delivery</h3>
          <p className="mt-2 text-gray-600 text-sm">
            Get your orders delivered quickly and reliably right to your
            doorstep.
          </p>
        </div>

        {/* Card 5 */}
        <div className="group p-6 bg-gradient-to-br from-pink-50 to-white border rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
          <div className="p-3 w-12 h-12 flex items-center justify-center rounded-full bg-pink-100 text-pink-600 group-hover:scale-110 transition">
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

      {/* Newsletter */}
      <NewsletterBox />
    </div>
  );
};

export default About;
