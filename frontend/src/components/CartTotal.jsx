// import React, { useContext } from 'react'
// import { ShopContext } from '../context/ShopContext'
// import Title from './Title';

// const CartTotal = () => {

//     const {currency ,delivery_fee , getCartAmount} = useContext(ShopContext);

//   return (
//     <div className='w-ful '>
//         <div className='text-2xl'>
//             <Title text1={'CART'} text2={'TOTAL'}/>
//         </div>

//         <div className='flex flex-col gap-2 mt-2 text-sm'>
//             <div className='flex justify-between'>
//                 <p>Sub-Total</p>
//                 <p>{currency}{getCartAmount()}.00</p>
//             </div>
//             <hr />
//             <div className='flex justify-between'>
//                 <p>Shipping Fee:</p>
//                 <p>{currency}{delivery_fee}.00</p>
//             </div>
//             <hr />
//             <div className='flex justify-between'>
//                 <b>Total:</b>
//                 <b>{currency}{getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee}.00</b>
//             </div>

//         </div>
      
//     </div>
//   )
// }

// export default CartTotal

// import React, { useContext, useMemo } from "react";
// import { ShopContext } from "../context/ShopContext";
// import Title from "./Title";

// const CartTotal = () => {
//   const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);

//   // Memoize to avoid recalculating unnecessarily
//   const subTotal = useMemo(() => getCartAmount(), [getCartAmount]);

//   const total = subTotal === 0 ? 0 : subTotal + delivery_fee;

//   return (
//     <div className="w-full p-5 bg-white border border-gray-200 rounded-lg shadow-md">
//       <div className="mb-4 text-2xl">
//         <Title text1={"CART"} text2={"TOTAL"} />
//       </div>

//       <div className="flex flex-col gap-3 text-sm">
//         <div className="flex justify-between">
//           <p className="text-gray-600">Sub-Total</p>
//           <p className="font-medium">{currency}{subTotal}.00</p>
//         </div>
//         <hr />
//         <div className="flex justify-between">
//           <p className="text-gray-600">Shipping Fee:</p>
//           <p className="font-medium">{currency}{delivery_fee}.00</p>
//         </div>
//         <hr />
//         <div className="flex justify-between text-lg font-semibold">
//           <b>Total:</b>
//           <b>{currency}{total}.00</b>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CartTotal;

import React, { useContext, useMemo } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";

const CartTotal = () => {
  const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);

  const subTotal = useMemo(() => getCartAmount(), [getCartAmount]);
  const total = subTotal === 0 ? 0 : subTotal + delivery_fee;

  return (
    <div className="w-full p-5 rounded-2xl shadow-lg border border-gray-100 bg-gradient-to-b from-white to-gray-50 hover:shadow-xl transition-shadow duration-300">
      {/* Header */}
      <div className="mb-4 text-2xl text-center">
       <div className="inline-block px-4 py-1  rounded-full shadow-sm">
        <Title text1={"CART "} text2={" TOTAL"} textColor="text-white" />
      </div>


      </div>

      {/* Price Details */}
      <div className="flex flex-col gap-3 text-base">
        <div className="flex justify-between items-center">
          <p className="text-gray-500">Sub-Total</p>
          <p className="font-semibold text-gray-800">
            {currency}{subTotal}.00
          </p>
        </div>
        <hr className="border-gray-200" />
        <div className="flex justify-between items-center">
          <p className="text-gray-500">Shipping Fee</p>
          <p className="font-semibold text-gray-800">
            {currency}{delivery_fee}.00
          </p>
        </div>
        <hr className="border-gray-200" />
        <div className="flex justify-between items-center text-lg font-bold">
          <span className="text-gray-700">Total</span>
          <span className="text-green-600">
            {currency}{total}.00
          </span>
        </div>
      </div>

      
      
    </div>
  );
};

export default CartTotal;
