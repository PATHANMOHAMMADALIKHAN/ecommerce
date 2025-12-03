// import React, { useContext, useEffect, useState } from 'react'
// import { ShopContext } from '../context/ShopContext'
// import { assets } from '../assets/assets';
// import { useLocation } from 'react-router-dom';

// const SearchBar = () => {

//     const {search,setSearch,showSearch,setShowSearch} = useContext(ShopContext);
//     const [visible,setVisible] = useState(false);
//     const location = useLocation();

//     useEffect(()=>{{
//        if (location.pathname.includes('collection')  ) {
//             setVisible(true);
//        }
//        else{
//         setVisible(false);
//        }
//     },[location]})

//   return showSearch && visible ?  (
//     <div className='text-center border-t border-b bg-gray-50'>
//         <div className='inline-flex items-center justify-center w-3/4 px-5 py-2 mx-3 my-5 border border-gray-400 rounded-full sm:w-1/2'>
//             <input value={search} onChange={(e)=>setSearch(e.target.value)} className='flex-1 text-sm outline-none bg-inherit' type="text" placeholder='Search' />
//             <img className='w-4' src={assets.search_icon} alt="" />
//         </div>
//       <img onClick={()=> setShowSearch(false)} className='inline w-3 cursor-pointer' src={assets.cross_icon} alt="" />
//     </div>
//   ) : null
// }

// export default SearchBar;


// import React, { useContext, useEffect, useState } from 'react'
// import { ShopContext } from '../context/ShopContext'
// import { assets } from '../assets/assets';
// import { useLocation } from 'react-router-dom';

// const SearchBar = () => {
//   const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
//   const [visible, setVisible] = useState(false);
//   const location = useLocation();

//   useEffect(() => {
//     if (location.pathname.includes('collection')) {
//       setVisible(true);
//     } else {
//       setVisible(false);
//     }
//   }, [location]);

//   return showSearch && visible ? (
//     <div className="sticky top-0 z-40 flex flex-col items-center justify-center py-4 border-b border-gray-200 shadow-sm bg-white/70 backdrop-blur-md animate-fadeIn">
//       <div className="flex items-center w-11/12 px-5 py-2 transition-all duration-300 border border-gray-300 rounded-full shadow-sm sm:w-1/2 bg-white/90 focus-within:shadow-md">
//         <input
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="flex-1 text-sm tracking-wide text-gray-700 placeholder-gray-400 bg-transparent outline-none"
//           type="text"
//           placeholder="Search for premium products..."
//         />
//         <img
//           className="w-4 transition duration-200 cursor-pointer opacity-70 hover:opacity-100"
//           src={assets.search_icon}
//           alt="Search"
//         />
//       </div>
//       <img
//         onClick={() => setShowSearch(false)}
//         className="w-4 mt-3 transition duration-200 cursor-pointer opacity-60 hover:opacity-100"
//         src={assets.cross_icon}
//         alt="Close"
//       />
//     </div>
//   ) : null;
// };

// export default SearchBar;


import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import { useLocation } from 'react-router-dom';

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes('collection')) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location]);

  if (!showSearch || !visible) return null;

  return (
    <div className="sticky top-0 z-40 flex flex-col items-center justify-center py-4 border-b border-gray-200 shadow-sm bg-white/70 backdrop-blur-md animate-fadeIn">
      <div className="flex items-center w-11/12 px-5 py-2 transition-all duration-300 border border-gray-300 rounded-full shadow-sm sm:w-1/2 bg-white/90 focus-within:shadow-md">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 text-sm tracking-wide text-gray-700 placeholder-gray-400 bg-transparent outline-none"
          type="text"
          placeholder="Search for premium products..."
        />
        <img
          className="w-4 transition duration-200 cursor-pointer opacity-70 hover:opacity-100"
          src={assets.search_icon}
          alt="Search"
        />
      </div>
      <img
        onClick={() => setShowSearch(false)}
        className="w-4 mt-3 transition duration-200 cursor-pointer opacity-60 hover:opacity-100"
        src={assets.cross_icon}
        alt="Close"
      />
    </div>
  );
};

export default SearchBar;
