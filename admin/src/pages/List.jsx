// import axios from 'axios';
// import React, { useEffect } from 'react'
// import backendUrl from '../utils/backend.js';
// import { toast } from 'react-toastify';
// import { currency } from '../App.jsx';
// import { assets } from '../assets/assets.js';

// const List = ({token}) => {

//   const [list,setList] = useState([]);

//   const fetchList = async () =>{
//     try {
//       const response = await axios.get(`${backendUrl}/api/list`);
//       if(response.data.success){
//         setList(response.data.data);
//       }
//       else{
//         toast.error(response.data.message);
//       }
      
//     } catch (error) {
//       console.log(error);
//       toast.error("Something went wrong");
      
//     }

//   }

//   const removeItem = async(id) => {
//     try {
      
//       const response = await axios.delete(`${backendUrl}/api/list/${id}`,{id},{headers:{token}});
//       if(response.data.success){
//         toast.success(response.data.message);
//         await fetchList();
//       }
//       else{
//         toast.error(response.data.message);
//       }


//     } catch (error) {
//       console.log(error);
//       toast.error("Something went wrong");
      
//     }
//   }


//   useEffect(()=>{
//     fetchList();
//   },[])

//   return (
//     <>
//     <h1 className='text-3xl font-semibold mb-6'>List of Items</h1>
//     <div className='flex flex-col gap-4 '>
//       {/* =================list table title */}
//       <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-200 text-sm  '>
//         <b>Image</b>
//         <b>Name</b>
//         <b>Category</b>
//         <b>Price</b>
//         <b className='text-center'>Action</b>
//       </div>
//       {/* ===== product list */}
//       {
//         list.map((item,index)=>{
//           <div className='grid grid-cols-[1fr_3fr_1fr_] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border text-sm' key={index}>
//             <img className='w-12 border rounded-full' src={item.image[0]} alt="" />
//             <p>{item.name}</p>
//             <p>{item.category}</p>
//             <p>{currency}{item.price}</p>
//             <p className='text-right md:text-center cursor-pointer text-lg'><img onClick={()=>removeItem(item._id)} src={assets.binIcon} alt="" /></p>
//           </div>

//         })
//       }


//     </div>
//     </>
//   )
// }

// export default List
import React, { useEffect, useState } from "react";
import axios from "axios";
import backendUrl from "../utils/backend.js";
import { toast } from "react-toastify";
import { currency } from "../App.jsx";
import { assets } from "../assets/assets.js";

const List = ({ token }) => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch all products
  const fetchList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product/list`);
      if (response.data.success) {
        setList(response.data.products || []);
      } else {
        toast.error(response.data.message || "Failed to fetch product list");
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      toast.error("⚠️ Something went wrong while fetching products!");
    } finally {
      setLoading(false);
    }
  };

  // ❌ Delete a product
  const removeItem = async (id) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this product?"
      );
      if (!confirmDelete) return;

      const response = await axios.delete(
        `${backendUrl}/api/product/remove/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.data.success) {
        toast.success("🗑️ Product deleted successfully!");
        fetchList();
      } else {
        toast.error(response.data.message || "Failed to delete product!");
      }
    } catch (error) {
      console.error("Delete Error:", error);
      if (error.response && error.response.status === 401) {
        toast.error("⚠️ Unauthorized! Please log in again.");
      } else {
        toast.error("⚠️ Failed to delete product!");
      }
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="p-6 md:p-10 bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 min-h-screen transition-all">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        🛍️ Product List
      </h1>

      {loading ? (
        <p className="text-gray-600 text-lg animate-pulse">Loading products...</p>
      ) : list.length === 0 ? (
        <div className="text-center bg-white p-10 rounded-2xl shadow-lg border border-gray-200">
          <img
            src={assets.emptyBox}
            alt="No Products"
            className="mx-auto w-32 mb-4 opacity-80"
          />
          <p className="text-gray-500 text-lg font-medium">
            No products available. Add new products to get started!
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-2xl shadow-lg border border-gray-200 transition-all duration-300">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-3 px-4 bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold text-sm md:text-base rounded-t-2xl">
            <span>Image</span>
            <span>Name</span>
            <span>Category</span>
            <span>Price</span>
            <span className="text-center">Action</span>
          </div>

          {/* Product Rows */}
          {list.map((item, index) => (
  <div
    key={index}
    className="group grid grid-cols-[1fr_3fr_1fr_] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] 
               items-center gap-2 md:gap-4 py-3 px-4 border-b border-gray-200
               hover:bg-gradient-to-r hover:from-purple-50 hover:to-indigo-50
               hover:shadow-md hover:scale-[1.02]
               transition-all duration-300 ease-in-out rounded-xl"
  >
    {/* Image */}
    <div className="flex justify-center md:justify-start">
      <img
        className="w-14 h-14 rounded-xl object-cover border border-gray-300 
                   shadow-sm group-hover:scale-110 transition-transform duration-300"
        src={item.image?.[0] || assets.uploadArea}
        alt={item.name}
      />
    </div>

    {/* Name */}
    <p className="font-semibold text-gray-800 text-sm sm:text-base truncate 
                 group-hover:text-indigo-700 transition-colors duration-300">
      {item.name}
    </p>

    {/* Category */}
    <p className="text-gray-600 text-sm sm:text-base group-hover:text-purple-600 transition-colors duration-300">
      {item.category}
    </p>

    {/* Price */}
    <p className="font-bold text-purple-600 text-sm sm:text-base group-hover:text-indigo-600 transition-colors duration-300">
      {currency}
      {item.price}
    </p>

    {/* Action */}
    <div className="flex justify-center">
      <button
        onClick={() => removeItem(item._id)}
        className="transition-transform transform hover:scale-125 active:scale-95"
      >
        <img
          src={assets.binIcon}
          alt="Delete"
          className="w-7 h-7 hover:brightness-75 hover:drop-shadow-md"
        />
      </button>
    </div>
  </div>
))}

        </div>
      )}

      {/* Footer Note */}
      <p className="mt-6 text-sm text-gray-500 text-center">
        💡 Tip: Hover over rows to highlight. Click 🗑️ to remove products.
      </p>
    </div>
  );
};

export default List;

