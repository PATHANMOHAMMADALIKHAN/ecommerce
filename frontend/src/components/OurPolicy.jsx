import React from 'react';
import { assets } from '../assets/assets';

const OurPolicy = () => {
  return (
    <div className="flex flex-col justify-around gap-8 sm:flex-row sm:gap-4 font-['Outfit']">
      
      {/* Exchange Policy */}
      <div className="p-6 text-center transition-all duration-500 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 bg-gradient-to-br from-[#fdfcfb] to-[#e2d1c3]">
        <img src={assets.exchange_icon} className="w-12 m-auto mb-4" alt="Exchange Icon" />
        <p className="text-lg font-semibold text-[#4B3F72]">Easy Exchange</p>
        <p className="mt-1 text-gray-700">We offer a hassle-free exchange policy for your convenience.</p>
      </div>

      {/* Return Policy */}
      <div className="p-6 text-center transition-all duration-500 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 bg-gradient-to-br from-[#f9f9f9] to-[#d6e6f2]">
        <img src={assets.quality_icon} className="w-12 m-auto mb-4" alt="Return Icon" />
        <p className="text-lg font-semibold text-[#365486]">7 Days Return</p>
        <p className="mt-1 text-gray-700">Enjoy a 7-day free return policy with no hidden conditions.</p>
      </div>

      {/* Support */}
      <div className="p-6 text-center transition-all duration-500 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 bg-gradient-to-br from-[#fdfbfb] to-[#ebedee]">
        <img src={assets.support_img} className="w-12 m-auto mb-4" alt="Support Icon" />
        <p className="text-lg font-semibold text-[#2F4858]">Best Customer Support 🎧</p>
        <p className="mt-1 text-gray-700">Our dedicated team is available 24/7 to assist you anytime.</p>
      </div>

    </div>
  );
};

export default OurPolicy;
