// import React, { useContext, useState } from 'react';
// import { assets } from '../assets/assets';
// import { Link, NavLink } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';

// const Navbar = () => {
//   const [visible, setVisible] = useState(false);
//   const [showProfile, setShowProfile] = useState(false);
//   const {setShowSearch} = useContext(ShopContext);

//   // Helper to render nav links with active underline
//   const renderNavLink = (to, label) => (
//     <NavLink
//       to={to}
//       className={({ isActive }) =>
//         `flex flex-col items-center gap-1 transition-colors duration-300 ${
//           isActive ? 'text-indigo-600' : 'text-gray-700 hover:text-indigo-500'
//         }`
//       }
//     >
//       {({ isActive }) => (
//         <>
//           <p>{label}</p>
//           <hr
//             className={`w-2/4 border-none h-[2px] bg-indigo-600 ${
//               isActive ? 'block' : 'hidden'
//             }`}
//           />
//         </>
//       )}
//     </NavLink>
//   );

//   return (
//     <div className="flex items-center justify-between px-4 py-5 font-medium bg-white shadow-sm sm:px-8">
//       {/* Logo */}
//       <Link to='/'><img src={assets.logo} className="w-36" alt="Logo" /></Link>

//       {/* Desktop menu */}
//       <ul className="hidden gap-6 text-sm sm:flex">
//         {renderNavLink('/', 'Home')}
//         {renderNavLink('/collection', 'Collection')}
//         {renderNavLink('/about', 'About')}
//         {renderNavLink('/contact', 'Contact')}
//       </ul>

//       {/* Right icons */}
//       <div className="flex items-center gap-6">
//         {/* Search */}
//         <img
//         onClick={()=>setShowSearch(true)}
//           src={assets.search_icon}
//           className="w-5 transition-transform cursor-pointer hover:scale-110"
//           alt="Search"
//         />

//         {/* Profile Dropdown */}
//         <div className="relative">
//           <img
//             src={assets.profile_icon}
//             className="w-5 transition-transform cursor-pointer hover:scale-110"
//             alt="Profile"
//             onClick={() => setShowProfile(!showProfile)}
//           />
//           {showProfile && (
//             <div className="absolute right-0 w-40 mt-3 bg-white border rounded shadow-lg animate-fadeIn">
//               <div className="flex flex-col gap-2 px-5 py-3 text-gray-600">
//                 <p className="transition-colors cursor-pointer hover:text-indigo-500">
//                   My Profile
//                 </p>
//                 <p className="transition-colors cursor-pointer hover:text-indigo-500">
//                   Orders
//                 </p>
//                 <p className="transition-colors cursor-pointer hover:text-red-500">
//                   Logout
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Cart */}
//         <Link to="/cart" className="relative">
//           <img
//             src={assets.cart_icon}
//             className="w-5 transition-transform min-w-5 hover:scale-110"
//             alt="Cart"
//           />
//           <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-indigo-600 text-white aspect-square rounded-full text-[10px] font-bold shadow">
//             10
//           </p>
//         </Link>

//         {/* Mobile menu icon */}
//         <img
//           onClick={() => setVisible(true)}
//           src={assets.menu_icon}
//           className="w-5 transition-transform cursor-pointer sm:hidden hover:scale-110"
//           alt="Menu"
//         />
//       </div>

//       {/* Sidebar for mobile */}
//       <div
//         className={`fixed top-0 right-0 bottom-0 z-50 bg-white shadow-lg transition-all duration-300 ${
//           visible ? 'w-64' : 'w-0'
//         } overflow-hidden`}
//       >
//         <div className="flex flex-col h-full text-gray-700">
//           <div
//             onClick={() => setVisible(false)}
//             className="flex items-center gap-4 p-4 transition border-b cursor-pointer hover:bg-gray-100"
//           >
//             <img
//               src={assets.dropdown_icon}
//               className="h-4 rotate-180"
//               alt="Back"
//             />
//             <p className="font-medium">Back</p>
//           </div>

//           <NavLink
//             onClick={() => setVisible(false)}
//             className="py-3 pl-6 transition border-b hover:bg-gray-100"
//             to="/"
//           >
//             Home
//           </NavLink>
//           <NavLink
//             onClick={() => setVisible(false)}
//             className="py-3 pl-6 transition border-b hover:bg-gray-100"
//             to="/collection"
//           >
//             Collection
//           </NavLink>
//           <NavLink
//             onClick={() => setVisible(false)}
//             className="py-3 pl-6 transition border-b hover:bg-gray-100"
//             to="/about"
//           >
//             About
//           </NavLink>
//           <NavLink
//             onClick={() => setVisible(false)}
//             className="py-3 pl-6 transition border-b hover:bg-gray-100"
//             to="/contact"
//           >
//             Contact
//           </NavLink>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

// import React, { useContext, useState } from 'react';
// import { assets } from '../assets/assets';
// import { Link, NavLink } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';

// const Navbar = () => {
//   const [visible, setVisible] = useState(false);
//   const [showProfile, setShowProfile] = useState(false);
//   const { setShowSearch, cart } = useContext(ShopContext);

//   const renderNavLink = (to, label) => (
//     <NavLink
//       to={to}
//       className={({ isActive }) =>
//         `relative pb-1 tracking-wide font-medium transition duration-300 group ${
//           isActive
//             ? 'text-indigo-600'
//             : 'text-gray-700 hover:text-indigo-500'
//         }`
//       }
//     >
//       {label}
//       <span
//         className={`absolute left-0 bottom-0 w-full h-[2px] bg-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
//           window.location.pathname === to ? 'scale-x-100' : ''
//         }`}
//       ></span>
//     </NavLink>
//   );

//   return (
//     <div className="sticky top-0 z-50 flex items-center justify-between px-4 py-5 shadow-sm bg-white/90 backdrop-blur-md sm:px-8">
//       {/* Logo */}
//       <Link to="/">
//         <img
//           src={assets.logo}
//           className="transition-transform duration-300 w-36 hover:scale-105"
//           alt="Logo"
//         />
//       </Link>

//       {/* Desktop menu */}
//       <ul className="hidden gap-8 text-sm sm:flex">
//         {renderNavLink('/', 'HOME')}
//         {renderNavLink('/collection', 'COLLECTION')}
//         {renderNavLink('/about', 'ABOUT')}
//         {renderNavLink('/contact', 'CONTACT')}
//       </ul>

//       {/* Right icons */}
//       <div className="flex items-center gap-6">
//         {/* Search */}
//         <button
//           onClick={() => setShowSearch(true)}
//           className="p-2 transition rounded-full hover:bg-gray-100"
//         >
//           <img
//             src={assets.search_icon}
//             className="w-5 transition-transform opacity-70 hover:opacity-100 hover:scale-110"
//             alt="Search"
//           />
//         </button>

//         {/* Profile Dropdown */}
//         <div className="relative">
//           <button
//             className="p-2 transition rounded-full hover:bg-gray-100"
//             onClick={() => setShowProfile((prev) => !prev)}
//           >
//             <img
//               src={assets.profile_icon}
//               className="w-5 transition-transform opacity-70 hover:opacity-100 hover:scale-110"
//               alt="Profile"
//             />
//           </button>
//           {showProfile && (
//             <div className="absolute right-0 mt-3 origin-top-right bg-white border shadow-lg w-44 rounded-xl animate-scaleFade">
//               <div className="flex flex-col gap-3 px-5 py-4 text-sm text-gray-700">
//                 <p className="cursor-pointer hover:text-indigo-500">My Profile</p>
//                 <p className="cursor-pointer hover:text-indigo-500">Orders</p>
//                 <p className="cursor-pointer hover:text-red-500">Logout</p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Cart */}
//         <Link to="/cart" className="relative p-2 transition rounded-full hover:bg-gray-100">
//           <img
//             src={assets.cart_icon}
//             className="w-5 transition-transform opacity-70 hover:opacity-100 hover:scale-110"
//             alt="Cart"
//           />
//           {cart?.length > 0 && (
//             <p className="absolute top-1 right-1 w-4 text-center leading-4 bg-indigo-600 text-white rounded-full text-[10px] font-bold shadow">
//               {cart.length}
//             </p>
//           )}
//         </Link>

//         {/* Mobile menu icon */}
//         <button
//           onClick={() => setVisible(true)}
//           className="p-2 transition rounded-full hover:bg-gray-100 sm:hidden"
//         >
//           <img
//             src={assets.menu_icon}
//             className="w-5 transition-transform opacity-70 hover:opacity-100 hover:scale-110"
//             alt="Menu"
//           />
//         </button>
//       </div>

//       {/* Sidebar for mobile with overlay */}
//       {visible && (
//         <div
//           className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
//           onClick={() => setVisible(false)}
//         ></div>
//       )}
//       <div
//         className={`fixed top-0 right-0 bottom-0 z-50 bg-white shadow-lg transition-transform duration-300 transform ${
//           visible ? 'translate-x-0' : 'translate-x-full'
//         } w-64`}
//       >
//         {/* <div className="flex flex-col h-full">
//           <div
//             onClick={() => setVisible(false)}
//             className="flex items-center gap-4 p-4 border-b cursor-pointer hover:bg-gray-50"
//           >
//             <img src={assets.dropdown_icon} className="h-4 rotate-180" alt="Back" />
//             <p className="font-medium">Back</p>
//           </div>
//           <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border-b hover:bg-gray-50" to="/">Home</NavLink>
//           <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border-b hover:bg-gray-50" to="/collection">Collection</NavLink>
//           <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border-b hover:bg-gray-50" to="/about">About</NavLink>
//           <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border-b hover:bg-gray-50" to="/contact">Contact</NavLink>
//         </div> */}
//       </div>
//     </div>
//   );
// };

// export default Navbar;

// import React, { useContext, useState } from 'react';
// import { assets } from '../assets/assets';
// import { Link, NavLink } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';

// const Navbar = () => {
//   const [showProfile, setShowProfile] = useState(false);
//   const { setShowSearch, cart } = useContext(ShopContext);

//   const renderNavLink = (to, label) => (
//     <NavLink
//       to={to}
//       className={({ isActive }) =>
//         `relative pb-1 tracking-wide font-medium transition duration-300 group ${
//           isActive
//             ? 'text-indigo-600'
//             : 'text-gray-700 hover:text-indigo-500'
//         }`
//       }
//     >
//       {label}
//       <span
//         className={`absolute left-0 bottom-0 w-full h-[2px] bg-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
//           window.location.pathname === to ? 'scale-x-100' : ''
//         }`}
//       ></span>
//     </NavLink>
//   );

//   return (
//     <div className="sticky top-0 z-50 flex items-center justify-between px-4 py-5 shadow-sm bg-white/90 backdrop-blur-md sm:px-8">
//       {/* Logo */}
//       <Link to="/">
//         <img
//           src={assets.logo}
//           className="transition-transform duration-300 w-36 hover:scale-105"
//           alt="Logo"
//         />
//       </Link>

//       {/* Desktop menu */}
//       <ul className="hidden gap-8 text-sm sm:flex">
//         {renderNavLink('/', 'HOME')}
//         {renderNavLink('/collection', 'COLLECTION')}
//         {renderNavLink('/about', 'ABOUT')}
//         {renderNavLink('/contact', 'CONTACT')}
//       </ul>

//       {/* Right icons */}
//       <div className="flex items-center gap-6">
//         {/* Search */}
//         <button
//           onClick={() => setShowSearch(true)}
//           className="p-2 transition rounded-full hover:bg-gray-100"
//         >
//           <img
//             src={assets.search_icon}
//             className="w-5 transition-transform opacity-70 hover:opacity-100 hover:scale-110"
//             alt="Search"
//           />
//         </button>

//         {/* Profile Dropdown */}
//         <div className="relative">
//           <button
//             className="p-2 transition rounded-full hover:bg-gray-100"
//             onClick={() => setShowProfile((prev) => !prev)}
//           >
//             <img
//               src={assets.profile_icon}
//               className="w-5 transition-transform opacity-70 hover:opacity-100 hover:scale-110"
//               alt="Profile"
//             />
//           </button>
//           {showProfile && (
//             <div className="absolute right-0 mt-3 origin-top-right bg-white border shadow-lg w-44 rounded-xl animate-scaleFade">
//               <div className="flex flex-col gap-3 px-5 py-4 text-sm text-gray-700">
//                 <p className="cursor-pointer hover:text-indigo-500">My Profile</p>
//                 <p className="cursor-pointer hover:text-indigo-500">Orders</p>
//                 <p className="cursor-pointer hover:text-red-500">Logout</p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Cart */}
//         <Link to="/cart" className="relative p-2 transition rounded-full hover:bg-gray-100">
//           <img
//             src={assets.cart_icon}
//             className="w-5 transition-transform opacity-70 hover:opacity-100 hover:scale-110"
//             alt="Cart"
//           />
//           {cart?.length > 0 && (
//             <p className="absolute top-1 right-1 w-4 text-center leading-4 bg-indigo-600 text-white rounded-full text-[10px] font-bold shadow">
//               {cart.length}
//             </p>
//           )}
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


// import React, { useContext, useState, useRef, useEffect } from "react";
// import { assets } from "../assets/assets";
// import { Link, NavLink } from "react-router-dom";
// import { ShopContext } from "../context/ShopContext";

// const Navbar = () => {
//   const [showProfile, setShowProfile] = useState(false);
//   const { setShowSearch, getCartCount , navigate, token , setToken , setCartItems } = useContext(ShopContext);
//   const dropdownRef = useRef(null);

//   const logOut = () =>{
//     localStorage.removeItem('token');
//     navigate('/login');
   
//     setToken('');
//     setCartItems({});
//   }

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setShowProfile(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const renderNavLink = (to, label, isLogout = false) => (
//   <NavLink
//     to={to}
//     onClick={() => setShowProfile(false)}
//     className={({ isActive }) =>
//       `relative transition-colors pb-1 ${
//         isLogout
//           ? "hover:text-red-500 text-red-600"
//           : "hover:text-indigo-500 text-gray-700"
//       } ${isActive ? "text-indigo-600 font-semibold after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-indigo-600 after:rounded-full" : ""}`
//     }
//   >
//     {label}
//   </NavLink>
// );


//   return (
//     <div className="sticky top-0 z-50 flex items-center justify-between px-4 py-5 shadow-md bg-white/90 backdrop-blur-md sm:px-8">
//       {/* Logo */}
//       <Link to="/">
//         <img
//           src={assets.logo}
//           className="transition-transform duration-300 w-36 hover:scale-105"
//           alt="Logo"
//         />
//       </Link>

//       {/* Desktop menu */}
//       <ul className="hidden gap-8 text-sm sm:flex">
//         {renderNavLink("/", "HOME")}
//         {renderNavLink("/collection", "COLLECTION")}
//         {renderNavLink("/about", "ABOUT")}
//         {renderNavLink("/contact", "CONTACT")}
//       </ul>

//       {/* Right icons */}
//       <div className="flex items-center gap-6">
//         {/* Search */}
//         <button
//           onClick={() => setShowSearch(true)}
//           className="p-2 transition rounded-full hover:bg-gray-100"
//         >
//           <img
//             src={assets.search_icon}
//             alt="Search"
//             className="w-5 opacity-70 hover:opacity-100 transition-transform duration-200 hover:scale-110"
//           />
//         </button>

//         {/* Profile Dropdown */}
//         <div className="relative" ref={dropdownRef}>
//           <button
//             className="p-2 transition rounded-full hover:bg-gray-100"
//             onClick={() => setShowProfile((prev) => !prev)}
//           >
//             <img
//               src={assets.profile_icon}
//               alt="Profile"
//               className="w-5 opacity-70 hover:opacity-100 transition-transform duration-200 hover:scale-110"
//             />
//           </button>

//           {showProfile && (
//             <div className="absolute right-0 mt-3 origin-top-right bg-white border shadow-lg w-44 rounded-xl animate-scaleFade">
//               <div className="flex flex-col gap-3 px-5 py-4 text-sm">
//                 {renderNavLink("/profile", "My Profile")}
//                 {renderNavLink("/orders", "Orders")}
//                 {renderNavLink("/logout", "Logout", true)}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Cart */}
//         <Link
//           to="/cart"
//           className="relative p-2 transition rounded-full hover:bg-gray-100"
//         >
//           <img
//             src={assets.cart_icon}
//             className="w-5 transition-transform opacity-70 hover:opacity-100 hover:scale-110"
//             alt="Cart"
//           />
//           {getCartCount() > 0 && (
//             <p className="absolute top-0 right-0 w-5 h-5 text-xs font-bold leading-5 text-center text-white bg-indigo-600 rounded-full shadow">
//               {getCartCount()}
//             </p>
//           )}
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

// import React, { useContext, useState, useRef, useEffect } from "react";
// import { assets } from "../assets/assets";
// import { Link, NavLink } from "react-router-dom";
// import { ShopContext } from "../context/ShopContext";

// const Navbar = () => {
//   const [showProfile, setShowProfile] = useState(false);
//   const {
//     setShowSearch,
//     getCartCount,
//     navigate,
//     token,
//     setToken,
//     setCartItems,
//   } = useContext(ShopContext);
//   const dropdownRef = useRef(null);

//   // ✅ Correct logout function
//   const logOut = () => {
//     localStorage.removeItem("token"); // clear token from local storage
//     setToken(""); // reset token state
//     setCartItems({}); // clear cart
//     navigate("/login"); // redirect to login page
//     window.location.reload(); // refresh app state
//   };

//   // ✅ Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setShowProfile(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const renderNavLink = (to, label, isLogout = false) => (
//     <NavLink
//       to={to}
//       onClick={() => setShowProfile(false)}
//       className={({ isActive }) =>
//         `relative transition-colors pb-1 ${
//           isLogout
//             ? "hover:text-red-500 text-red-600"
//             : "hover:text-indigo-500 text-gray-700"
//         } ${
//           isActive
//             ? "text-indigo-600 font-semibold after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-indigo-600 after:rounded-full"
//             : ""
//         }`
//       }
//     >
//       {label}
//     </NavLink>
//   );

//   return (
//     <div className="sticky top-0 z-50 flex items-center justify-between px-4 py-5 shadow-md bg-white/90 backdrop-blur-md sm:px-8">
//       {/* Logo */}
//       <Link to="/">
//         <img
//           src={assets.logo}
//           className="transition-transform duration-300 w-36 hover:scale-105"
//           alt="Logo"
//         />
//       </Link>

//       {/* Desktop menu */}
//       <ul className="hidden gap-8 text-sm sm:flex">
//         {renderNavLink("/", "HOME")}
//         {renderNavLink("/collection", "COLLECTION")}
//         {renderNavLink("/about", "ABOUT")}
//         {renderNavLink("/contact", "CONTACT")}
//       </ul>

//       {/* Right icons */}
//       <div className="flex items-center gap-6">
//         {/* Search */}
//         <button
//           onClick={() => setShowSearch(true)}
//           className="p-2 transition rounded-full hover:bg-gray-100"
//         >
//           <img
//             src={assets.search_icon}
//             alt="Search"
//             className="w-5 opacity-70 hover:opacity-100 transition-transform duration-200 hover:scale-110"
//           />
//         </button>

//         {/* Profile Dropdown */}
//         <div className="relative" ref={dropdownRef}>
//           <button
//             className="p-2 transition rounded-full hover:bg-gray-100"
//             onClick={() => setShowProfile((prev) => !prev)}
//           >
//             <img
//               src={assets.profile_icon}
//               alt="Profile"
//               className="w-5 opacity-70 hover:opacity-100 transition-transform duration-200 hover:scale-110"
//             />
//           </button>

//           {showProfile && (
//             <div className="absolute right-0 mt-3 origin-top-right bg-white border shadow-lg w-44 rounded-xl animate-scaleFade">
//               <div className="flex flex-col gap-3 px-5 py-4 text-sm">
//                 {renderNavLink("/profile", "My Profile")}
//                 {renderNavLink("/orders", "Orders")}

//                 {/* ✅ Logout button (fixed) */}
//                 <button
//                   onClick={logOut}
//                   className="text-red-600 hover:text-red-500 text-left transition-colors"
//                 >
//                   Logout
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Cart */}
//         <Link
//           to="/cart"
//           className="relative p-2 transition rounded-full hover:bg-gray-100"
//         >
//           <img
//             src={assets.cart_icon}
//             className="w-5 transition-transform opacity-70 hover:opacity-100 hover:scale-110"
//             alt="Cart"
//           />
//           {getCartCount() > 0 && (
//             <p className="absolute top-0 right-0 w-5 h-5 text-xs font-bold leading-5 text-center text-white bg-indigo-600 rounded-full shadow">
//               {getCartCount()}
//             </p>
//           )}
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


// import React, { useContext, useState, useRef, useEffect } from "react";
// import { assets } from "../assets/assets";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import { ShopContext } from "../context/ShopContext";

// const Navbar = () => {
//   const [showProfile, setShowProfile] = useState(false);
//   const {
//     setShowSearch,
//     getCartCount,
//     navigate,
//     token,
//     setToken,
//     setCartItems,
//   } = useContext(ShopContext);
//   const dropdownRef = useRef(null);
//   const location = useLocation(); // 👈 to check current route

//   // ✅ Logout function
//   const logOut = () => {
//     localStorage.removeItem("token");
//     setToken("");
//     setCartItems({});
//     setShowProfile(false);
//     navigate("/login");
//   };

//   // ✅ Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setShowProfile(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // ✅ Hide Navbar if user is on Login page OR not logged in
//   if (!token && location.pathname === "/login") {
//     return null;
//   }

//   const renderNavLink = (to, label, isLogout = false) => (
//     <NavLink
//       to={to}
//       onClick={() => setShowProfile(false)}
//       className={({ isActive }) =>
//         `relative transition-colors pb-1 ${
//           isLogout
//             ? "hover:text-red-500 text-red-600"
//             : "hover:text-indigo-500 text-gray-700"
//         } ${
//           isActive
//             ? "text-indigo-600 font-semibold after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-indigo-600 after:rounded-full"
//             : ""
//         }`
//       }
//     >
//       {label}
//     </NavLink>
//   );

//   return (
//     <div className="sticky top-0 z-50 flex items-center justify-between px-4 py-5 shadow-md bg-white/90 backdrop-blur-md sm:px-8">
//       {/* Logo */}
//       <Link to="/">
//         <img
//           src={assets.logo}
//           className="transition-transform duration-300 w-36 hover:scale-105"
//           alt="Logo"
//         />
//       </Link>

//       {/* Desktop menu */}
//       <ul className="hidden gap-8 text-sm sm:flex">
//         {renderNavLink("/", "HOME")}
//         {renderNavLink("/collection", "COLLECTION")}
//         {renderNavLink("/about", "ABOUT")}
//         {renderNavLink("/contact", "CONTACT")}
//       </ul>

//       {/* Right icons */}
//       <div className="flex items-center gap-6">
//         {/* Search */}
//         <button
//           onClick={() => setShowSearch(true)}
//           className="p-2 transition rounded-full hover:bg-gray-100"
//         >
//           <img
//             src={assets.search_icon}
//             alt="Search"
//             className="w-5 opacity-70 hover:opacity-100 transition-transform duration-200 hover:scale-110"
//           />
//         </button>

//         {/* Profile Dropdown */}
//         <div className="relative" ref={dropdownRef}>
//           <button
//             className="p-2 transition rounded-full hover:bg-gray-100"
//             onClick={() => setShowProfile((prev) => !prev)}
//           >
//             <img
//               src={assets.profile_icon}
//               alt="Profile"
//               className="w-5 opacity-70 hover:opacity-100 transition-transform duration-200 hover:scale-110"
//             />
//           </button>

//           {showProfile && (
//             <div className="absolute right-0 mt-3 origin-top-right bg-white border shadow-lg w-44 rounded-xl animate-scaleFade">
//               <div className="flex flex-col gap-3 px-5 py-4 text-sm">
//                 {token ? (
//                   <>
//                     {renderNavLink("/profile", "My Profile")}
//                     {renderNavLink("/orders", "Orders")}
//                     <button
//                       onClick={logOut}
//                       className="text-red-600 hover:text-red-500 text-left transition-colors"
//                     >
//                       Logout
//                     </button>
//                   </>
//                 ) : (
//                   <NavLink
//                     to="/login"
//                     onClick={() => setShowProfile(false)}
//                     className="text-indigo-600 hover:text-indigo-500 transition-colors"
//                   >
//                     Login
//                   </NavLink>
//                 )}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Cart */}
//         <Link
//           to="/cart"
//           className="relative p-2 transition rounded-full hover:bg-gray-100"
//         >
//           <img
//             src={assets.cart_icon}
//             className="w-5 transition-transform opacity-70 hover:opacity-100 hover:scale-110"
//             alt="Cart"
//           />
//           {getCartCount() > 0 && (
//             <p className="absolute top-0 right-0 w-5 h-5 text-xs font-bold leading-5 text-center text-white bg-indigo-600 rounded-full shadow">
//               {getCartCount()}
//             </p>
//           )}
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

// import React, { useContext, useState, useRef, useEffect } from "react";
// import { assets } from "../assets/assets";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import { ShopContext } from "../context/ShopContext";

// const Navbar = () => {
//   const [showProfile, setShowProfile] = useState(false);
//   const {
//     setShowSearch,
//     getCartCount,
//     navigate,
//     token,
//     setToken,
//     setCartItems,
//   } = useContext(ShopContext);
//   const dropdownRef = useRef(null);
//   const location = useLocation();

//   // ✅ Logout function
//   const logOut = () => {
//     localStorage.removeItem("token");
//     setToken(""); // clear token
//     setCartItems({}); // clear cart
//     setShowProfile(false); // close dropdown
//     navigate("/login", { replace: true }); // redirect to login
//   };

//   // ✅ Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setShowProfile(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // ✅ Hide entire Navbar when user is on login page
//   if (location.pathname === "/login") {
//     return null;
//   }

//   const renderNavLink = (to, label, isLogout = false) => (
//     <NavLink
//       to={to}
//       onClick={() => setShowProfile(false)}
//       className={({ isActive }) =>
//         `relative transition-colors pb-1 ${
//           isLogout
//             ? "hover:text-red-500 text-red-600"
//             : "hover:text-indigo-500 text-gray-700"
//         } ${
//           isActive
//             ? "text-indigo-600 font-semibold after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-indigo-600 after:rounded-full"
//             : ""
//         }`
//       }
//     >
//       {label}
//     </NavLink>
//   );

//   return (
//     <div className="sticky top-0 z-50 flex items-center justify-between px-4 py-5 shadow-md bg-white/90 backdrop-blur-md sm:px-8">
//       {/* Logo */}
//       <Link to="/">
//         <img
//           src={assets.logo}
//           className="transition-transform duration-300 w-36 hover:scale-105"
//           alt="Logo"
//         />
//       </Link>

//       {/* Desktop menu */}
//       <ul className="hidden gap-8 text-sm sm:flex">
//         {renderNavLink("/", "HOME")}
//         {renderNavLink("/collection", "COLLECTION")}
//         {renderNavLink("/about", "ABOUT")}
//         {renderNavLink("/contact", "CONTACT")}
//       </ul>

//       {/* Right icons */}
//       <div className="flex items-center gap-6">
//         {/* Search */}
//         <button
//           onClick={() => setShowSearch(true)}
//           className="p-2 transition rounded-full hover:bg-gray-100"
//         >
//           <img
//             src={assets.search_icon}
//             alt="Search"
//             className="w-5 opacity-70 hover:opacity-100 transition-transform duration-200 hover:scale-110"
//           />
//         </button>

//         {/* Profile Dropdown */}
//         <div className="relative" ref={dropdownRef}>
//           <button
//             className="p-2 transition rounded-full hover:bg-gray-100"
//             onClick={() => setShowProfile((prev) => !prev)}
//           >
//             <img
//               src={assets.profile_icon}
//               alt="Profile"
//               className="w-5 opacity-70 hover:opacity-100 transition-transform duration-200 hover:scale-110"
//             />
//           </button>

//           {showProfile && (
//             <div className="absolute right-0 mt-3 origin-top-right bg-white border shadow-lg w-44 rounded-xl animate-scaleFade">
//               <div className="flex flex-col gap-3 px-5 py-4 text-sm">
//                 {token ? (
//                   <>
//                     {renderNavLink("/profile", "My Profile")}
//                     {renderNavLink("/orders", "Orders")}
//                     <button
//                       onClick={logOut}
//                       className="text-red-600 hover:text-red-500 text-left transition-colors"
//                     >
//                       Logout
//                     </button>
//                   </>
//                 ) : (
//                   <NavLink
//                     to="/login"
//                     onClick={() => setShowProfile(false)}
//                     className="text-indigo-600 hover:text-indigo-500 transition-colors"
//                   >
//                     Login
//                   </NavLink>
//                 )}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Cart */}
//         <Link
//           to="/cart"
//           className="relative p-2 transition rounded-full hover:bg-gray-100"
//         >
//           <img
//             src={assets.cart_icon}
//             className="w-5 transition-transform opacity-70 hover:opacity-100 hover:scale-110"
//             alt="Cart"
//           />
//           {getCartCount() > 0 && (
//             <p className="absolute top-0 right-0 w-5 h-5 text-xs font-bold leading-5 text-center text-white bg-indigo-600 rounded-full shadow">
//               {getCartCount()}
//             </p>
//           )}
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

import React, { useContext, useState, useRef, useEffect } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const [showProfile, setShowProfile] = useState(false);
  const {
    setShowSearch,
    getCartCount,
    navigate,
    token,
    setToken,
    setCartItems,
  } = useContext(ShopContext);
  const dropdownRef = useRef(null);
  const location = useLocation();

  // ✅ Logout function (fixed for instant redirect + Navbar hide)
  const logOut = () => {
    localStorage.removeItem("token");
    setToken(""); // clear token
    setCartItems({}); // clear cart
    setShowProfile(false); // close dropdown
    setTimeout(() => navigate("/login", { replace: true }), 0); // redirect to login
  };

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Hide entire Navbar when user is on login page
  if (location.pathname === "/login") {
    return null;
  }

  const renderNavLink = (to, label, isLogout = false) => (
    <NavLink
      to={to}
      onClick={() => setShowProfile(false)}
      className={({ isActive }) =>
        `relative transition-colors pb-1 ${
          isLogout
            ? "hover:text-red-500 text-red-600"
            : "hover:text-indigo-500 text-gray-700"
        } ${
          isActive
            ? "text-indigo-600 font-semibold after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-indigo-600 after:rounded-full"
            : ""
        }`
      }
    >
      {label}
    </NavLink>
  );

  return (
    <div className="sticky top-0 z-50 flex items-center justify-between px-4 py-5 shadow-md bg-white/90 backdrop-blur-md sm:px-8">
      {/* Logo */}
      <Link to="/">
        <img
          src={assets.logo}
          className="transition-transform duration-300 w-36 hover:scale-105"
          alt="Logo"
        />
      </Link>

      {/* Desktop menu */}
      <ul className="hidden gap-8 text-sm sm:flex">
        {renderNavLink("/", "HOME")}
        {renderNavLink("/collection", "COLLECTION")}
        {renderNavLink("/about", "ABOUT")}
        {renderNavLink("/contact", "CONTACT")}
      </ul>

      {/* Right icons */}
      <div className="flex items-center gap-6">
        {/* Search */}
        <button
          onClick={() => setShowSearch(true)}
          className="p-2 transition rounded-full hover:bg-gray-100"
        >
          <img
            src={assets.search_icon}
            alt="Search"
            className="w-5 opacity-70 hover:opacity-100 transition-transform duration-200 hover:scale-110"
          />
        </button>

        {/* Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            className="p-2 transition rounded-full hover:bg-gray-100"
            onClick={() => setShowProfile((prev) => !prev)}
          >
            <img
              src={assets.profile_icon}
              alt="Profile"
              className="w-5 opacity-70 hover:opacity-100 transition-transform duration-200 hover:scale-110"
            />
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-3 origin-top-right bg-white border shadow-lg w-44 rounded-xl animate-scaleFade">
              <div className="flex flex-col gap-3 px-5 py-4 text-sm">
                {token ? (
                  <>
                    {renderNavLink("/profile", "My Profile")}
                    {renderNavLink("/orders", "Orders")}
                    <button
                      onClick={logOut}
                      className="text-red-600 hover:text-red-500 text-left transition-colors"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <NavLink
                    to="/login"
                    onClick={() => setShowProfile(false)}
                    className="text-indigo-600 hover:text-indigo-500 transition-colors"
                  >
                    Login
                  </NavLink>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative p-2 transition rounded-full hover:bg-gray-100"
        >
          <img
            src={assets.cart_icon}
            className="w-5 transition-transform opacity-70 hover:opacity-100 hover:scale-110"
            alt="Cart"
          />
          {getCartCount() > 0 && (
            <p className="absolute top-0 right-0 w-5 h-5 text-xs font-bold leading-5 text-center text-white bg-indigo-600 rounded-full shadow">
              {getCartCount()}
            </p>
          )}
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
