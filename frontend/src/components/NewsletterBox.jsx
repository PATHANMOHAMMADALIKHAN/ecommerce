import React from "react";

const onSubmitHandler = (event) => {
  event.preventDefault();
};

const NewsletterBox = () => {
  return (
    <div className="px-4 py-12 mt-10 text-center text-gray-800 shadow-xl rounded-2xl bg-gradient-to-r from-[#fdfbfb] via-[#ebedee] to-[#dfe9f3] hover:from-[#f9f9f9] hover:to-[#e0f7ff] transition-all duration-500">
      {/* Heading */}
      <p className="text-3xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent">
        Subscribe & Get 25% OFF 🎉
      </p>
      <p className="mt-3 text-gray-600">
        Join our newsletter for <span className="font-semibold text-purple-600">exclusive deals</span>, updates & special offers.
      </p>

      {/* Form */}
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col items-center gap-3 mx-auto mt-6 overflow-hidden bg-white rounded-full shadow-lg sm:flex-row sm:w-2/3 lg:w-1/2"
      >
        <input
          className="flex-1 px-5 py-3 text-gray-700 rounded-full outline-none placeholder-gray-400 focus:ring-2 focus:ring-purple-500"
          type="email"
          placeholder="Enter your email"
          required
        />
        <button
          type="submit"
          className="px-8 py-3 text-sm font-bold text-white transition-all duration-500 rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 hover:from-red-500 hover:via-pink-500 hover:to-purple-600 hover:scale-105 shadow-md"
        >
          SUBSCRIBE 🚀
        </button>
      </form>

      {/* Bonus text */}
      <p className="mt-4 text-sm text-gray-500">
        No spam, unsubscribe anytime ❤️
      </p>
    </div>
  );
};

export default NewsletterBox;
