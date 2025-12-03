// // import React,{useContext, useEffect, useState} from 'react'
// // import {ShopContext} from '../context/ShopContext'
// // import { assets } from '../assets/assets';
// // import Title from '../components/Title';
// // import ProductItem from '../components/ProductItem';

// // const Collection = () => {

// //   const { products ,search , showSearch  } = useContext(ShopContext);
// //   const [showFilter,setShowFilter] = useState(false);
// //   const [filterProducts,setFilterProducts] = useState([]);
// //   const [category,setCategory] = useState([]);
// //   const [subCategory,setSubCategory] = useState([]);
// //   const [sortType,setSortType] = useState('relevant')

// //   const toggleCategory = (e) =>{
// //     if (category.includes(e.target.value)) {
// //       setCategory(prev=>prev.filter(item => item !== e.target.value))
// //     }
// //     else{
// //       setCategory(prev=> [...prev,e.target.value])
// //     }
// //   }

// //   const toggleSubCategory = (e)=> {
// //     if (subCategory.includes(e.target.value)) {
// //       setSubCategory(prev=> prev.filter(item => item !== e.target.value))
      
// //     }
// //     else{
// //       setSubCategory(prev => [...prev,e.target.value])
// //     }
// //   }

// //   const applyFilter = () =>{

// //     let productsCopy= products.slice();

// //     if (showSearch && search) {
// //       productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
      
// //     }
    
// //     if (category.length > 0) {
// //      productsCopy =  productsCopy.filter(item => category.includes(item.category));
      
// //     }

// //     if (subCategory.length > 0) {
// //       productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
// //     }

// //     setFilterProducts(productsCopy); 
// //   }

// //   const sortProduct = ()=>{

// //     let fpCopy = filterProducts.slice();

// //     switch (sortType){
// //       case 'low-high':
// //         setFilterProducts(fpCopy.sort((a,b)=>(a.price - b.price)));
// //         break;

// //         case 'high-low':
// //         setFilterProducts(fpCopy.sort((a,b)=>(b.price - a.price)));
// //         break;

// //         default:
// //           applyFilter();
// //           break;
// //     }
// //   }




// //     useEffect(() =>{
// //       applyFilter();
// //     },[category,subCategory,search,showSearch]);


// //     useEffect(()=>{
// //       sortProduct();
// //     },[sortType])

    

// //   return (
// //    <div className='flex flex-col gap-1 pt-10 border-t sm:flex-row sm:gap-10'>

// //       {/* for filters options */}
// //       <div className='min-w-60'>
// //         <p onClick={()=>setShowFilter(!showFilter)} className='flex gap-2 my-2 text-xl cursor-pointer flex-item-center'>Filters
// //           <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
// //         </p>
// //         {/*  category filter */}

// //           <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' :'hidden'}sm:block`}>
// //             <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
// //             <div className='flex flex-col gap-2 text-sm font-light text-gray-700 '>
// //               <p className='flex gap-2'>
// //                 <input className='w-3' type="checkbox"  value={'MEN'} onChange={toggleCategory}/>MEN
// //               </p>

// //               <p className='flex gap-2'>
// //                 <input className='w-3' type="checkbox"  value={'WOMEN'} onChange={toggleCategory}/>WOMEN
// //               </p>

// //               <p className='flex gap-2'>
// //                 <input className='w-3' type="checkbox"  value={'KIDS'} onChange={toggleCategory}/>KIDS
// //               </p>
// //             </div>
// //           </div>

// //           {/* FOR subcategory filters */}

// //             <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' :'hidden'}sm:block`}>
// //             <p className='mb-3 text-sm font-medium'>TYPE</p>
// //             <div className='flex flex-col gap-2 text-sm font-light text-gray-700 '>
// //               <p className='flex gap-2'>
// //                 <input className='w-3' type="checkbox"  value={'TopWear'} onChange={toggleSubCategory}/>TopWear
// //               </p>

// //               <p className='flex gap-2'>
// //                 <input className='w-3' type="checkbox"  value={'BottomWear'} onChange={toggleSubCategory}/>BottomWear
// //               </p>

// //               <p className='flex gap-2'>
// //                 <input className='w-3' type="checkbox"  value={'WinterWear'} onChange={toggleSubCategory}/>WinterWear
// //               </p>
// //             </div>
// //           </div>
// //       </div>

// //       {/* for right side */}
// //       <div className='flex-1 '>

// //         <div className='flex justify-between mb-4 text-base sm:text-2xl'>
// //           <Title text1={'ALL'} text2={' COLLECTIONS'}/>

// //           {/* product sort */}
// //           <select onChange={(e)=>setSortType(e.target.value)} className='px-2 text-sm border border-gray-300'>
// //             <option value="relevant">Sort by: Relevant</option>
// //             <option value="low-high">Sort by: Low to High</option>
// //             <option value="high-low">Sort by: High to Low</option>

// //           </select>

// //         </div>

// //         {/* for mapping products */}

// //         <div className='grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 gap-y-6'>
// //           {
// //             filterProducts.map((item,index)=>(
// //               <ProductItem key={index} name={item.name} id={item._id} price={item.price}image={item.image}/>
// //             ))
// //           }

// //         </div>

// //       </div>


// //    </div>
// //   )
// // }

// // export default Collection



// import React, { useContext, useEffect, useState } from "react";
// import { ShopContext } from "../context/ShopContext";
// import { assets } from "../assets/assets";
// import Title from "../components/Title";
// import ProductItem from "../components/ProductItem";

// const Collection = () => {
//   const { products, search, showSearch, setSearch } = useContext(ShopContext);

//   const [showFilter, setShowFilter] = useState(false);
//   const [filterProducts, setFilterProducts] = useState([]);
//   const [category, setCategory] = useState([]);
//   const [subCategory, setSubCategory] = useState([]);
//   const [sortType, setSortType] = useState("relevant");

//   // Toggle category filter
//   const toggleCategory = (e) => {
//     if (category.includes(e.target.value)) {
//       setCategory((prev) => prev.filter((item) => item !== e.target.value));
//     } else {
//       setCategory((prev) => [...prev, e.target.value]);
//     }
//   };

//   // Toggle subcategory filter
//   const toggleSubCategory = (e) => {
//     if (subCategory.includes(e.target.value)) {
//       setSubCategory((prev) => prev.filter((item) => item !== e.target.value));
//     } else {
//       setSubCategory((prev) => [...prev, e.target.value]);
//     }
//   };

//   // Apply filtering logic
//   const applyFilter = () => {
//     let productsCopy = [...products];

//     // Search filter
//     if (showSearch && search) {
//       productsCopy = productsCopy.filter((item) =>
//         item.name.toLowerCase().includes(search.toLowerCase())
//       );
//     }

//     // Category filter
//     if (category.length > 0) {
//       productsCopy = productsCopy.filter((item) =>
//         category.includes(item.category)
//       );
//     }

//     // Subcategory filter
//     if (subCategory.length > 0) {
//       productsCopy = productsCopy.filter((item) =>
//         subCategory.includes(item.subCategory)
//       );
//     }

//     setFilterProducts(productsCopy);
//   };

//   // Sorting logic
//   const sortProduct = () => {
//     let fpCopy = [...filterProducts];

//     switch (sortType) {
//       case "low-high":
//         setFilterProducts(fpCopy.sort((a, b) => a.price - b.price));
//         break;
//       case "high-low":
//         setFilterProducts(fpCopy.sort((a, b) => b.price - a.price));
//         break;
//       default:
//         applyFilter();
//         break;
//     }
//   };

//   // Reset all filters
//   const resetFilters = () => {
//     setCategory([]);
//     setSubCategory([]);
//     setSortType("relevant");
//     setSearch?.(""); // Clear search from context if available
//   };

//   // Apply filters whenever category, subcategory, or search changes
//   useEffect(() => {
//     applyFilter();
//   }, [category, subCategory, search, showSearch, products]);

//   // Apply sorting whenever sort type changes
//   useEffect(() => {
//     sortProduct();
//   }, [sortType]);

//   const activeFilters = [...category, ...subCategory];

//   return (
//     <div className="flex flex-col gap-1 pt-10 border-t sm:flex-row sm:gap-10">
//       {/* Filters Sidebar */}
//       <div className="min-w-60">
//         <p
//           onClick={() => setShowFilter(!showFilter)}
//           className="flex items-center gap-2 my-2 text-xl cursor-pointer"
//         >
//           Filters
//           <img
//             className={`h-3 sm:hidden transition-transform duration-200 ${
//               showFilter ? "rotate-90" : ""
//             }`}
//             src={assets.dropdown_icon}
//             alt="dropdown"
//           />
//         </p>

//         {/* Category Filter */}
//         <div
//           className={`border border-gray-300 pl-5 py-3 mt-6 ${
//             showFilter ? "" : "hidden"
//           } sm:block`}
//         >
//           <p className="mb-3 text-sm font-medium">CATEGORIES</p>
//           <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
//             {["MEN", "WOMEN", "KIDS"].map((cat) => (
//               <label key={cat} className="flex gap-2">
//                 <input
//                   className="w-3"
//                   type="checkbox"
//                   value={cat}
//                   checked={category.includes(cat)}
//                   onChange={toggleCategory}
//                 />
//                 {cat}
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Subcategory Filter */}
//         <div
//           className={`border border-gray-300 pl-5 py-3 my-5 ${
//             showFilter ? "" : "hidden"
//           } sm:block`}
//         >
//           <p className="mb-3 text-sm font-medium">TYPE</p>
//           <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
//             {["TopWear", "BottomWear", "WinterWear"].map((sub) => (
//               <label key={sub} className="flex gap-2">
//                 <input
//                   className="w-3"
//                   type="checkbox"
//                   value={sub}
//                   checked={subCategory.includes(sub)}
//                   onChange={toggleSubCategory}
//                 />
//                 {sub}
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Reset Filters Button */}
//         <button
//           onClick={resetFilters}
//           className="px-4 py-2 mt-4 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600"
//         >
//           Reset Filters
//         </button>
//       </div>

//       {/* Products Section */}
//       <div className="flex-1">
//         <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
//           <Title text1={"ALL"} text2={" COLLECTIONS"} />

//           {/* Active Filters Pills */}
//           {activeFilters.length > 0 && (
//             <div className="flex flex-wrap gap-2">
//               {activeFilters.map((f, i) => (
//                 <span
//                   key={i}
//                   className="px-2 py-1 text-xs bg-gray-200 rounded-full"
//                 >
//                   {f}
//                 </span>
//               ))}
//             </div>
//           )}

//           {/* Sort Dropdown */}
//           <select
//             value={sortType}
//             onChange={(e) => setSortType(e.target.value)}
//             className="px-2 text-sm border border-gray-300"
//           >
//             <option value="relevant">Sort by: Relevant</option>
//             <option value="low-high">Sort by: Low to High</option>
//             <option value="high-low">Sort by: High to Low</option>
//           </select>
//         </div>

//         {/* Product Grid */}
//         <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 gap-y-6">
//           {filterProducts.map((item) => (
//             <ProductItem
//               key={item._id}
//               name={item.name}
//               id={item._id}
//               price={item.price}
//               image={item.image}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Collection;


// import React, { useContext, useState } from 'react'
// import { ShopContext } from '../context/ShopContext'


// const Collection = () => {

//   const {products} =useContext(ShopContext); 
//   const[showFilter,setShowFilter] = useState(false);



//   return (
//     <div className='flex flex-col gap-1 border-t sm:flex-row sm:gap-10 pt-19'>
//       {/* filter options */}
//       <div className='min-w-60'>
//         <p className='flex items-center gap-2 my-2 text-xl cursor-pointer'>FILTERS</p>
//         {/* category filter */}
//         <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>


//         </div>
//       </div>
      
//     </div>
//   )
// }

// export default Collection

// import React, { useContext, useEffect, useState } from 'react';
// import { ShopContext } from '../context/ShopContext';
// import { assets } from '../assets/assets';
// import Title from '../components/Title';
// import ProductItem from '../components/ProductItem';

// const Collection = () => {
//   const { products, search, showSearch, setSearch } = useContext(ShopContext);

//   const [showFilter, setShowFilter] = useState(false);
//   const [filterProducts, setFilterProducts] = useState([]);
//   const [category, setCategory] = useState([]);
//   const [subCategory, setSubCategory] = useState([]);
//   const [sortType, setSortType] = useState('relevant');

//   const toggleCategory = (e) => {
//     if (category.includes(e.target.value)) {
//       setCategory((prev) => prev.filter((item) => item !== e.target.value));
//     } else {
//       setCategory((prev) => [...prev, e.target.value]);
//     }
//   };

//   const toggleSubCategory = (e) => {
//     if (subCategory.includes(e.target.value)) {
//       setSubCategory((prev) => prev.filter((item) => item !== e.target.value));
//     } else {
//       setSubCategory((prev) => [...prev, e.target.value]);
//     }
//   };

//   const applyFilter = () => {
//     let productsCopy = [...products];

//     if (showSearch && search) {
//       productsCopy = productsCopy.filter((item) =>
//         item.name.toLowerCase().includes(search.toLowerCase())
//       );
//     }

//     if (category.length > 0) {
//       productsCopy = productsCopy.filter((item) =>
//         category.includes(item.category)
//       );
//     }

//     if (subCategory.length > 0) {
//       productsCopy = productsCopy.filter((item) =>
//         subCategory.includes(item.subCategory)
//       );
//     }

//     setFilterProducts(productsCopy);
//   };

//   const sortProduct = () => {
//     let fpCopy = [...filterProducts];

//     switch (sortType) {
//       case 'low-high':
//         setFilterProducts(fpCopy.sort((a, b) => a.price - b.price));
//         break;
//       case 'high-low':
//         setFilterProducts(fpCopy.sort((a, b) => b.price - a.price));
//         break;
//       default:
//         applyFilter();
//         break;
//     }
//   };

//   const resetFilters = () => {
//     setCategory([]);
//     setSubCategory([]);
//     setSortType('relevant');
//     setSearch?.('');
//   };

//   useEffect(() => {
//     applyFilter();
//   }, [category, subCategory, search, showSearch, products]);

//   useEffect(() => {
//     sortProduct();
//   }, [sortType]);

//   const activeFilters = [...category, ...subCategory];

//   return (
//     <div className="flex flex-col gap-1 pt-10 border-t sm:flex-row sm:gap-10">
//       {/* Filters Sidebar */}
//       <div className="min-w-60">
//         <p
//           onClick={() => setShowFilter(!showFilter)}
//           className="flex items-center gap-2 my-2 text-xl cursor-pointer"
//         >
//           Filters
//           <img
//             className={`h-3 sm:hidden transition-transform duration-200 ${
//               showFilter ? 'rotate-90' : ''
//             }`}
//             src={assets.dropdown_icon}
//             alt="dropdown"
//           />
//         </p>

//         {/* Category Filter */}
//         <div
//           className={`border border-gray-300 pl-5 py-3 mt-6 ${
//             showFilter ? '' : 'hidden'
//           } sm:block`}
//         >
//           <p className="mb-3 text-sm font-medium">CATEGORIES</p>
//           <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
//             {['MEN', 'WOMEN', 'KIDS'].map((cat) => (
//               <label key={cat} className="flex gap-2">
//                 <input
//                   className="w-3"
//                   type="checkbox"
//                   value={cat}
//                   checked={category.includes(cat)}
//                   onChange={toggleCategory}
//                 />
//                 {cat}
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Subcategory Filter */}
//         <div
//           className={`border border-gray-300 pl-5 py-3 my-5 ${
//             showFilter ? '' : 'hidden'
//           } sm:block`}
//         >
//           <p className="mb-3 text-sm font-medium">TYPE</p>
//           <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
//             {['TopWear', 'BottomWear', 'WinterWear'].map((sub) => (
//               <label key={sub} className="flex gap-2">
//                 <input
//                   className="w-3"
//                   type="checkbox"
//                   value={sub}
//                   checked={subCategory.includes(sub)}
//                   onChange={toggleSubCategory}
//                 />
//                 {sub}
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Reset Filters Button */}
//         <button
//           onClick={resetFilters}
//           className="px-4 py-2 mt-4 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600"
//         >
//           Reset Filters
//         </button>
//       </div>

//       {/* Products Section */}
//       <div className="flex-1">
//         <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
//           <Title text1={'ALL'} text2={' COLLECTIONS'} />

//           {/* Active Filters Pills */}
//           {activeFilters.length > 0 && (
//             <div className="flex flex-wrap gap-2">
//               {activeFilters.map((f, i) => (
//                 <span
//                   key={i}
//                   className="px-2 py-1 text-xs bg-gray-200 rounded-full"
//                 >
//                   {f}
//                 </span>
//               ))}
//             </div>
//           )}

//           {/* Sort Dropdown */}
//           <select
//             value={sortType}
//             onChange={(e) => setSortType(e.target.value)}
//             className="px-2 text-sm border border-gray-300"
//           >
//             <option value="relevant">Sort by: Relevant</option>
//             <option value="low-high">Sort by: Low to High</option>
//             <option value="high-low">Sort by: High to Low</option>
//           </select>
//         </div>

//         {/* Product Grid */}
//         <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 gap-y-6">
//           {filterProducts.map((item, index) => (
//             <ProductItem
//               key={item._id || index}
//               name={item.name}
//               id={item._id}
//               price={item.price}
//               image={item.image}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Collection;


//  good

// import React, { useContext, useEffect, useState } from 'react';
// import { ShopContext } from '../context/ShopContext';
// import { assets } from '../assets/assets';
// import Title from '../components/Title';
// import ProductItem from '../components/ProductItem';

// const Collection = () => {
//   const { products, search, showSearch, setSearch } = useContext(ShopContext);

//   const [showFilter, setShowFilter] = useState(false);
//   const [filterProducts, setFilterProducts] = useState([]);
//   const [category, setCategory] = useState([]);
//   const [subCategory, setSubCategory] = useState([]);
//   const [sortType, setSortType] = useState('relevant');

//   const toggleCategory = (e) => {
//     if (category.includes(e.target.value)) {
//       setCategory((prev) => prev.filter((item) => item !== e.target.value));
//     } else {
//       setCategory((prev) => [...prev, e.target.value]);
//     }
//   };

//   const toggleSubCategory = (e) => {
//     if (subCategory.includes(e.target.value)) {
//       setSubCategory((prev) => prev.filter((item) => item !== e.target.value));
//     } else {
//       setSubCategory((prev) => [...prev, e.target.value]);
//     }
//   };

//   const applyFilter = () => {
//     let productsCopy = [...products];
//     console.log('Initial products count:', productsCopy.length);

//     if (showSearch && search) {
//       productsCopy = productsCopy.filter((item) =>
//         item.name.toLowerCase().includes(search.toLowerCase())
//       );
//       console.log('After search filter count:', productsCopy.length);
//     }

//     if (category.length > 0) {
//       productsCopy = productsCopy.filter((item) => {
//         const match = category.some(
//           (cat) => cat.toLowerCase() === (item.category || '').toLowerCase()
//         );
//         if (!match) {
//           console.log(
//             `Filtered out by category: ${item.name} with category ${item.category}`
//           );
//         }
//         return match;
//       });
//       console.log('After category filter count:', productsCopy.length);
//     }

//     if (subCategory.length > 0) {
//       productsCopy = productsCopy.filter((item) => {
//         const match = subCategory.some(
//           (sub) => sub.toLowerCase() === (item.subCategory || '').toLowerCase()
//         );
//         if (!match) {
//           console.log(
//             `Filtered out by subCategory: ${item.name} with subCategory ${item.subCategory}`
//           );
//         }
//         return match;
//       });
//       console.log('After subCategory filter count:', productsCopy.length);
//     }

//     setFilterProducts(productsCopy);
//   };

//   const sortProduct = () => {
//     let fpCopy = [...filterProducts];

//     switch (sortType) {
//       case 'low-high':
//         setFilterProducts(fpCopy.sort((a, b) => a.price - b.price));
//         break;
//       case 'high-low':
//         setFilterProducts(fpCopy.sort((a, b) => b.price - a.price));
//         break;
//       default:
//         applyFilter();
//         break;
//     }
//   };

//   const resetFilters = () => {
//     setCategory([]);
//     setSubCategory([]);
//     setSortType('relevant');
//     setSearch('');
//   };

//   useEffect(() => {
//     applyFilter();
//   }, [category, subCategory, search, showSearch, products]);

//   useEffect(() => {
//     sortProduct();
//   }, [sortType]);

//   const activeFilters = [...category, ...subCategory];

//   return (
//     <div className="flex flex-col gap-1 pt-10 border-t sm:flex-row sm:gap-10">
//       {/* Filters Sidebar */}
//       <div className="min-w-60">
//         <p
//           onClick={() => setShowFilter(!showFilter)}
//           className="flex items-center gap-2 my-2 text-xl cursor-pointer"
//         >
//           Filters
//           <img
//             className={`h-3 sm:hidden transition-transform duration-200 ${
//               showFilter ? 'rotate-90' : ''
//             }`}
//             src={assets.dropdown_icon}
//             alt="dropdown"
//           />
//         </p>

//         {/* Category Filter */}
//         <div
//           className={`border border-gray-300 pl-5 py-3 mt-6 ${
//             showFilter ? '' : 'hidden'
//           } sm:block`}
//         >
//           <p className="mb-3 text-sm font-medium">CATEGORIES</p>
//           <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
//             {['MEN', 'WOMEN', 'KIDS'].map((cat) => (
//               <label key={cat} className="flex gap-2">
//                 <input
//                   className="w-3"
//                   type="checkbox"
//                   value={cat}
//                   checked={category.includes(cat)}
//                   onChange={toggleCategory}
//                 />
//                 {cat}
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Subcategory Filter */}
//         <div
//           className={`border border-gray-300 pl-5 py-3 my-5 ${
//             showFilter ? '' : 'hidden'
//           } sm:block`}
//         >
//           <p className="mb-3 text-sm font-medium">TYPE</p>
//           <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
//             {['TopWear', 'BottomWear', 'WinterWear'].map((sub) => (
//               <label key={sub} className="flex gap-2">
//                 <input
//                   className="w-3"
//                   type="checkbox"
//                   value={sub}
//                   checked={subCategory.includes(sub)}
//                   onChange={toggleSubCategory}
//                 />
//                 {sub}
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Reset Filters Button */}
//         <button
//           onClick={resetFilters}
//           className="px-4 py-2 mt-4 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600"
//         >
//           Reset Filters
//         </button>
//       </div>

//       {/* Products Section */}
//       <div className="flex-1">
//         <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
//           <Title text1={'ALL'} text2={' COLLECTIONS'} />

//           {/* Active Filters Pills */}
//           {activeFilters.length > 0 && (
//             <div className="flex flex-wrap gap-2">
//               {activeFilters.map((f, i) => (
//                 <span
//                   key={i}
//                   className="px-2 py-1 text-xs bg-gray-200 rounded-full"
//                 >
//                   {f}
//                 </span>
//               ))}
//             </div>
//           )}

//           {/* Sort Dropdown */}
//           <select
//             value={sortType}
//             onChange={(e) => setSortType(e.target.value)}
//             className="px-2 text-sm border border-gray-300"
//           >
//             <option value="relevant">Sort by: Relevant</option>
//             <option value="low-high">Sort by: Low to High</option>
//             <option value="high-low">Sort by: High to Low</option>
//           </select>
//         </div>

//         {/* Product Grid */}
//         <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 gap-y-6">
//           {filterProducts.length > 0 ? (
//             filterProducts.map((item, index) => (
//               <ProductItem
//                 key={item._id || index}
//                 name={item.name}
//                 id={item._id}
//                 price={item.price}
//                 image={item.image}
//               />
//             ))
//           ) : (
//             <p className="text-center text-gray-500 col-span-full">
//               No products found matching the filters.
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Collection;


//  try


// import React, { useContext, useEffect, useState } from 'react';
// import { ShopContext } from '../context/ShopContext';
// import { assets } from '../assets/assets';
// import Title from '../components/Title';
// import ProductItem from '../components/ProductItem';

// const Collection = () => {
//   const { products, search, showSearch, setSearch } = useContext(ShopContext);

//   const [showFilter, setShowFilter] = useState(false);
//   const [filterProducts, setFilterProducts] = useState([]);
//   const [category, setCategory] = useState([]);
//   const [subCategory, setSubCategory] = useState([]);
//   const [sortType, setSortType] = useState('relevant');

//   // Sync filterProducts with products on first load or when products update
//   useEffect(() => {
//     setFilterProducts(products);
//   }, [products]);

//   const toggleCategory = (e) => {
//     if (category.includes(e.target.value)) {
//       setCategory((prev) => prev.filter((item) => item !== e.target.value));
//     } else {
//       setCategory((prev) => [...prev, e.target.value]);
//     }
//   };

//   const toggleSubCategory = (e) => {
//     if (subCategory.includes(e.target.value)) {
//       setSubCategory((prev) => prev.filter((item) => item !== e.target.value));
//     } else {
//       setSubCategory((prev) => [...prev, e.target.value]);
//     }
//   };

//   const applyFilter = () => {
//     let productsCopy = [...products];
//     console.log('Initial products count:', productsCopy.length);

//     if (showSearch && search) {
//       productsCopy = productsCopy.filter((item) =>
//         item.name.toLowerCase().includes(search.toLowerCase())
//       );
//       console.log('After search filter count:', productsCopy.length);
//     }

//     if (category.length > 0) {
//       productsCopy = productsCopy.filter((item) => {
//         const match = category.some(
//           (cat) => cat.toLowerCase() === (item.category || '').toLowerCase()
//         );
//         if (!match) {
//           console.log(
//             `Filtered out by category: ${item.name} with category ${item.category}`
//           );
//         }
//         return match;
//       });
//       console.log('After category filter count:', productsCopy.length);
//     }

//     if (subCategory.length > 0) {
//       productsCopy = productsCopy.filter((item) => {
//         const match = subCategory.some(
//           (sub) => sub.toLowerCase() === (item.subCategory || '').toLowerCase()
//         );
//         if (!match) {
//           console.log(
//             `Filtered out by subCategory: ${item.name} with subCategory ${item.subCategory}`
//           );
//         }
//         return match;
//       });
//       console.log('After subCategory filter count:', productsCopy.length);
//     }

//     setFilterProducts(productsCopy);
//   };

//   const sortProduct = () => {
//     let fpCopy = [...filterProducts];

//     switch (sortType) {
//       case 'low-high':
//         setFilterProducts(fpCopy.sort((a, b) => a.price - b.price));
//         break;
//       case 'high-low':
//         setFilterProducts(fpCopy.sort((a, b) => b.price - a.price));
//         break;
//       default:
//         applyFilter();
//         break;
//     }
//   };

//   const resetFilters = () => {
//     setCategory([]);
//     setSubCategory([]);
//     setSortType('relevant');
//     setSearch('');
//   };

//   useEffect(() => {
//     applyFilter();
//   }, [category, subCategory, search, showSearch, products]);

//   useEffect(() => {
//     sortProduct();
//   }, [sortType]);

//   const activeFilters = [...category, ...subCategory];

//   return (
//     <div className="flex flex-col gap-1 pt-10 border-t sm:flex-row sm:gap-10">
//       {/* Filters Sidebar */}
//       <div className="min-w-60">
//         <p
//           onClick={() => setShowFilter(!showFilter)}
//           className="flex items-center gap-2 my-2 text-xl cursor-pointer"
//         >
//           Filters
//           <img
//             className={`h-3 sm:hidden transition-transform duration-200 ${
//               showFilter ? 'rotate-90' : ''
//             }`}
//             src={assets.dropdown_icon}
//             alt="dropdown"
//           />
//         </p>

//         {/* Category Filter */}
//         <div
//           className={`border border-gray-300 pl-5 py-3 mt-6 ${
//             showFilter ? '' : 'hidden'
//           } sm:block`}
//         >
//           <p className="mb-3 text-sm font-medium">CATEGORIES</p>
//           <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
//             {['MEN', 'WOMEN', 'KIDS'].map((cat) => (
//               <label key={cat} className="flex gap-2">
//                 <input
//                   className="w-3"
//                   type="checkbox"
//                   value={cat}
//                   checked={category.includes(cat)}
//                   onChange={toggleCategory}
//                 />
//                 {cat}
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Subcategory Filter */}
//         <div
//           className={`border border-gray-300 pl-5 py-3 my-5 ${
//             showFilter ? '' : 'hidden'
//           } sm:block`}
//         >
//           <p className="mb-3 text-sm font-medium">TYPE</p>
//           <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
//             {['TopWear', 'BottomWear', 'WinterWear'].map((sub) => (
//               <label key={sub} className="flex gap-2">
//                 <input
//                   className="w-3"
//                   type="checkbox"
//                   value={sub}
//                   checked={subCategory.includes(sub)}
//                   onChange={toggleSubCategory}
//                 />
//                 {sub}
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Reset Filters Button */}
//         <button
//           onClick={resetFilters}
//           className="px-4 py-2 mt-4 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600"
//         >
//           Reset Filters
//         </button>
//       </div>

//       {/* Products Section */}
//       <div className="flex-1">
//         <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
//           <Title text1={'ALL'} text2={' COLLECTIONS'} />

//           {/* Active Filters Pills */}
//           {activeFilters.length > 0 && (
//             <div className="flex flex-wrap gap-2">
//               {activeFilters.map((f, i) => (
//                 <span
//                   key={i}
//                   className="px-2 py-1 text-xs bg-gray-200 rounded-full"
//                 >
//                   {f}
//                 </span>
//               ))}
//             </div>
//           )}

//           {/* Sort Dropdown */}
//           <select
//   value={sortType}
//   onChange={(e) => setSortType(e.target.value)}
//   className="
//     block w-full max-w-xs
//     sm:max-w-[200px]
//     px-4
//     py-2
//     text-sm
//     font-medium
//     text-gray-700
//     bg-white
//     border
//     border-gray-300
//     rounded-md
//     shadow-sm
//     focus:outline-none
//     focus:ring-2
//     focus:ring-indigo-500
//     focus:border-indigo-500
//     transition
//     duration-150 ease-in-out
//   "
// >
//   <option value="relevant">Sort by: Relevant</option>
//   <option value="low-high">Sort by: Low to High</option>
//   <option value="high-low">Sort by: High to Low</option>
// </select>

//         </div>

//         {/* Product Grid */}
//         <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 gap-y-6">
//           {filterProducts.length > 0 ? (
//             filterProducts.map((item, index) => (
//               <ProductItem
//                 key={item._id || index}
//                 name={item.name}
//                 id={item._id}
//                 price={item.price}
//                 image={item.image}
//               />
//             ))
//           ) : (
//             <p className="text-center text-gray-500 col-span-full">
//               No products found matching the filters.
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Collection;

import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';
import { assets } from '../assets/assets'; // for dropdown icon

const Collection = () => {
  const { products, search, showSearch, setSearch } = useContext(ShopContext);

  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relevant');

  // Sync filterProducts with products on first load or when products update
  useEffect(() => {
    setFilterProducts(products);
  }, [products]);

  const toggleCategory = (e) => {
    const value = e.target.value;
    setCategory((prev) =>
      prev.includes(value) ? prev.filter((c) => c !== value) : [...prev, value]
    );
  };

  const toggleSubCategory = (e) => {
    const value = e.target.value;
    setSubCategory((prev) =>
      prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value]
    );
  };

  const applyFilter = () => {
    let filtered = [...products];

    // Search filter
    if (showSearch && search) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category filter
    if (category.length > 0) {
      filtered = filtered.filter((p) =>
        category.includes((p.category || '').toUpperCase())
      );
    }

    // SubCategory filter
    if (subCategory.length > 0) {
      filtered = filtered.filter((p) =>
        subCategory.includes(p.subCategory || '')
      );
    }

    setFilterProducts(filtered);
  };

  const sortProducts = () => {
    let sorted = [...filterProducts];
    switch (sortType) {
      case 'low-high':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'high-low':
        sorted.sort((a, b) => b.price - a.price);
        break;
      default:
        applyFilter();
        return;
    }
    setFilterProducts(sorted);
  };

  const resetFilters = () => {
    setCategory([]);
    setSubCategory([]);
    setSortType('relevant');
    setSearch('');
  };

  useEffect(() => {
    applyFilter();
  }, [category, subCategory, search, showSearch, products]);

  useEffect(() => {
    sortProducts();
  }, [sortType]);

  const activeFilters = [...category, ...subCategory];

  return (
    <div className="flex flex-col gap-1 pt-10 border-t sm:flex-row sm:gap-10">
      {/* Filters Sidebar */}
      <div className="min-w-60">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="flex items-center gap-2 my-2 text-xl cursor-pointer"
        >
          Filters
          <img
            className={`h-3 sm:hidden transition-transform duration-200 ${
              showFilter ? 'rotate-90' : ''
            }`}
            src={assets.dropdown_icon}
            alt="dropdown"
          />
        </p>

        {/* Category Filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${
            showFilter ? '' : 'hidden'
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            {['MEN', 'WOMEN', 'KIDS'].map((cat) => (
              <label key={cat} className="flex gap-2">
                <input
                  className="w-3"
                  type="checkbox"
                  value={cat}
                  checked={category.includes(cat)}
                  onChange={toggleCategory}
                />
                {cat}
              </label>
            ))}
          </div>
        </div>

        {/* Subcategory Filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 my-5 ${
            showFilter ? '' : 'hidden'
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">TYPE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            {['TopWear', 'BottomWear', 'WinterWear'].map((sub) => (
              <label key={sub} className="flex gap-2">
                <input
                  className="w-3"
                  type="checkbox"
                  value={sub}
                  checked={subCategory.includes(sub)}
                  onChange={toggleSubCategory}
                />
                {sub}
              </label>
            ))}
          </div>
        </div>

        {/* Reset Filters Button */}
        <button
          onClick={resetFilters}
          className="px-4 py-2 mt-4 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600"
        >
          Reset Filters
        </button>
      </div>

      {/* Products Section */}
      <div className="flex-1">
        <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
          <Title text1={'ALL'} text2={' COLLECTIONS'} />

          {/* Active Filters Pills */}
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {activeFilters.map((f, i) => (
                <span key={i} className="px-2 py-1 text-xs bg-gray-200 rounded-full">
                  {f}
                </span>
              ))}
            </div>
          )}

          {/* Sort Dropdown */}
          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            className="block w-full max-w-xs sm:max-w-[200px] px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out"
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 gap-y-6">
          {filterProducts.length > 0 ? (
            filterProducts.map((item, index) => (
              <ProductItem
                key={item._id || index}
                name={item.name}
                id={item._id}
                price={item.price}
                image={item.image}
              />
            ))
          ) : (
            <p className="text-center text-gray-500 col-span-full">
              No products found matching the filters.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Collection;
