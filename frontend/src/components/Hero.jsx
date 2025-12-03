// import React from 'react'
// import {assets} from '../assets/assets'

// const Hero = () => {
//   return (
//     <div className='flex flex-col border border-gray-400 sm:flex-row'>
//         {/* hero left */}

//         <div className='flex items-center justify-center w-full py-10 sm:w-1/2 sm:py-0 '>
//         <div className='text-[#414141]'>
//             <div className='flex items-center gap-2'>
//                 <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p>
//                 <p className='text-sm font-medium md:text-base'>OUR BESTSELLER</p>

//             </div>
//             <h1 className='text-3xl leading-relaxed prata-regular sm:py-3 lg:text-5xl '>Latest Arrivals</h1>
            
//             <div className='flex items-center gap-2'>
//                 <p className='text-sm font-semibold md:text-base'>SHOP NOW</p>
//                 <p className='w-8 md:w-11 h-[1px] bg-[#414141]'></p>
//             </div>

//         </div>


//         </div>

//         {/* hero right side */}

//         <img className='w-full sm:w-1/2' src={assets.hero_img} alt="" />
      
//     </div>
//   )
// }

// export default Hero


import React from 'react';
import { assets } from '../assets/assets';

const Hero = () => {
  return (
    <div className="flex flex-col overflow-hidden border border-gray-200 sm:flex-row bg-gradient-to-r from-indigo-50 to-white">
      {/* Hero Left */}
      <div
        className="flex items-center justify-center w-full py-12 sm:w-1/2 sm:py-0"
        data-aos="fade-right"
        data-aos-offset="200"
        data-aos-delay="150"
        data-aos-duration="1500"
        data-aos-easing="ease-out-cubic"
        data-aos-once="true"
      >
        <div className="px-6 text-gray-800 sm:px-10">
          {/* Bestseller Tag */}
          <div className="flex items-center gap-2 mb-2">
            <p className="w-8 md:w-11 h-[2px] bg-indigo-600"></p>
            <p className="text-sm font-semibold tracking-wide text-indigo-600 md:text-base">
              OUR BESTSELLER
            </p>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold leading-relaxed transition-all duration-500 prata-regular sm:py-3 lg:text-5xl hover:text-indigo-700">
            Latest Arrivals
          </h1>

          {/* Shop Now */}
          <div className="flex items-center gap-3 mt-4 cursor-pointer group">
            <p className="text-sm font-semibold text-indigo-600 transition-colors duration-300 md:text-base group-hover:underline">
              SHOP NOW
            </p>
            <p className="w-8 md:w-11 h-[1px] bg-indigo-600 group-hover:w-16 transition-all duration-300"></p>
          </div>
        </div>
      </div>

      {/* Hero Right */}
      <div
        className="relative sm:w-1/2"
        data-aos="fade-left"
        data-aos-offset="200"
        data-aos-delay="300"
        data-aos-duration="1500"
        data-aos-easing="ease-out-cubic"
        data-aos-once="false"
      >
        <img
          className="object-cover w-full h-full transition-transform duration-700 ease-in-out hover:scale-105"
          src={assets.hero_img}
          alt="Hero"
        />
        {/* Optional gradient overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/10 to-transparent"></div>
      </div>
    </div>
  );
};

export default Hero;


