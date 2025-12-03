// // // // import React from 'react'
// // // // import Title from '../components/Title'
// // // // import CartTotal  from '../components/CartTotal'
// // // // import { assets } from '../assets/assets'
// // // // import { Navigate } from 'react-router-dom'

// // // // const PlaceOrder = () => {
// // // //   return (
// // // //     <div className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>

// // // //     {/* left side */}
// // // //       <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>

// // // //           <div className='my-3 text-xl sm:text-2xl'>
// // // //             <Title text1={'DELIVERY'} text2={'INFORMATION'} />
// // // //           </div>

// // // //           <div className='flex gap-3 '>
// // // //             <input className='border border-gray-500 rounded py-1.5 px-3.5 w-full' type="text" placeholder='FirstName' />
// // // //             <input className='border border-gray-500 rounded py-1.5 px-3.5 w-full' type="text" placeholder='LastName' />
// // // //           </div>

// // // //           <input className='border border-gray-500 rounded py-1.5 px-3.5 w-full' type="email" placeholder='E-mail Address' />
// // // //           <input className='border border-gray-500 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Street' />

// // // //           <div className='flex gap-3 '>
// // // //             <input className='border border-gray-500 rounded py-1.5 px-3.5 w-full' type="text" placeholder='City' />
// // // //             <input className='border border-gray-500 rounded py-1.5 px-3.5 w-full' type="text" placeholder='State' />
// // // //           </div>

// // // //           <div className='flex gap-3 '>
// // // //             <input className='border border-gray-500 rounded py-1.5 px-3.5 w-full' type="number" placeholder='ZipCode' />
// // // //             <input className='border border-gray-500 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Country' />
// // // //           </div>

// // // //           <input className='border border-gray-500 rounded py-1.5 px-3.5 w-full' type="number" placeholder='Contact Number' />
// // // //       </div>

// // // //     {/* for right side */}

// // // //     <div className='mt-8'>
// // // //       <div className='mt-8 min-w-80'>
// // // //         <CartTotal />

// // // //       </div>
// // // //       <div className='mt-12'>
// // // //         <Title text1={'PAYMENT'} text2={'METHOD'}/>
// // // //         {/* payment method options */}
// // // //         <div className='flex flex-col gap-4 lg:flex-row'>
// // // //           <div className='flex items-center gap-4 p-2 px-3 border cursor-pointer'>
// // // //             <p className={`min-w-3.5 h-3.5 border rounded-full`}></p>
// // // //             <img className='h-5 mx-4' src={assets.stripe_logo} alt="" />
// // // //           </div>

// // // //            <div className='flex items-center gap-4 p-2 px-3 border cursor-pointer'>
// // // //             <p className={`min-w-3.5 h-3.5 border rounded-full`}></p>
// // // //             <img className='h-5 mx-4' src={assets.razorpay_logo} alt="" />
// // // //           </div>

// // // //            <div className='flex items-center gap-4 p-2 px-3 border cursor-pointer'>
// // // //             <p className={`min-w-3.5 h-3.5 border rounded-full`}></p>
// // // //             <p className='mx-4 text-sm font-medium text-gray-500'>CASH ON DELIVERY</p>
// // // //           </div>

// // // //           <div onClick={()=>Navigate('/qr-code')} className='flex items-center gap-4 p-2 px-3 border cursor-pointer' >
// // // //             <p className={`min-w-3.5 h-3.5 border rounded-full`}></p>
// // // //             <p  className='mx-4 text-sm font-medium text-gray-500'>QR-CODE</p>
// // // //           </div>

// // // //         </div>

// // // //       </div>

// // // //     </div>

// // // //     </div>
// // // //   )
// // // // }

// // // // export default PlaceOrder

// // // // import React, { useState } from "react";
// // // // import Title from "../components/Title";
// // // // import CartTotal from "../components/CartTotal";
// // // // import { assets } from "../assets/assets";
// // // // import { useNavigate } from "react-router-dom";
// // // // import { useContext } from "react";
// // // // // import { ShopContext } from "../context/ShopContext";

// // // // const PlaceOrder = () => {
// // // //   const [
// // // //     navigate,
// // // //     backend_Url,
// // // //     token,
// // // //     cartItems,
// // // //     setCartItems,
// // // //     getcartAmount,
// // // //     delivery_fee,
// // // //     products,
// // // //   ] = useNavigate();
// // // //   // const {navigate} = useContext(ShopContext);
// // // //   const [method, setMethod] = useState("cod"); // default payment
// // // //   const [formData, setFormData] = useState({
// // // //     firstName: "",
// // // //     lastName: "",
// // // //     email: "",
// // // //     street: "",
// // // //     city: "",
// // // //     state: "",
// // // //     zipcode: "",
// // // //     country: "",
// // // //     phone: "",
// // // //   });

// // // //   const onChangeHandler = (event) => {
// // // //     const name = event.target.name;
// // // //     const value = event.target.value;

// // // //     setFormData((data) => ({ ...data, [name]: value }));
// // // //   };

// // // //   const onSubmitHandler = async (event) => {
// // // //     event.preventDefault();

// // // //     try {
// // // //       let orderItems = [];

// // // //       for (const items in cartItems) {
// // // //         for (const item in cartitems[items]) {
// // // //           if (cartItems[items][item] > 0) {
// // // //             const itemInfo = structuredClone(
// // // //               products.find((product) => product._id === items)
// // // //             );
// // // //             if (itemInfo) {
// // // //               itemInfo.size = item;
// // // //               itemInfo.quantity = cartItems[items][item];
// // // //               orderItems.push(itemInfo);
// // // //             }
// // // //           }
// // // //         }
// // // //       }

// // // //       console.log(orderItems);
      
// // // //     } catch (error) {}
// // // //   };

// // // //   return (
// // // //     <form
// // // //       onSubmit={onSubmitHandler}
// // // //       className="flex flex-col sm:flex-row justify-between gap-6 pt-5 sm:pt-14 min-h-[80vh] border-t bg-gray-50 px-4 sm:px-8 lg:px-16"
// // // //     >
// // // //       {/* Left Side - Delivery Information */}
// // // //       <div className="flex flex-col gap-4 w-full sm:max-w-[480px] bg-white p-6 rounded-xl shadow-md">
// // // //         <div className="mb-3 text-xl sm:text-2xl">
// // // //           <Title text1="DELIVERY" text2="INFORMATION" />
// // // //         </div>

// // // //         <div className="flex flex-col gap-3 sm:flex-row">
// // // //           <input
// // // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // // //             type="text"
// // // //             placeholder="First Name"
// // // //             onChange={onChangeHandler}
// // // //             name="firstName"
// // // //             value={formData.firstName}
// // // //             required
// // // //           />
// // // //           <input
// // // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // // //             type="text"
// // // //             placeholder="Last Name"
// // // //             onChange={onChangeHandler}
// // // //             name="lastName"
// // // //             value={formData.lastName}
// // // //             required
// // // //           />
// // // //         </div>

// // // //         <input
// // // //           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // // //           type="email"
// // // //           placeholder="E-mail Address"
// // // //           onChange={onChangeHandler}
// // // //           name="email"
// // // //           value={formData.email}
// // // //           required
// // // //         />
// // // //         <input
// // // //           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // // //           type="text"
// // // //           placeholder="Street"
// // // //           onChange={onChangeHandler}
// // // //           name="street"
// // // //           value={formData.street}
// // // //           required
// // // //         />

// // // //         <div className="flex flex-col gap-3 sm:flex-row">
// // // //           <input
// // // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // // //             type="text"
// // // //             placeholder="City"
// // // //             onChange={onChangeHandler}
// // // //             name="city"
// // // //             value={formData.city}
// // // //             required
// // // //           />
// // // //           <input
// // // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // // //             type="text"
// // // //             placeholder="State"
// // // //             onChange={onChangeHandler}
// // // //             name="state"
// // // //             value={formData.state}
// // // //             required
// // // //           />
// // // //         </div>

// // // //         <div className="flex flex-col gap-3 sm:flex-row">
// // // //           <input
// // // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // // //             type="number"
// // // //             placeholder="Zip Code"
// // // //             onChange={onChangeHandler}
// // // //             name="zipcode"
// // // //             value={formData.zipcode}
// // // //             required
// // // //           />
// // // //           <input
// // // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // // //             type="text"
// // // //             placeholder="Country"
// // // //             onChange={onChangeHandler}
// // // //             name="country"
// // // //             value={formData.country}
// // // //             required
// // // //           />
// // // //         </div>

// // // //         <input
// // // //           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // // //           type="number"
// // // //           placeholder="Contact Number"
// // // //           onChange={onChangeHandler}
// // // //           name="phone"
// // // //           value={formData.phone}
// // // //           required
// // // //         />
// // // //       </div>

// // // //       {/* Right Side */}
// // // //       <div className="flex flex-col gap-8 mt-8 sm:mt-0 w-full sm:max-w-[480px]">
// // // //         {/* Cart Total */}
// // // //         <div className="min-w-80">
// // // //           <CartTotal />
// // // //         </div>

// // // //         {/* Payment Methods */}
// // // //         <div className="mt-6">
// // // //           <Title text1="PAYMENT" text2="METHOD" />

// // // //           <div className="flex flex-wrap gap-4 mt-4">
// // // //             {paymentMethods.map((item, idx) => {
// // // //               const isSelected = method === item.type;

// // // //               return (
// // // //                 <div
// // // //                   key={idx}
// // // //                   onClick={() => {
// // // //                     setMethod(item.type);
// // // //                     if (item.type === "qr") navigate("/qr-code");
// // // //                   }}
// // // //                   className={`flex items-center gap-3 sm:gap-4 border rounded-lg p-3 px-4 min-w-[180px] flex-1 cursor-pointer transition-all duration-200
// // // //             ${
// // // //               isSelected
// // // //                 ? "border-emerald-500 shadow-md bg-emerald-50"
// // // //                 : "border-gray-300 bg-white hover:border-emerald-500 hover:shadow-sm"
// // // //             }`}
// // // //                 >
// // // //                   <p
// // // //                     className={`min-w-3.5 h-3.5 rounded-full border ${
// // // //                       isSelected
// // // //                         ? "bg-emerald-500 border-emerald-500"
// // // //                         : "border-gray-400"
// // // //                     }`}
// // // //                   ></p>

// // // //                   {item.img ? (
// // // //                     <img
// // // //                       className="object-contain h-5 mx-2 sm:h-6 sm:mx-4"
// // // //                       src={item.img}
// // // //                       alt={item.type}
// // // //                     />
// // // //                   ) : (
// // // //                     <p className="text-sm font-medium text-gray-600 sm:text-base">
// // // //                       {item.label}
// // // //                     </p>
// // // //                   )}
// // // //                 </div>
// // // //               );
// // // //             })}
// // // //           </div>
// // // //           {/* for order confirm button */}
// // // //           <div className="w-full mt-8 text-end">
// // // //             <button
// // // //               type="submit"
// // // //               className="px-16 py-3 text-sm text-white bg-black"
// // // //             >
// // // //               PLACE ORDER
// // // //             </button>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </form>
// // // //   );
// // // // };

// // // // export default PlaceOrder;



// // // import React, { useState, useContext } from "react";
// // // import Title from "../components/Title";
// // // import CartTotal from "../components/CartTotal";
// // // import { assets } from "../assets/assets";
// // // import { useNavigate } from "react-router-dom";
// // // import axios from "axios";
// // // import { ShopContext } from "../context/ShopContext";

// // // const PlaceOrder = () => {
// // //   const navigate = useNavigate();
// // //   const {
// // //     backend_Url,
// // //     token,
// // //     cartItems,
// // //     setCartItems,
// // //     getCartAmount,
// // //     delivery_fee,
// // //     products,
// // //   } = useContext(ShopContext);

// // //   const [method, setMethod] = useState("cod"); // Default payment method
// // //   const [formData, setFormData] = useState({
// // //     firstName: "",
// // //     lastName: "",
// // //     email: "",
// // //     street: "",
// // //     city: "",
// // //     state: "",
// // //     zipcode: "",
// // //     country: "",
// // //     phone: "",
// // //   });

// // //   const paymentMethods = [
// // //     { type: "cod", label: "Cash on Delivery" },
// // //     { type: "qr", label: "QR / UPI Payment", img: assets.pay },
// // //     { type: "stripe", label: "Stripe", img: assets.stripe },
// // //     { type: "razorpay", label: "Razorpay", img: assets.razorpay },
// // //   ];

// // //   // Input change handler
// // //   const onChangeHandler = (event) => {
// // //     const { name, value } = event.target;
// // //     setFormData((prev) => ({ ...prev, [name]: value }));
// // //   };

// // //   // Submit order handler
// // //   const onSubmitHandler = async (event) => {
// // //     event.preventDefault();

// // //     try {
// // //       const orderItems = [];

// // //       // Prepare items array for backend
// // //       for (const productId in cartItems) {
// // //         for (const size in cartItems[productId]) {
// // //           if (cartItems[productId][size] > 0) {
// // //             const itemInfo = structuredClone(
// // //               products.find((product) => product._id === productId)
// // //             );
// // //             if (itemInfo) {
// // //               itemInfo.size = size;
// // //               itemInfo.quantity = cartItems[productId][size];
// // //               orderItems.push(itemInfo);
// // //             }
// // //           }
// // //         }
// // //       }

// // //       let orderData = {
// // //         address: formData,
// // //         items: orderItems,
// // //         amount: getCartAmount() + delivery_fee
// // //       }
// // //         switch (method) {
// // //           // api call for COD
// // //           case 'COD':
// // //             const response = await axios.post(backend_Url + '/api/order/place', orderData,{
// // //             headers: {
// // //               Authorization: `Bearer ${token}`,
// // //               "Content-Type": "application/json",
// // //             },
// // //           })
// // //           if(response.data.success){
// // //             setCartItems({})
// // //             navigate('/orders')
// // //           }
// // //           else{
// // //             toast.error(response.data.message)
// // //           }
            
// // //             break;
        
// // //           default:
// // //             break;
// // //         }
// // //       }catch(error){
// // //         console.log(error);
// // //         toast.error(error.message);
        

// // //         }

// // //       const amount = getCartAmount() + delivery_fee;

// // //       const address = {
// // //         firstName: formData.firstName,
// // //         lastName: formData.lastName,
// // //         email: formData.email,
// // //         street: formData.street,
// // //         city: formData.city,
// // //         state: formData.state,
// // //         zipcode: formData.zipcode,
// // //         country: formData.country,
// // //         phone: formData.phone,
// // //       };

// // //       // Make POST request to backend
// // //       // const response = await axios.post(
// // //       //   `${backend_Url}/api/order/place`,
// // //       //   {
// // //       //     userId: localStorage.getItem("userId"), // ensure this is stored on login
// // //       //     items: orderItems,
// // //       //     amount,
// // //       //     address,
// // //       //   },
// // //       //   {
// // //       //     headers: { Authorization: `Bearer ${token}` },
// // //       //   }
// // //       // );
// // //       // 🧩 Debug log before API call
// // // console.log("Placing order with:", {
// // //   userId: localStorage.getItem("userId"),
// // //   items: orderItems,
// // //   amount,
// // //   address,
// // // });

// // // // ✅ Make POST request to backend
// // // const response = await axios.post(
// // //   `${backend_Url}/api/order/place`,
// // //   {
// // //     userId: localStorage.getItem("userId"),
// // //     items: orderItems,
// // //     amount,
// // //     address,
// // //   },
// // //   {
// // //     headers: {
// // //       Authorization: `Bearer ${token}`,
// // //     },
// // //   }
// // // );


// // //       if (response.data.success) {
// // //         alert("✅ Order placed successfully!");
// // //         setCartItems({});
// // //         navigate("/orders");
// // //       } else {
// // //         alert("⚠️ " + response.data.message);
// // //       }
// // //     } catch (error) {
// // //       console.error(error);
// // //       alert("❌ Failed to place order. Please try again later.");
// // //     }
// // //   };

// // //   return (
// // //     <form
// // //       onSubmit={onSubmitHandler}
// // //       className="flex flex-col sm:flex-row justify-between gap-6 pt-5 sm:pt-14 min-h-[80vh] border-t bg-gray-50 px-4 sm:px-8 lg:px-16"
// // //     >
// // //       {/* LEFT SIDE - DELIVERY FORM */}
// // //       <div className="flex flex-col gap-4 w-full sm:max-w-[480px] bg-white p-6 rounded-xl shadow-md">
// // //         <div className="mb-3 text-xl sm:text-2xl">
// // //           <Title text1="DELIVERY" text2="INFORMATION" />
// // //         </div>

// // //         {/* Name fields */}
// // //         <div className="flex flex-col gap-3 sm:flex-row">
// // //           <input
// // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //             type="text"
// // //             placeholder="First Name"
// // //             onChange={onChangeHandler}
// // //             name="firstName"
// // //             value={formData.firstName}
// // //             required
// // //           />
// // //           <input
// // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //             type="text"
// // //             placeholder="Last Name"
// // //             onChange={onChangeHandler}
// // //             name="lastName"
// // //             value={formData.lastName}
// // //             required
// // //           />
// // //         </div>

// // //         {/* Email & Street */}
// // //         <input
// // //           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //           type="email"
// // //           placeholder="E-mail Address"
// // //           onChange={onChangeHandler}
// // //           name="email"
// // //           value={formData.email}
// // //           required
// // //         />
// // //         <input
// // //           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //           type="text"
// // //           placeholder="Street"
// // //           onChange={onChangeHandler}
// // //           name="street"
// // //           value={formData.street}
// // //           required
// // //         />

// // //         {/* City & State */}
// // //         <div className="flex flex-col gap-3 sm:flex-row">
// // //           <input
// // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //             type="text"
// // //             placeholder="City"
// // //             onChange={onChangeHandler}
// // //             name="city"
// // //             value={formData.city}
// // //             required
// // //           />
// // //           <input
// // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //             type="text"
// // //             placeholder="State"
// // //             onChange={onChangeHandler}
// // //             name="state"
// // //             value={formData.state}
// // //             required
// // //           />
// // //         </div>

// // //         {/* Zip & Country */}
// // //         <div className="flex flex-col gap-3 sm:flex-row">
// // //           <input
// // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //             type="number"
// // //             placeholder="Zip Code"
// // //             onChange={onChangeHandler}
// // //             name="zipcode"
// // //             value={formData.zipcode}
// // //             required
// // //           />
// // //           <input
// // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //             type="text"
// // //             placeholder="Country"
// // //             onChange={onChangeHandler}
// // //             name="country"
// // //             value={formData.country}
// // //             required
// // //           />
// // //         </div>

// // //         {/* Contact number */}
// // //         <input
// // //           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //           type="number"
// // //           placeholder="Contact Number"
// // //           onChange={onChangeHandler}
// // //           name="phone"
// // //           value={formData.phone}
// // //           required
// // //         />
// // //       </div>

// // //       {/* RIGHT SIDE - PAYMENT & SUMMARY */}
// // //       <div className="flex flex-col gap-8 mt-8 sm:mt-0 w-full sm:max-w-[480px]">
// // //         <div className="min-w-80">
// // //           <CartTotal />
// // //         </div>

// // //         {/* Payment Methods */}
// // //         <div className="mt-6">
// // //           <Title text1="PAYMENT" text2="METHOD" />

// // //           <div className="flex flex-wrap gap-4 mt-4">
// // //             {paymentMethods.map((item, idx) => {
// // //               const isSelected = method === item.type;

// // //               return (
// // //                 <div
// // //                   key={idx}
// // //                   onClick={() => {
// // //                     setMethod(item.type);
// // //                     if (item.type === "qr") navigate("/qr-code");
// // //                   }}
// // //                   className={`flex items-center gap-3 sm:gap-4 border rounded-lg p-3 px-4 min-w-[180px] flex-1 cursor-pointer transition-all duration-200
// // //             ${
// // //               isSelected
// // //                 ? "border-emerald-500 shadow-md bg-emerald-50"
// // //                 : "border-gray-300 bg-white hover:border-emerald-500 hover:shadow-sm"
// // //             }`}
// // //                 >
// // //                   <p
// // //                     className={`min-w-3.5 h-3.5 rounded-full border ${
// // //                       isSelected
// // //                         ? "bg-emerald-500 border-emerald-500"
// // //                         : "border-gray-400"
// // //                     }`}
// // //                   ></p>

// // //                   {item.img ? (
// // //                     <img
// // //                       className="object-contain h-5 mx-2 sm:h-6 sm:mx-4"
// // //                       src={item.img}
// // //                       alt={item.type}
// // //                     />
// // //                   ) : (
// // //                     <p className="text-sm font-medium text-gray-600 sm:text-base">
// // //                       {item.label}
// // //                     </p>
// // //                   )}
// // //                 </div>
// // //               );
// // //             })}
// // //           </div>

// // //           {/* Place Order Button */}
// // //           <div className="w-full mt-8 text-end">
// // //             <button
// // //               type="submit"
// // //               className="px-16 py-3 text-sm text-white transition-all duration-200 bg-black rounded-lg hover:bg-emerald-700"
// // //             >
// // //               PLACE ORDER
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </form>
// // //   );
// // // };

// // // export default PlaceOrder;

// // // import React, { useState, useContext } from "react";
// // // import Title from "../components/Title";
// // // import CartTotal from "../components/CartTotal";
// // // import { assets } from "../assets/assets";
// // // import { useNavigate } from "react-router-dom";
// // // import axios from "axios";
// // // import { ShopContext } from "../context/ShopContext";

// // // const PlaceOrder = () => {
// // //   const navigate = useNavigate();
// // //   const {
// // //     backend_Url,
// // //     token,
// // //     cartItems,
// // //     setCartItems,
// // //     getCartAmount,
// // //     delivery_fee,
// // //     products,
// // //   } = useContext(ShopContext);

// // //   const [method, setMethod] = useState("cod"); // Default payment method
// // //   const [formData, setFormData] = useState({
// // //     firstName: "",
// // //     lastName: "",
// // //     email: "",
// // //     street: "",
// // //     city: "",
// // //     state: "",
// // //     zipcode: "",
// // //     country: "",
// // //     phone: "",
// // //   });

// // //   const paymentMethods = [
// // //     { type: "cod", label: "Cash on Delivery" },
// // //     { type: "qr", label: "QR / UPI Payment", img: assets.pay },
// // //     { type: "stripe", label: "Stripe", img: assets.stripe },
// // //     { type: "razorpay", label: "Razorpay", img: assets.razorpay },
// // //   ];

// // //   // Input change handler
// // //   const onChangeHandler = (event) => {
// // //     const { name, value } = event.target;
// // //     setFormData((prev) => ({ ...prev, [name]: value }));
// // //   };

// // //   // Submit order handler
// // //   const onSubmitHandler = async (event) => {
// // //     event.preventDefault();

// // //     try {
// // //       const orderItems = [];

// // //       // Prepare items array for backend
// // //       for (const productId in cartItems) {
// // //         for (const size in cartItems[productId]) {
// // //           if (cartItems[productId][size] > 0) {
// // //             const itemInfo = structuredClone(
// // //               products.find((product) => product._id === productId)
// // //             );
// // //             if (itemInfo) {
// // //               itemInfo.size = size;
// // //               itemInfo.quantity = cartItems[productId][size];
// // //               orderItems.push(itemInfo);
// // //             }
// // //           }
// // //         }
// // //       }

// // //       const amount = getCartAmount() + delivery_fee;

// // //       const address = {
// // //         firstName: formData.firstName,
// // //         lastName: formData.lastName,
// // //         email: formData.email,
// // //         street: formData.street,
// // //         city: formData.city,
// // //         state: formData.state,
// // //         zipcode: formData.zipcode,
// // //         country: formData.country,
// // //         phone: formData.phone,
// // //       };

// // //       const orderData = {
// // //         userId: localStorage.getItem("userId"),
// // //         items: orderItems,
// // //         amount,
// // //         address,
// // //       };

// // //       // Send order to backend
// // //       const response = await axios.post(`${backend_Url}/api/order/place`, orderData, {
// // //         headers: {
// // //           Authorization: `Bearer ${token}`,
// // //         },
// // //       });

// // //       if (response.data.success) {
// // //         alert("✅ Order placed successfully!");
// // //         setCartItems({});
// // //         navigate("/orders");
// // //       } else {
// // //         alert("⚠️ " + response.data.message);
// // //       }
// // //     } catch (error) {
// // //       console.error(error);
// // //       alert("❌ Failed to place order. Please try again later.");
// // //     }
// // //   };

// // //   return (
// // //     <form
// // //       onSubmit={onSubmitHandler}
// // //       className="flex flex-col sm:flex-row justify-between gap-6 pt-5 sm:pt-14 min-h-[80vh] border-t bg-gray-50 px-4 sm:px-8 lg:px-16"
// // //     >
// // //       {/* LEFT SIDE - DELIVERY FORM */}
// // //       <div className="flex flex-col gap-4 w-full sm:max-w-[480px] bg-white p-6 rounded-xl shadow-md">
// // //         <div className="mb-3 text-xl sm:text-2xl">
// // //           <Title text1="DELIVERY" text2="INFORMATION" />
// // //         </div>

// // //         {/* Name fields */}
// // //         <div className="flex flex-col gap-3 sm:flex-row">
// // //           <input
// // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //             type="text"
// // //             placeholder="First Name"
// // //             onChange={onChangeHandler}
// // //             name="firstName"
// // //             value={formData.firstName}
// // //             required
// // //           />
// // //           <input
// // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //             type="text"
// // //             placeholder="Last Name"
// // //             onChange={onChangeHandler}
// // //             name="lastName"
// // //             value={formData.lastName}
// // //             required
// // //           />
// // //         </div>

// // //         <input
// // //           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //           type="email"
// // //           placeholder="E-mail Address"
// // //           onChange={onChangeHandler}
// // //           name="email"
// // //           value={formData.email}
// // //           required
// // //         />
// // //         <input
// // //           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //           type="text"
// // //           placeholder="Street"
// // //           onChange={onChangeHandler}
// // //           name="street"
// // //           value={formData.street}
// // //           required
// // //         />

// // //         <div className="flex flex-col gap-3 sm:flex-row">
// // //           <input
// // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //             type="text"
// // //             placeholder="City"
// // //             onChange={onChangeHandler}
// // //             name="city"
// // //             value={formData.city}
// // //             required
// // //           />
// // //           <input
// // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //             type="text"
// // //             placeholder="State"
// // //             onChange={onChangeHandler}
// // //             name="state"
// // //             value={formData.state}
// // //             required
// // //           />
// // //         </div>

// // //         <div className="flex flex-col gap-3 sm:flex-row">
// // //           <input
// // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //             type="number"
// // //             placeholder="Zip Code"
// // //             onChange={onChangeHandler}
// // //             name="zipcode"
// // //             value={formData.zipcode}
// // //             required
// // //           />
// // //           <input
// // //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //             type="text"
// // //             placeholder="Country"
// // //             onChange={onChangeHandler}
// // //             name="country"
// // //             value={formData.country}
// // //             required
// // //           />
// // //         </div>

// // //         <input
// // //           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// // //           type="number"
// // //           placeholder="Contact Number"
// // //           onChange={onChangeHandler}
// // //           name="phone"
// // //           value={formData.phone}
// // //           required
// // //         />
// // //       </div>

// // //       {/* RIGHT SIDE - PAYMENT & SUMMARY */}
// // //       <div className="flex flex-col gap-8 mt-8 sm:mt-0 w-full sm:max-w-[480px]">
// // //         <div className="min-w-80">
// // //           <CartTotal />
// // //         </div>

// // //         <div className="mt-6">
// // //           <Title text1="PAYMENT" text2="METHOD" />

// // //           <div className="flex flex-wrap gap-4 mt-4">
// // //             {paymentMethods.map((item, idx) => {
// // //               const isSelected = method === item.type;

// // //               return (
// // //                 <div
// // //                   key={idx}
// // //                   onClick={() => setMethod(item.type)}
// // //                   className={`flex items-center gap-3 sm:gap-4 border rounded-lg p-3 px-4 min-w-[180px] flex-1 cursor-pointer transition-all duration-200
// // //                   ${
// // //                     isSelected
// // //                       ? "border-emerald-500 shadow-md bg-emerald-50"
// // //                       : "border-gray-300 bg-white hover:border-emerald-500 hover:shadow-sm"
// // //                   }`}
// // //                 >
// // //                   <p
// // //                     className={`min-w-3.5 h-3.5 rounded-full border ${
// // //                       isSelected
// // //                         ? "bg-emerald-500 border-emerald-500"
// // //                         : "border-gray-400"
// // //                     }`}
// // //                   ></p>

// // //                   {item.img ? (
// // //                     <img
// // //                       className="object-contain h-5 mx-2 sm:h-6 sm:mx-4"
// // //                       src={item.img}
// // //                       alt={item.type}
// // //                     />
// // //                   ) : (
// // //                     <p className="text-sm font-medium text-gray-600 sm:text-base">
// // //                       {item.label}
// // //                     </p>
// // //                   )}
// // //                 </div>
// // //               );
// // //             })}
// // //           </div>

// // //           <div className="w-full mt-8 text-end">
// // //             <button
// // //               type="submit"
// // //               className="px-16 py-3 text-sm text-white transition-all duration-200 bg-black rounded-lg hover:bg-emerald-700"
// // //             >
// // //               PLACE ORDER
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </form>
// // //   );
// // // };

// // // export default PlaceOrder;


// // import React, { useState, useContext } from "react";
// // import Title from "../components/Title";
// // import CartTotal from "../components/CartTotal";
// // import { assets } from "../assets/assets";
// // import { useNavigate } from "react-router-dom";
// // import axios from "axios";
// // import { ShopContext } from "../context/ShopContext";

// // const PlaceOrder = () => {
// //   const navigate = useNavigate();
// //   const {
// //     backend_Url,
// //     token,
// //     cartItems,
// //     setCartItems,
// //     getCartAmount,
// //     delivery_fee,
// //     products,
// //   } = useContext(ShopContext);

// //   const [method, setMethod] = useState("cod"); // Default payment method
// //   const [formData, setFormData] = useState({
// //     firstName: "",
// //     lastName: "",
// //     email: "",
// //     street: "",
// //     city: "",
// //     state: "",
// //     zipcode: "",
// //     country: "",
// //     phone: "",
// //   });

// //   const paymentMethods = [
// //     { type: "cod", label: "Cash on Delivery" },
// //     { type: "qr", label: "QR / UPI Payment", img: assets.pay },
// //     { type: "stripe", label: "Stripe", img: assets.stripe },
// //     { type: "razorpay", label: "Razorpay", img: assets.razorpay },
// //   ];

// //   const onChangeHandler = (event) => {
// //     const { name, value } = event.target;
// //     setFormData((prev) => ({ ...prev, [name]: value }));
// //   };

// //   const onSubmitHandler = async (event) => {
// //     event.preventDefault();

// //     try {
// //       const orderItems = [];

// //       // Prepare items array for backend
// //       for (const productId in cartItems) {
// //         for (const size in cartItems[productId]) {
// //           if (cartItems[productId][size] > 0) {
// //             const itemInfo = structuredClone(
// //               products.find((product) => product._id === productId)
// //             );
// //             if (itemInfo) {
// //               itemInfo.size = size;
// //               itemInfo.quantity = cartItems[productId][size];
// //               orderItems.push(itemInfo);
// //             }
// //           }
// //         }
// //       }

// //       const amount = getCartAmount() + delivery_fee;

// //       const address = {
// //         firstName: formData.firstName,
// //         lastName: formData.lastName,
// //         email: formData.email,
// //         street: formData.street,
// //         city: formData.city,
// //         state: formData.state,
// //         zipcode: formData.zipcode,
// //         country: formData.country,
// //         phone: formData.phone,
// //       };

// //       const orderData = {
// //         userId: localStorage.getItem("userId"),
// //         items: orderItems,
// //         amount,
// //         address,
// //       };

// //       // Send order to backend
// //       const response = await axios.post(`${backend_Url}/api/order/place`, orderData, {
// //         headers: {
// //           Authorization: `Bearer ${token}`,
// //         },
// //       });

// //       if (response.data.success) {
// //         alert("✅ Order placed successfully!");
// //         setCartItems({});
// //         navigate("/orders");
// //       } else {
// //         alert("⚠️ " + response.data.message);
// //       }
// //     } catch (error) {
// //       console.error(error);
// //       alert("❌ Failed to place order. Please try again later.");
// //     }
// //   };

// //   return (
// //     <form
// //       onSubmit={onSubmitHandler}
// //       className="flex flex-col sm:flex-row justify-between gap-6 pt-5 sm:pt-14 min-h-[80vh] border-t bg-gray-50 px-4 sm:px-8 lg:px-16"
// //     >
// //       {/* LEFT SIDE - DELIVERY FORM */}
// //       <div className="flex flex-col gap-4 w-full sm:max-w-[480px] bg-white p-6 rounded-xl shadow-md">
// //         <div className="mb-3 text-xl sm:text-2xl">
// //           <Title text1="DELIVERY" text2="INFORMATION" />
// //         </div>

// //         <div className="flex flex-col gap-3 sm:flex-row">
// //           <input
// //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// //             type="text"
// //             placeholder="First Name"
// //             onChange={onChangeHandler}
// //             name="firstName"
// //             value={formData.firstName}
// //             required
// //           />
// //           <input
// //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// //             type="text"
// //             placeholder="Last Name"
// //             onChange={onChangeHandler}
// //             name="lastName"
// //             value={formData.lastName}
// //             required
// //           />
// //         </div>

// //         <input
// //           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// //           type="email"
// //           placeholder="E-mail Address"
// //           onChange={onChangeHandler}
// //           name="email"
// //           value={formData.email}
// //           required
// //         />
// //         <input
// //           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// //           type="text"
// //           placeholder="Street"
// //           onChange={onChangeHandler}
// //           name="street"
// //           value={formData.street}
// //           required
// //         />

// //         <div className="flex flex-col gap-3 sm:flex-row">
// //           <input
// //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// //             type="text"
// //             placeholder="City"
// //             onChange={onChangeHandler}
// //             name="city"
// //             value={formData.city}
// //             required
// //           />
// //           <input
// //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// //             type="text"
// //             placeholder="State"
// //             onChange={onChangeHandler}
// //             name="state"
// //             value={formData.state}
// //             required
// //           />
// //         </div>

// //         <div className="flex flex-col gap-3 sm:flex-row">
// //           <input
// //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// //             type="number"
// //             placeholder="Zip Code"
// //             onChange={onChangeHandler}
// //             name="zipcode"
// //             value={formData.zipcode}
// //             required
// //           />
// //           <input
// //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// //             type="text"
// //             placeholder="Country"
// //             onChange={onChangeHandler}
// //             name="country"
// //             value={formData.country}
// //             required
// //           />
// //         </div>

// //         <input
// //           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// //           type="number"
// //           placeholder="Contact Number"
// //           onChange={onChangeHandler}
// //           name="phone"
// //           value={formData.phone}
// //           required
// //         />
// //       </div>

// //       {/* RIGHT SIDE - PAYMENT & SUMMARY */}
// //       <div className="flex flex-col gap-8 mt-8 sm:mt-0 w-full sm:max-w-[480px]">
// //         <div className="min-w-80">
// //           <CartTotal />
// //         </div>

// //         <div className="mt-6">
// //           <Title text1="PAYMENT" text2="METHOD" />
// //           <div className="flex flex-wrap gap-4 mt-4">
// //             {paymentMethods.map((item, idx) => {
// //               const isSelected = method === item.type;
// //               return (
// //                 <div
// //                   key={idx}
// //                   onClick={() => setMethod(item.type)}
// //                   className={`flex items-center gap-3 sm:gap-4 border rounded-lg p-3 px-4 min-w-[180px] flex-1 cursor-pointer transition-all duration-200 ${
// //                     isSelected
// //                       ? "border-emerald-500 shadow-md bg-emerald-50"
// //                       : "border-gray-300 bg-white hover:border-emerald-500 hover:shadow-sm"
// //                   }`}
// //                 >
// //                   <p
// //                     className={`min-w-3.5 h-3.5 rounded-full border ${
// //                       isSelected
// //                         ? "bg-emerald-500 border-emerald-500"
// //                         : "border-gray-400"
// //                     }`}
// //                   ></p>
// //                   {item.img ? (
// //                     <img
// //                       className="object-contain h-5 mx-2 sm:h-6 sm:mx-4"
// //                       src={item.img}
// //                       alt={item.type}
// //                     />
// //                   ) : (
// //                     <p className="text-sm font-medium text-gray-600 sm:text-base">
// //                       {item.label}
// //                     </p>
// //                   )}
// //                 </div>
// //               );
// //             })}
// //           </div>

// //           <div className="w-full mt-8 text-end">
// //             <button
// //               type="submit"
// //               className="px-16 py-3 text-sm text-white transition-all duration-200 bg-black rounded -lg hover:bg-emerald-700"
// //             >
// //               PLACE ORDER
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </form>
// //   );
// // };

// // export default PlaceOrder;


// // import React, { useState, useContext } from "react";
// // import Title from "../components/Title";
// // import CartTotal from "../components/CartTotal";
// // import { assets } from "../assets/assets";
// // import { useNavigate } from "react-router-dom";
// // import axios from "axios";
// // import { ShopContext } from "../context/ShopContext";

// // const PlaceOrder = () => {
// //   const navigate = useNavigate();
// //   const {
// //     backend_Url,
// //     token,
// //     cartItems,
// //     setCartItems,
// //     getCartAmount,
// //     delivery_fee,
// //     products,
// //   } = useContext(ShopContext);

// //   const [method, setMethod] = useState("cod");
// //   const [formData, setFormData] = useState({
// //     firstName: "",
// //     lastName: "",
// //     email: "",
// //     street: "",
// //     city: "",
// //     state: "",
// //     zipcode: "",
// //     country: "",
// //     phone: "",
// //   });

// //   const onChangeHandler = (event) => {
// //     const { name, value } = event.target;
// //     setFormData((prev) => ({ ...prev, [name]: value }));
// //   };

// //   const onSubmitHandler = async (event) => {
// //     event.preventDefault();

// //     try {
// //       const orderItems = [];

// //       // Prepare items array
// //       for (const productId in cartItems) {
// //         for (const size in cartItems[productId]) {
// //           if (cartItems[productId][size] > 0) {
// //             const itemInfo = structuredClone(
// //               products.find((p) => p._id === productId)
// //             );
// //             if (itemInfo) {
// //               itemInfo.size = size;
// //               itemInfo.quantity = cartItems[productId][size];
// //               orderItems.push(itemInfo);
// //             }
// //           }
// //         }
// //       }

// //       const amount = getCartAmount() + delivery_fee;

// //       const address = { ...formData };

// //       const orderData = {
// //         userId: localStorage.getItem("userId"),
// //         items: orderItems,
// //         amount,
// //         address,
// //         paymentMethod: method,
// //       };

// //       const response = await axios.post(
// //         `${backend_Url}/api/order/place`,
// //         orderData,
// //         {
// //           headers: {
// //             Authorization: `Bearer ${token}`,
// //             "Content-Type": "application/json",
// //           },
// //         }
// //       );

// //       if (response.data.success) {
// //         alert("✅ Order placed successfully!");
// //         setCartItems({});
// //         navigate("/orders");
// //       } else {
// //         alert("⚠️ " + response.data.message);
// //       }
// //     } catch (error) {
// //       console.error("Order Error:", error);
// //       alert("❌ Failed to place order. Please try again later.");
// //     }
// //   };

// //   const paymentMethods = [
// //     { type: "cod", label: "Cash on Delivery" },
// //     { type: "qr", label: "QR / UPI Payment", img: assets.pay },
// //     { type: "stripe", label: "Stripe", img: assets.stripe },
// //     { type: "razorpay", label: "Razorpay", img: assets.razorpay },
// //   ];

// //   return (
// //     <form
// //       onSubmit={onSubmitHandler}
// //       className="flex flex-col sm:flex-row justify-between gap-6 pt-5 sm:pt-14 min-h-[80vh] border-t bg-gray-50 px-4 sm:px-8 lg:px-16"
// //     >
// //       {/* LEFT SIDE - DELIVERY FORM */}
// //       <div className="flex flex-col gap-4 w-full sm:max-w-[480px] bg-white p-6 rounded-xl shadow-md">
// //         <div className="mb-3 text-xl sm:text-2xl">
// //           <Title text1="DELIVERY" text2="INFORMATION" />
// //         </div>

// //         {[
// //           ["firstName", "First Name"],
// //           ["lastName", "Last Name"],
// //           ["email", "E-mail Address", "email"],
// //           ["street", "Street"],
// //           ["city", "City"],
// //           ["state", "State"],
// //           ["zipcode", "Zip Code", "number"],
// //           ["country", "Country"],
// //           ["phone", "Contact Number", "number"],
// //         ].map(([name, placeholder, type = "text"], idx) => (
// //           <input
// //             key={idx}
// //             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
// //             type={type}
// //             placeholder={placeholder}
// //             onChange={onChangeHandler}
// //             name={name}
// //             value={formData[name]}
// //             required
// //           />
// //         ))}
// //       </div>

// //       {/* RIGHT SIDE - PAYMENT & SUMMARY */}
// //       <div className="flex flex-col gap-8 mt-8 sm:mt-0 w-full sm:max-w-[480px]">
// //         <CartTotal />

// //         <div className="mt-6">
// //           <Title text1="PAYMENT" text2="METHOD" />
// //           <div className="flex flex-wrap gap-4 mt-4">
// //             {paymentMethods.map((item, idx) => {
// //               const isSelected = method === item.type;
// //               return (
// //                 <div
// //                   key={idx}
// //                   onClick={() => setMethod(item.type)}
// //                   className={`flex items-center gap-3 sm:gap-4 border rounded-lg p-3 px-4 min-w-[180px] flex-1 cursor-pointer transition-all duration-200 ${
// //                     isSelected
// //                       ? "border-emerald-500 shadow-md bg-emerald-50"
// //                       : "border-gray-300 bg-white hover:border-emerald-500 hover:shadow-sm"
// //                   }`}
// //                 >
// //                   <span
// //                     className={`min-w-3.5 h-3.5 rounded-full border ${
// //                       isSelected
// //                         ? "bg-emerald-500 border-emerald-500"
// //                         : "border-gray-400"
// //                     }`}
// //                   ></span>
// //                   {item.img ? (
// //                     <img
// //                       className="object-contain h-5 mx-2 sm:h-6 sm:mx-4"
// //                       src={item.img}
// //                       alt={item.type}
// //                     />
// //                   ) : (
// //                     <p className="text-sm font-medium text-gray-600 sm:text-base">
// //                       {item.label}
// //                     </p>
// //                   )}
// //                 </div>
// //               );
// //             })}
// //           </div>

// //           <div className="w-full mt-8 text-end">
// //             <button
// //               type="submit"
// //               className="px-16 py-3 text-sm text-white transition-all duration-200 rounded-lg bg-emerald-600 hover:bg-emerald-700"
// //             >
// //               PLACE ORDER
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </form>
// //   );
// // };

// // export default PlaceOrder;

// import React, { useState, useContext } from "react";
// import Title from "../components/Title";
// import CartTotal from "../components/CartTotal";
// import { assets } from "../assets/assets";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { ShopContext } from "../context/ShopContext";

// const PlaceOrder = () => {
//   const navigate = useNavigate();
//   const {
//     backend_Url,
//     token,
//     cartItems,
//     setCartItems,
//     getCartAmount,
//     delivery_fee,
//     products,
//   } = useContext(ShopContext);

//   const [method, setMethod] = useState("cod");
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     street: "",
//     city: "",
//     state: "",
//     zipcode: "",
//     country: "",
//     phone: "",
//   });

//   const onChangeHandler = (event) => {
//     const { name, value } = event.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const onSubmitHandler = async (event) => {
//     event.preventDefault();

//     try {
//       const orderItems = [];

//       // Prepare items array
//       for (const productId in cartItems) {
//         for (const size in cartItems[productId]) {
//           if (cartItems[productId][size] > 0) {
//             const itemInfo = structuredClone(
//               products.find((p) => p._id === productId)
//             );
//             if (itemInfo) {
//               itemInfo.size = size;
//               itemInfo.quantity = cartItems[productId][size];
//               orderItems.push(itemInfo);
//             }
//           }
//         }
//       }

//       const amount = getCartAmount() + delivery_fee;
//       const address = { ...formData };

//       const orderData = {
//         userId: localStorage.getItem("userId"),
//         items: orderItems,
//         amount,
//         address,
//         paymentMethod: method,
//       };

//       const response = await axios.post(
//         `${backend_Url}/api/order/place`,
//         orderData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       if (response.data.success) {
//         alert("✅ Order placed successfully!");
//         setCartItems({});
//         navigate("/orders");
//       } else {
//         alert("⚠️ " + response.data.message);
//       }
//     } catch (error) {
//       console.error("Order Error:", error);
//       alert("❌ Failed to place order. Please try again later.");
//     }
//   };

//   const paymentMethods = [
//     { type: "cod", label: "Cash on Delivery" },
//     { type: "qr", label: "QR / UPI Payment", img: assets.pay },
//     { type: "stripe", label: "Stripe", img: assets.stripe },
//     { type: "razorpay", label: "Razorpay", img: assets.razorpay },
//   ];

//   return (
//     <form
//       onSubmit={onSubmitHandler}
//       className="flex flex-col sm:flex-row justify-between gap-6 pt-5 sm:pt-14 min-h-[80vh] border-t bg-gray-50 px-4 sm:px-8 lg:px-16"
//     >
//       {/* LEFT SIDE - DELIVERY FORM */}
//       <div className="flex flex-col gap-4 w-full sm:max-w-[480px] bg-white p-6 rounded-xl shadow-md">
//         <div className="mb-3 text-xl sm:text-2xl">
//           <Title text1="DELIVERY" text2="INFORMATION" />
//         </div>

//         {/* Name Row */}
//         <div className="flex flex-col gap-4 sm:flex-row">
//           <input
//             type="text"
//             placeholder="First Name"
//             name="firstName"
//             value={formData.firstName}
//             onChange={onChangeHandler}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
//           />
//           <input
//             type="text"
//             placeholder="Last Name"
//             name="lastName"
//             value={formData.lastName}
//             onChange={onChangeHandler}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
//           />
//         </div>

//         {/* Email */}
//         <input
//           type="email"
//           placeholder="Email Address"
//           name="email"
//           value={formData.email}
//           onChange={onChangeHandler}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
//         />

//         {/* Street */}
//         <input
//           type="text"
//           placeholder="Street"
//           name="street"
//           value={formData.street}
//           onChange={onChangeHandler}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
//         />

//         {/* City + State */}
//         <div className="flex flex-col gap-4 sm:flex-row">
//           <input
//             type="text"
//             placeholder="City"
//             name="city"
//             value={formData.city}
//             onChange={onChangeHandler}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
//           />
//           <input
//             type="text"
//             placeholder="State"
//             name="state"
//             value={formData.state}
//             onChange={onChangeHandler}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
//           />
//         </div>

//         {/* Zip + Country */}
//         <div className="flex flex-col gap-4 sm:flex-row">
//           <input
//             type="number"
//             placeholder="Zip Code"
//             name="zipcode"
//             value={formData.zipcode}
//             onChange={onChangeHandler}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
//           />
//           <input
//             type="text"
//             placeholder="Country"
//             name="country"
//             value={formData.country}
//             onChange={onChangeHandler}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
//           />
//         </div>

//         {/* Phone */}
//         <input
//           type="number"
//           placeholder="Contact Number"
//           name="phone"
//           value={formData.phone}
//           onChange={onChangeHandler}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
//         />
//       </div>

//       {/* RIGHT SIDE - PAYMENT & SUMMARY */}
//       <div className="flex flex-col gap-8 mt-8 sm:mt-0 w-full sm:max-w-[480px]">
//         <CartTotal />

//         <div className="mt-6">
//           <Title text1="PAYMENT" text2="METHOD" />
//           <div className="flex flex-wrap gap-4 mt-4">
//             {paymentMethods.map((item, idx) => {
//               const isSelected = method === item.type;
//               return (
//                 <div
//                   key={idx}
//                   onClick={() => setMethod(item.type)}
//                   className={`flex items-center gap-3 sm:gap-4 border rounded-lg p-3 px-4 min-w-[180px] flex-1 cursor-pointer transition-all duration-200 ${
//                     isSelected
//                       ? "border-emerald-500 shadow-md bg-emerald-50"
//                       : "border-gray-300 bg-white hover:border-emerald-500 hover:shadow-sm"
//                   }`}
//                 >
//                   <span
//                     className={`min-w-3.5 h-3.5 rounded-full border ${
//                       isSelected
//                         ? "bg-emerald-500 border-emerald-500"
//                         : "border-gray-400"
//                     }`}
//                   ></span>
//                   {item.img ? (
//                     <img
//                       className="object-contain h-5 mx-2 sm:h-6 sm:mx-4"
//                       src={item.img}
//                       alt={item.type}
//                     />
//                   ) : (
//                     <p className="text-sm font-medium text-gray-600 sm:text-base">
//                       {item.label}
//                     </p>
//                   )}
//                 </div>
//               );
//             })}
//           </div>

//           <div className="w-full mt-8 text-end">
//             <button
//               type="submit"
//               className="px-16 py-3 text-sm text-white transition-all duration-200 rounded-lg bg-emerald-600 hover:bg-emerald-700"
//             >
//               PLACE ORDER
//             </button>
//           </div>
//         </div>
//       </div>
//     </form>
//   );
// };

// export default PlaceOrder;

// import React, { useState, useContext } from "react";
// import Title from "../components/Title";
// import CartTotal from "../components/CartTotal";
// import { assets } from "../assets/assets";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { ShopContext } from "../context/ShopContext";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const PlaceOrder = () => {
//   const navigate = useNavigate();
//   const {
//     backend_Url,
//     token,
//     cartItems,
//     setCartItems,
//     getCartAmount,
//     delivery_fee,
//     products,
//   } = useContext(ShopContext);

//   const [method, setMethod] = useState("cod");
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     street: "",
//     city: "",
//     state: "",
//     zipcode: "",
//     country: "",
//     phone: "",
//   });

//   // Handle form input changes
//   const onChangeHandler = (event) => {
//     const { name, value } = event.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   // Submit order
//   const onSubmitHandler = async (event) => {
//     event.preventDefault();

//     if (!token) {
//       toast.error("❌ You must be logged in to place an order!");
//       console.log("No token found, user not logged in");
//       return;
//     }

//     const orderItems = [];

//     // Prepare items array
//     for (const productId in cartItems) {
//       for (const size in cartItems[productId]) {
//         if (cartItems[productId][size] > 0) {
//           const itemInfo = structuredClone(
//             products.find((p) => p._id === productId)
//           );
//           if (itemInfo) {
//             itemInfo.size = size;
//             itemInfo.quantity = cartItems[productId][size];
//             orderItems.push(itemInfo);
//           }
//         }
//       }
//     }

//     if (orderItems.length === 0) {
//       toast.error("❌ Your cart is empty!");
//       console.log("Cart items are empty:", cartItems);
//       return;
//     }

//     const amount = getCartAmount() + delivery_fee;
//     const address = { ...formData };
//     const userId = JSON.parse(localStorage.getItem("user"))?._id;

//     // const userId = localStorage.getItem("userId");

//     const orderData = {
//       userId,
//       items: orderItems,
//       amount,
//       address,
//       paymentMethod: method,
//     };

//     // console.log("=== Placing Order ===");
//     // console.log("Token:", token);
//     // console.log("Order Items:", orderItems);
//     // console.log("Order Data:", orderData);

//     try {
//       const response = await axios.post(
//         `${backend_Url}/api/order/place`,
//         orderData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       console.log("Backend Response:", response.data);

//       if (response.data.success) {
//         alert("✅ Order placed successfully!");
//         setCartItems({});
//         navigate("/orders");
//       } else {
//         toast.error("⚠️ " + response.data.message);
//       }
//     } catch (error) {
//       console.error("Order Error:", error);
//       if (error.response) {
//         console.log("Backend response error:", error.response.data);
//         alert("❌ " + error.response.data.message || "Failed to place order");
//       } else {
//         alert("❌ Failed to place order. Please check console for details.");
//       }
//     }
//   };

//   const paymentMethods = [
//     { type: "cod", label: "Cash on Delivery" },
//     { type: "qr", label: "QR / UPI Payment", img: assets.pay },
//     { type: "stripe", label: "Stripe", img: assets.stripe },
//     { type: "razorpay", label: "Razorpay", img: assets.razorpay },
//   ];

//   return (
//     <form
//       onSubmit={onSubmitHandler}
//       className="flex flex-col sm:flex-row justify-between gap-6 pt-5 sm:pt-14 min-h-[80vh] border-t bg-gray-50 px-4 sm:px-8 lg:px-16"
//     >
//       {/* LEFT SIDE - DELIVERY FORM */}
//       <div className="flex flex-col gap-4 w-full sm:max-w-[480px] bg-white p-6 rounded-xl shadow-md">
//         <div className="mb-3 text-xl sm:text-2xl">
//           <Title text1="DELIVERY" text2="INFORMATION" />
//         </div>

//         {/* Name Row */}
//         <div className="flex flex-col gap-4 sm:flex-row">
//           <input
//             type="text"
//             placeholder="First Name"
//             name="firstName"
//             value={formData.firstName}
//             onChange={onChangeHandler}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
//           />
//           <input
//             type="text"
//             placeholder="Last Name"
//             name="lastName"
//             value={formData.lastName}
//             onChange={onChangeHandler}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
//           />
//         </div>

//         {/* Email */}
//         <input
//           type="email"
//           placeholder="Email Address"
//           name="email"
//           value={formData.email}
//           onChange={onChangeHandler}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
//         />

//         {/* Street */}
//         <input
//           type="text"
//           placeholder="Street"
//           name="street"
//           value={formData.street}
//           onChange={onChangeHandler}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
//         />

//         {/* City + State */}
//         <div className="flex flex-col gap-4 sm:flex-row">
//           <input
//             type="text"
//             placeholder="City"
//             name="city"
//             value={formData.city}
//             onChange={onChangeHandler}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
//           />
//           <input
//             type="text"
//             placeholder="State"
//             name="state"
//             value={formData.state}
//             onChange={onChangeHandler}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
//           />
//         </div>

//         {/* Zip + Country */}
//         <div className="flex flex-col gap-4 sm:flex-row">
//           <input
//             type="number"
//             placeholder="Zip Code"
//             name="zipcode"
//             value={formData.zipcode}
//             onChange={onChangeHandler}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
//           />
//           <input
//             type="text"
//             placeholder="Country"
//             name="country"
//             value={formData.country}
//             onChange={onChangeHandler}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
//           />
//         </div>

//         {/* Phone */}
//         <input
//           type="number"
//           placeholder="Contact Number"
//           name="phone"
//           value={formData.phone}
//           onChange={onChangeHandler}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
//         />
//       </div>

//       {/* RIGHT SIDE - PAYMENT & SUMMARY */}
//       <div className="flex flex-col gap-8 mt-8 sm:mt-0 w-full sm:max-w-[480px]">
//         <CartTotal />

//         <div className="mt-6">
//           <Title text1="PAYMENT" text2="METHOD" />
//           <div className="flex flex-wrap gap-4 mt-4">
//             {paymentMethods.map((item, idx) => {
//               const isSelected = method === item.type;
//               return (
//                 <div
//                   key={idx}
//                   onClick={() => setMethod(item.type)}
//                   className={`flex items-center gap-3 sm:gap-4 border rounded-lg p-3 px-4 min-w-[180px] flex-1 cursor-pointer transition-all duration-200 ${
//                     isSelected
//                       ? "border-emerald-500 shadow-md bg-emerald-50"
//                       : "border-gray-300 bg-white hover:border-emerald-500 hover:shadow-sm"
//                   }`}
//                 >
//                   <span
//                     className={`min-w-3.5 h-3.5 rounded-full border ${
//                       isSelected
//                         ? "bg-emerald-500 border-emerald-500"
//                         : "border-gray-400"
//                     }`}
//                   ></span>
//                   {item.img ? (
//                     <img
//                       className="object-contain h-5 mx-2 sm:h-6 sm:mx-4"
//                       src={item.img}
//                       alt={item.type}
//                     />
//                   ) : (
//                     <p className="text-sm font-medium text-gray-600 sm:text-base">
//                       {item.label}
//                     </p>
//                   )}
//                 </div>
//               );
//             })}
//           </div>

//           <div className="w-full mt-8 text-end">
//             <button
//               type="submit"
//               className="px-16 py-3 text-sm text-white transition-all duration-200 rounded-lg bg-emerald-600 hover:bg-emerald-700"
//             >
//               PLACE ORDER
//             </button>
//           </div>
//         </div>
//       </div>
//     </form>
//   );
// };

// export default PlaceOrder;

import React, { useState, useContext } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ShopContext } from "../context/ShopContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const PlaceOrder = () => {
  const navigate = useNavigate();
  const {
    backend_Url,
    token,
    cartItems,
    setCartItems,
    getCartAmount,
    delivery_fee,
    products,
  } = useContext(ShopContext);

  const [method, setMethod] = useState("cod");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  // Handle form input changes
  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit order
  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!token) {
      toast.error("❌ You must be logged in to place an order!");
      console.log("No token found, user not logged in");
      return;
    }

    const orderItems = [];

    // Prepare items array
    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        if (cartItems[productId][size] > 0) {
          const itemInfo = structuredClone(
            products.find((p) => p._id === productId)
          );
          if (itemInfo) {
            itemInfo.size = size;
            itemInfo.quantity = cartItems[productId][size];
            orderItems.push(itemInfo);
          }
        }
      }
    }

    if (orderItems.length === 0) {
      toast.error("❌ Your cart is empty!");
      console.log("Cart items are empty:", cartItems);
      return;
    }

    const amount = getCartAmount() + delivery_fee;
    const address = { ...formData };

    // ✅ Fixed userId issue
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user?._id) {
      toast.error("❌ User not logged in properly!");
      return;
    }
    const userId = user._id;

    const orderData = {
      userId,
      items: orderItems,
      amount,
      address,
      paymentMethod: method,
    };

    try {
      const response = await axios.post(
        `${backend_Url}/api/order/place`,
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Backend Response:", response.data);

      if (response.data.success) {
        alert("✅ Order placed successfully!");
        setCartItems({});
        navigate("/orders");
      } else {
        toast.error("⚠️ " + response.data.message);
      }
    } catch (error) {
      console.error("Order Error:", error);
      if (error.response) {
        console.log("Backend response error:", error.response.data);
        alert("❌ " + error.response.data.message || "Failed to place order");
      } else {
        alert("❌ Failed to place order. Please check console for details.");
      }
    }
  };

  const paymentMethods = [
    { type: "cod", label: "Cash on Delivery" },
    { type: "qr", label: "QR / UPI Payment", img: assets.pay },
    { type: "stripe", label: "Stripe", img: assets.stripe },
    { type: "razorpay", label: "Razorpay", img: assets.razorpay },
  ];

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col sm:flex-row justify-between gap-6 pt-5 sm:pt-14 min-h-[80vh] border-t bg-gray-50 px-4 sm:px-8 lg:px-16"
    >
      {/* LEFT SIDE - DELIVERY FORM */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px] bg-white p-6 rounded-xl shadow-md">
        <div className="mb-3 text-xl sm:text-2xl">
          <Title text1="DELIVERY" text2="INFORMATION" />
        </div>

        {/* Name Row */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <input
            type="text"
            placeholder="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={onChangeHandler}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
          />
          <input
            type="text"
            placeholder="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={onChangeHandler}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
          />
        </div>

        {/* Email */}
        <input
          type="email"
          placeholder="Email Address"
          name="email"
          value={formData.email}
          onChange={onChangeHandler}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
        />

        {/* Street */}
        <input
          type="text"
          placeholder="Street"
          name="street"
          value={formData.street}
          onChange={onChangeHandler}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
        />

        {/* City + State */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <input
            type="text"
            placeholder="City"
            name="city"
            value={formData.city}
            onChange={onChangeHandler}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
          />
          <input
            type="text"
            placeholder="State"
            name="state"
            value={formData.state}
            onChange={onChangeHandler}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
          />
        </div>

        {/* Zip + Country */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <input
            type="number"
            placeholder="Zip Code"
            name="zipcode"
            value={formData.zipcode}
            onChange={onChangeHandler}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
          />
          <input
            type="text"
            placeholder="Country"
            name="country"
            value={formData.country}
            onChange={onChangeHandler}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none sm:w-1/2 focus:ring-2 focus:ring-emerald-400"
          />
        </div>

        {/* Phone */}
        <input
          type="number"
          placeholder="Contact Number"
          name="phone"
          value={formData.phone}
          onChange={onChangeHandler}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
        />
      </div>

      {/* RIGHT SIDE - PAYMENT & SUMMARY */}
      <div className="flex flex-col gap-8 mt-8 sm:mt-0 w-full sm:max-w-[480px]">
        <CartTotal />

        <div className="mt-6">
          <Title text1="PAYMENT" text2="METHOD" />
          <div className="flex flex-wrap gap-4 mt-4">
            {paymentMethods.map((item, idx) => {
              const isSelected = method === item.type;
              return (
                <div
                  key={idx}
                  onClick={() => setMethod(item.type)}
                  className={`flex items-center gap-3 sm:gap-4 border rounded-lg p-3 px-4 min-w-[180px] flex-1 cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? "border-emerald-500 shadow-md bg-emerald-50"
                      : "border-gray-300 bg-white hover:border-emerald-500 hover:shadow-sm"
                  }`}
                >
                  <span
                    className={`min-w-3.5 h-3.5 rounded-full border ${
                      isSelected
                        ? "bg-emerald-500 border-emerald-500"
                        : "border-gray-400"
                    }`}
                  ></span>
                  {item.img ? (
                    <img
                      className="object-contain h-5 mx-2 sm:h-6 sm:mx-4"
                      src={item.img}
                      alt={item.type}
                    />
                  ) : (
                    <p className="text-sm font-medium text-gray-600 sm:text-base">
                      {item.label}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="w-full mt-8 text-end">
            <button
              type="submit"
              className="px-16 py-3 text-sm text-white transition-all duration-200 rounded-lg bg-emerald-600 hover:bg-emerald-700"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
