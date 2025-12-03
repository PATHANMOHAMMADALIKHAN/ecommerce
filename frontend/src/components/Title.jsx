import React from 'react';

const Title = ({ 
  text1, 
  text2, 
  color1 = 'text-gray-500', 
  color2 = 'text-gray-700' 
}) => {
  return (
    <div className="inline-flex items-center gap-2 mb-3 animate-fadeIn">
      <p className={`${color1} text-xl sm:text-2xl md:text-3xl font-semibold`}>
        {text1}
        <span className={`${color2} font-bold`}>{text2}</span>
      </p>
      <p className="w-8 sm:w-12 h-[1px] sm:h-[2px] bg-gray-700 hover:bg-indigo-700 transition-all duration-300 hover:w-16"></p>
    </div>
  );
};

export default Title;
