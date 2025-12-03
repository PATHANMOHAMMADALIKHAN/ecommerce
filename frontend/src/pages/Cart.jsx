// // import React, { useContext, useEffect, useState } from 'react'
// // import { ShopContext } from '../context/ShopContext'
// // import Title from '../components/Title';
// // import { assets } from '../assets/assets';
// // import CartTotal from '../components/CartTotal';

// // const Cart = () => {

// //   const {products, currency, cartItems , updateQuantity} = useContext(ShopContext);

// //   const [cartData,setCartData] = useState([])

// //   useEffect(()=>{

// //     const tempData = [];
// //     for(const items in cartItems){
// //       for(const item in cartItems[items]){
// //         if (cartItems[items][item] > 0) {
// //           tempData.push({
// //             _id: items,
// //             size: items,
// //             quantity:cartItems[items][item]
// //           })
// //         }
// //       }
// //     }
// //     setCartData(tempData);

// //   },[cartItems])

// //   return (
// //     <div className='border-t pt-14 '>
// //       <div className='mb-3 text-2xl'>
// //         <Title text1={'YOUR'} text2={'-Cart'}/>

// //       </div>
// //       <div className=''>
// //         {
// //           cartData.map((item,index)=>{

// //             const productData = products.find(()=> productData._id === item._id);
// //             return(
// //               <div key={index} className='py-4 border-b text-gra-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap4'>
// //                 <div className='flex items-start gap-6'>
// //                   <img className='w-16 sm:w-20' src={productData.imag[0]} alt="" />
// //                     <div>
// //                       <p className='text-xs font-medium sm:text-lg'>{productData.name}</p>
// //                       <div className='flex items-center gap-5 mt-2'>
// //                         <p>{currency}{productData.price}</p>
// //                         <p className='px-2 border sm:px-3 sm:py-1 bg-slate-50'>{item.size}</p>
// //                       </div>
// //                     </div>
// //                 </div>
// //                   <input onChange={(e)=> e.target.value === '' || e.target.value === '0' ? null : updateQuantity(item._id,item.size,Number(e.target.value))} type="number" className='px-1 py-1 border max-w-10 sm:max-w-20 sm:px-2' min={1} defaultValue={item.quantity} />
// //                   <img onClick={()=>updateQuantity(item._id,item.size,0)} className='w-4 mr-4 cursor-pointer sm:w-5' src={assets.bin_icon} alt="" />
// //               </div>
// //             )
// //           })
// //         }
// //       </div>

// //       <div className='flex justify-end my-20'>
// //         <div className='w-full sm:w-[450px]'>
// //           <CartTotal/>
// //           <div className='w-full text-end'>
// //             <button>PROCEED TO CHECKOUT</button>

// //           </div>

// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // export default Cart

// import React, { useContext, useEffect, useState } from "react";
// import { ShopContext } from "../context/ShopContext";
// import Title from "../components/Title";
// import { assets } from "../assets/assets";
// import CartTotal from "../components/CartTotal";
// import { toast } from "react-toastify"; // ✅ import toast

// const Cart = () => {
//   const { products, currency, cartItems, updateQuantity, navigate } =
//     useContext(ShopContext);

//   const [cartData, setCartData] = useState([]);

//   useEffect(() => {
//     if (products.length > 0) {
//       const tempData = [];
//       for (const productId in cartItems) {
//         for (const size in cartItems[productId]) {
//           if (cartItems[productId][size] > 0) {
//             tempData.push({
//               _id: productId,
//               size: size,
//               quantity: cartItems[productId][size],
//             });
//           }
//         }
//       }
//       setCartData(tempData);
//     }
//   }, [cartItems, products]);

//   // ✅ Handle product removal with toast
//   const handleRemove = (id, size, name) => {
//     updateQuantity(id, size, 0);
//     toast.error(`${name} removed from cart`, {
//       position: "top-right",
//       autoClose: 2000,
//       theme: "colored",
//     });
//   };

//   return (
//     <div className="border-t pt-14">
//       <div className="mb-3 text-2xl">
//         <Title text1={"YOUR"} text2={"-Cart"} />
//       </div>

//       <div>
//         {cartData.map((item, index) => {
//           const productData = products.find(
//             (product) => product._id === item._id
//           );

//           if (!productData) return null;

//           return (
//             <div
//               key={index}
//               className="py-4 border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4"
//             >
//               <div className="flex items-start gap-6">
//                 <img
//                   className="w-16 sm:w-20 rounded-md shadow-md"
//                   src={productData.image[0]}
//                   alt={productData.name}
//                 />
//                 <div>
//                   <p className="text-xs font-medium sm:text-lg">
//                     {productData.name}
//                   </p>
//                   <div className="flex items-center gap-5 mt-2">
//                     <p className="font-semibold text-gray-800">
//                       {currency}
//                       {productData.price}
//                     </p>
//                     <p className="px-2 border sm:px-3 sm:py-1 bg-slate-50 rounded-md text-sm">
//                       {item.size}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <input
//                 onChange={(e) =>
//                   e.target.value === "" || e.target.value === "0"
//                     ? null
//                     : updateQuantity(
//                         item._id,
//                         item.size,
//                         Number(e.target.value)
//                       )
//                 }
//                 type="number"
//                 className="px-1 py-1 border rounded-md max-w-10 sm:max-w-20 sm:px-2 text-center shadow-sm"
//                 min={1}
//                 defaultValue={item.quantity}
//               />

//               <img
//                 onClick={() =>
//                   handleRemove(item._id, item.size, productData.name)
//                 }
//                 className="w-4 mr-4 cursor-pointer sm:w-5 hover:scale-110 transition-transform duration-200"
//                 src={assets.bin_icon}
//                 alt="Remove"
//               />
//             </div>
//           );
//         })}
//       </div>

//       <div className="flex justify-end my-20">
//         <div className="w-full sm:w-[450px]">
//           <CartTotal />
//           <div className="w-full mt-4 text-end">
//             <button
//               className="w-full mt-6 py-3 rounded-lg text-white font-semibold text-lg 
//                 bg-gradient-to-r from-green-500 to-emerald-600 
//                 hover:from-green-600 hover:to-emerald-700 
//                 shadow-md hover:shadow-lg transition-all duration-300"
//               onClick={() => navigate("/place-order")}
//             >
//               Proceed to Checkout
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Cart;

import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import { toast, ToastContainer } from "react-toastify"; // ✅ toast
import "react-toastify/dist/ReactToastify.css";

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate } =
    useContext(ShopContext);

  const [cartData, setCartData] = useState([]);

  // Map cartItems to usable array
  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
      for (const productId in cartItems) {
        for (const size in cartItems[productId]) {
          if (cartItems[productId][size] > 0) {
            tempData.push({
              _id: productId,
              size: size,
              quantity: cartItems[productId][size],
            });
          }
        }
      }
      setCartData(tempData);
    }
  }, [cartItems, products]);

  // Remove product from cart with toast
  const handleRemove = (id, size, name) => {
    updateQuantity(id, size, 0);
    toast.error(`${name} removed from cart`, {
      position: "top-right",
      autoClose: 2000,
      theme: "colored",
    });
  };

  return (
    <div className="border-t pt-14">
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar />
      <div className="mb-3 text-2xl">
        <Title text1={"YOUR"} text2={"-Cart"} />
      </div>

      {cartData.length === 0 ? (
        <p className="text-center text-gray-500 text-lg mt-10">
          🛒 Your cart is empty.
        </p>
      ) : (
        <>
          <div>
            {cartData.map((item, index) => {
              const productData = products.find(
                (product) => product._id === item._id
              );

              if (!productData) return null;

              return (
                <div
                  key={index}
                  className="py-4 border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4"
                >
                  {/* Product Info */}
                  <div className="flex items-start gap-6">
                    <img
                      className="w-16 sm:w-20 rounded-md shadow-md"
                      src={productData.image?.[0] || "/placeholder.png"}
                      alt={productData.name}
                    />
                    <div>
                      <p className="text-xs font-medium sm:text-lg">
                        {productData.name}
                      </p>
                      <div className="flex items-center gap-5 mt-2">
                        <p className="font-semibold text-gray-800">
                          {currency}
                          {productData.price}
                        </p>
                        <p className="px-2 border sm:px-3 sm:py-1 bg-slate-50 rounded-md text-sm">
                          {item.size}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quantity Input */}
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (val > 0) updateQuantity(item._id, item.size, val);
                    }}
                    className="px-1 py-1 border rounded-md max-w-10 sm:max-w-20 sm:px-2 text-center shadow-sm"
                  />

                  {/* Remove Button */}
                  <img
                    onClick={() =>
                      handleRemove(item._id, item.size, productData.name)
                    }
                    className="w-4 mr-4 cursor-pointer sm:w-5 hover:scale-110 transition-transform duration-200"
                    src={assets.bin_icon}
                    alt="Remove"
                  />
                </div>
              );
            })}
          </div>

          {/* Cart Total & Checkout */}
          <div className="flex justify-end my-20">
            <div className="w-full sm:w-[450px]">
              <CartTotal />
              <div className="w-full mt-4 text-end">
                <button
                  className="w-full mt-6 py-3 rounded-lg text-white font-semibold text-lg 
                    bg-gradient-to-r from-green-500 to-emerald-600 
                    hover:from-green-600 hover:to-emerald-700 
                    shadow-md hover:shadow-lg transition-all duration-300"
                  onClick={() => navigate("/place-order")}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
