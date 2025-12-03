// import React from 'react'
// import { NavLink } from 'react-router-dom'
// import { assets } from '../assets/assets'

// const Sidebar = () => {
//   return (
//     <div className='w-[18%] mi-h-screen border-r-2'>
//         <div className='flex flex-col g-4 pt-6 pl-[20%] text-[15px]'>

//             <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l' to="/add">
//                 <img className='w-5 h-5' src={assets.addIcon} alt="" />
//                 <p className='hidden md:block'>ADD ITEMS</p>
//             </NavLink>

//             <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l' to="/list-items">
//                 <img className='w-5 h-5' src={assets.orderIcon} alt="" />
//                 <p className='hidden md:block'>LIST ITEMS</p>
//             </NavLink>

//             <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l' to="/orders">
//                 <img className='w-5 h-5' src={assets.addIcon} alt="" />
//                 <p className='hidden md:block'>ORDERS</p>
//             </NavLink>
//         </div>
//     </div>
//   )
// }

import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets.js";

const Sidebar = () => {
  const navItems = [
    { name: "Add Items", path: "/add", icon: assets.addIcon },
    { name: "List Items", path: "/list-items", icon: assets.orderIcon },
    { name: "Orders", path: "/orders", icon: assets.parcelIcon },
  ];

  return (
    <aside
      className="w-[18%] min-h-screen bg-gradient-to-b from-orange-50 via-pink-100 to-yellow-50
                 shadow-lg text-gray-800 font-sans flex flex-col items-center py-6
                 max-lg:w-[10%] max-md:w-[14%] max-sm:w-[18%]"
    >
      <nav className="flex flex-col gap-4 w-full px-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300
              ${isActive
                ? "bg-white text-purple-600 font-semibold shadow-md"
                : "hover:bg-white hover:text-purple-600 hover:shadow-md"
              }`
            }
          >
            {/* Sidebar Icon */}
            <img
              className="w-6 h-6 mx-auto lg:mx-0"
              src={item.icon}
              alt={item.name}
            />

            {/* Sidebar Text — hidden on medium & smaller screens */}
            <span
              className="hidden lg:inline text-sm tracking-wide whitespace-nowrap"
            >
              {item.name}
            </span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;



