// // import React, { useContext , useState , useEffect } from "react";
// // import { ShopContext } from "../context/ShopContext";
// // import Title from "../components/Title";
// // import axios from "axios";

// // const Orders = () => {
// //   const { backend_Url, token, currency } = useContext(ShopContext);

// //   const [orderData, setorderData] = useState([])

// //   const loadOrderData = async () => {
// //     try {
// //       if (!token) {
// //         return null
// //       }

// //         const response = await axios.post(backend_Url + '/api/order/userorders', {} , {
// //             headers: {
// //               Authorization: `Bearer ${token}`,
// //               "Content-Type": "application/json",
// //             },
// //           } )
// //           if(response.data.success){
// //             let allOrdersItem = []
// //             response.data.orders.map((order)=>{
// //               order.items.map((item)=> {
// //                 item['status'] = order.status
// //                 item['payment'] = order.payment
// //                 item['paymentMethod'] = order.paymentMethod
// //                 item['date'] = order.date
// //                 allOrdersItem.push(item)


// //               })
// //             })
// //             console.log(allOrdersItem);
            
// //           }
// //           setorderData(response.data);
          

// //     } catch (error) {
// //       console.log(error);
      
// //     }
// //   }

// //   useEffect(() => {
// //     loadOrderData()
// //   } , [token])

// //   return (
// //     <div className="min-h-screen px-4 pt-16 border-t sm:px-8 lg:px-20 bg-gray-50">
// //       {/* Heading */}
// //       <div className="mb-10 text-3xl font-bold text-gray-800">
// //         <Title text1={"MY"} text2={"ORDERS"} />
// //       </div>

// //       <div className="space-y-6">
// //         {orderData.map((item, index) => (
// //           <div
// //             key={index}
// //             className="flex flex-col gap-6 p-6 transition bg-white border shadow-md hover:shadow-lg rounded-xl md:flex-row md:items-center md:justify-between"
// //           >
// //             {/* Left side */}
// //             <div className="flex items-start gap-6 text-sm">
// //               <img
// //                 className="object-cover w-20 h-20 border rounded-lg"
// //                 src={item.image[0]}
// //                 alt={item.name}
// //               />
// //               <div>
// //                 <p className="text-lg font-semibold text-gray-900">
// //                   {item.name}
// //                 </p>
// //                 <div className="flex flex-wrap items-center gap-4 mt-2 text-base text-gray-600">
// //                   <p className="font-semibold text-indigo-600">
// //                     {currency}
// //                     {item.price}
// //                   </p>
// //                   <p>
// //                     Qty: <span className="font-medium">1</span>
// //                   </p>
// //                   <p>
// //                     Size: <span className="font-medium">M</span>
// //                   </p>
// //                 </div>
// //                 <p className="mt-2 text-sm text-gray-500">
// //                   Date: <span className="text-gray-400">15 Aug, 2025</span>
// //                 </p>
// //               </div>
// //             </div>

// //             {/* Right side */}
// //             <div className="flex flex-col gap-4 md:w-1/2 md:flex-row md:items-center md:justify-between">
// //               {/* Status */}
// //               <div className="flex items-center gap-2">
// //                 <span className="w-3 h-3 bg-green-500 rounded-full"></span>
// //                 <p className="text-sm font-medium text-green-600 md:text-base">
// //                   Ready to Ship
// //                 </p>
// //               </div>

// //               {/* Track order button */}
// //               <button className="px-5 py-2 text-sm font-medium text-indigo-600 transition border border-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white">
// //                 Track Order
// //               </button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Orders;



// // import React, { useContext, useState, useEffect } from "react";
// // import { ShopContext } from "../context/ShopContext";
// // import Title from "../components/Title";
// // import axios from "axios";

// // const Orders = () => {
// //   const { backend_Url, token, currency } = useContext(ShopContext);
// //   const [orderData, setOrderData] = useState([]);

// // //  const loadOrderData = async () => {
// // //   try {
// // //     if (!token) return;

// // //     const userId = localStorage.getItem("userId"); // ✅ get userId from localStorage
// // //     const response = await axios.post(
// // //       backend_Url + "/api/order/userorders",
// // //       { userId }, // ✅ send the userId here
// // //       {
// // //         headers: {
// // //           Authorization: `Bearer ${token}`,
// // //           "Content-Type": "application/json",
// // //         },
// // //       }
// // //     );

// // //     if (response.data.success) {
// // //       let allOrdersItem = [];

// // //       response.data.orders.forEach((order) => {
// // //         order.items.forEach((item) => {
// // //           allOrdersItem.push({
// // //             ...item,
// // //             status: order.status,
// // //             payment: order.payment,
// // //             paymentMethod: order.paymentMethod,
// // //             date: order.date,
// // //           });
// // //         });
// // //       });

// // //       console.log("✅ Flattened Orders:", allOrdersItem);
// // //       setOrderData(allOrdersItem);
// // //     } else {
// // //       console.warn("⚠️ No orders found");
// // //     }
// // //   } catch (error) {
// // //     console.error("❌ Error loading orders:", error);
// // //   }
// // // };

// // const loadOrderData = async () => {
// //   try {
// //     if (!token) {
// //       console.warn("🚫 No token found, skipping loadOrderData");
// //       return;
// //     }

// //     const userId = localStorage.getItem("userId");
// //     console.log("🟢 Loading orders for userId:", userId);

// //     const response = await axios.post(
// //       backend_Url + "/api/order/userorders",
// //       { userId }, // ✅ send userId
// //       {
// //         headers: {
// //           Authorization: `Bearer ${token}`,
// //           "Content-Type": "application/json",
// //         },
// //       }
// //     );

// //     console.log("🟠 Backend response:", response.data);

// //     if (response.data.success) {
// //       let allOrdersItem = [];

// //       response.data.orders.forEach((order) => {
// //         order.items.forEach((item) => {
// //           allOrdersItem.push({
// //             ...item,
// //             status: order.status,
// //             payment: order.payment,
// //             paymentMethod: order.paymentMethod,
// //             date: order.date,
// //           });
// //         });
// //       });

// //       console.log("✅ Flattened Orders:", allOrdersItem);
// //       setOrderData(allOrdersItem);
// //     } else {
// //       console.warn("⚠️ No orders found or success=false");
// //     }
// //   } catch (error) {
// //     console.error("❌ Error loading orders:", error);
// //   }
// // };


// //   useEffect(() => {
// //     loadOrderData();
// //   }, [token]);

// //   return (
// //     <div className="min-h-screen px-4 pt-16 border-t sm:px-8 lg:px-20 bg-gray-50">
// //       <div className="mb-10 text-3xl font-bold text-gray-800">
// //         <Title text1="MY" text2="ORDERS" />
// //       </div>

// //       <div className="space-y-6">
// //         {orderData.length === 0 ? (
// //           <p className="mt-20 text-lg text-center text-gray-500">
// //             🛍️ You have no orders yet.
// //           </p>
// //         ) : (
// //           orderData.map((item, index) => (
// //             <div
// //               key={index}
// //               className="flex flex-col gap-6 p-6 transition bg-white border shadow-md hover:shadow-lg rounded-xl md:flex-row md:items-center md:justify-between"
// //             >
// //               {/* Left side */}
// //               <div className="flex items-start gap-6 text-sm">
// //                 <img
// //                   className="object-cover w-20 h-20 border rounded-lg"
// //                   src={item.image[0]}
// //                   alt={item.name}
// //                 />
// //                 <div>
// //                   <p className="text-lg font-semibold text-gray-900">
// //                     {item.name}
// //                   </p>
// //                   <div className="flex flex-wrap items-center gap-4 mt-2 text-base text-gray-600">
// //                     <p className="font-semibold text-indigo-600">
// //                       {currency}
// //                       {item.price}
// //                     </p>
// //                     <p>
// //                       Qty:{" "}
// //                       <span className="font-medium">{item.quantity || 1}</span>
// //                     </p>
// //                     <p>
// //                       Size:{" "}
// //                       <span className="font-medium">{item.size || "M"}</span>
// //                     </p>
// //                   </div>
// //                   <p className="mt-2 text-sm text-gray-500">
// //                     Date:{" "}
// //                     <span className="text-gray-400">
// //                       {new Date(item.date).toLocaleDateString()}
// //                     </span>
// //                   </p>
// //                 </div>
// //               </div>

// //               {/* Right side */}
// //               <div className="flex flex-col gap-4 md:w-1/2 md:flex-row md:items-center md:justify-between">
// //                 <div className="flex items-center gap-2">
// //                   <span
// //                     className={`w-3 h-3 rounded-full ${
// //                       item.status === "Delivered"
// //                         ? "bg-green-500"
// //                         : item.status === "Pending"
// //                         ? "bg-yellow-400"
// //                         : "bg-gray-400"
// //                     }`}
// //                   ></span>
// //                   <p
// //                     className={`text-sm md:text-base font-medium ${
// //                       item.status === "Delivered"
// //                         ? "text-green-600"
// //                         : item.status === "Pending"
// //                         ? "text-yellow-600"
// //                         : "text-gray-600"
// //                     }`}
// //                   >
// //                     {item.status}
// //                   </p>
// //                 </div>

// //                 <button className="px-5 py-2 text-sm font-medium text-indigo-600 transition border border-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white">
// //                   Track Order
// //                 </button>
// //               </div>
// //             </div>
// //           ))
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Orders;




// import React, { useContext, useState, useEffect } from "react";
// import { ShopContext } from "../context/ShopContext";
// import Title from "../components/Title";
// import axios from "axios";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const Orders = () => {
//   const { backend_Url, token, currency } = useContext(ShopContext);
//   const [orderData, setOrderData] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const loadOrderData = async () => {
//     if (!token) {
//       // toast.warning("Please login to view your orders.");
//       return;
//     }

//     try {
//       setLoading(true);
//       const userId = localStorage.getItem("userId");

//       const response = await axios.post(
//         `${backend_Url}/api/order/userorders`,
//         { userId },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       if (response.data.success) {
//         const allOrdersItem = [];

//         response.data.orders.forEach((order) => {
//           order.items.forEach((item) => {
//             allOrdersItem.push({
//               ...item,
//               status: order.status,
//               payment: order.payment,
//               paymentMethod: order.paymentMethod,
//               date: order.date,
//             });
//           });
//         });

//         setOrderData(allOrdersItem);
//         toast.success("Your orders have been loaded successfully!");
//       } else {
//         toast.info("No orders found for your account.");
//       }
//     } catch (error) {
//       console.error("Error loading orders:", error);
//       toast.error("Failed to load your orders. Please try again later.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadOrderData();
//   }, [token]);

//   return (
//     <div className="min-h-screen px-4 pt-16 border-t sm:px-8 lg:px-20 bg-gray-50">
//       <ToastContainer position="top-center" autoClose={2000} hideProgressBar />
//       <div className="mb-10 text-3xl font-bold text-gray-800">
//         <Title text1="MY" text2="ORDERS" />
//       </div>

//       {/* Loading State */}
//       {loading ? (
//         <p className="mt-20 text-lg text-center text-gray-500">
//           ⏳ Loading your orders...
//         </p>
//       ) : orderData.length === 0 ? (
//         <p className="mt-20 text-lg text-center text-gray-500">
//           🛍️ You have no orders yet.
//         </p>
//       ) : (
//         <div className="space-y-6">
//           {orderData.map((item, index) => (
//             <div
//               key={index}
//               className="flex flex-col gap-6 p-6 transition bg-white border shadow-md hover:shadow-lg rounded-xl md:flex-row md:items-center md:justify-between"
//             >
//               {/* Left Side */}
//               <div className="flex items-start gap-6 text-sm">
//                 <img
//                   className="object-cover w-20 h-20 border rounded-lg"
//                   src={item.image?.[0] || "/placeholder.png"}
//                   alt={item.name}
//                 />
//                 <div>
//                   <p className="text-lg font-semibold text-gray-900">
//                     {item.name}
//                   </p>
//                   <div className="flex flex-wrap items-center gap-4 mt-2 text-base text-gray-600">
//                     <p className="font-semibold text-indigo-600">
//                       {currency}
//                       {item.price}
//                     </p>
//                     <p>
//                       Qty:{" "}
//                       <span className="font-medium">
//                         {item.quantity || 1}
//                       </span>
//                     </p>
//                     <p>
//                       Size:{" "}
//                       <span className="font-medium">
//                         {item.size || "M"}
//                       </span>
//                     </p>
//                   </div>
//                   <p className="mt-2 text-sm text-gray-500">
//                     Date:{" "}
//                     <span className="text-gray-400">
//                       {new Date(item.date).toLocaleDateString()}
//                     </span>
//                   </p>
//                   <p className="mt-2 text-sm text-gray-500">
//   Payment:&nbsp;
//   <span className="font-medium text-gray-700 capitalize">
//     {item.paymentMethod === "cod" ? "Cash on Delivery" : item.paymentMethod}
//   </span>
// </p>

//                 </div>
//               </div>

//               {/* Right Side */}
//               <div className="flex flex-col gap-4 md:w-1/2 md:flex-row md:items-center md:justify-between">
//                 <div className="flex items-center gap-2">
//                   <span
//                     className={`w-3 h-3 rounded-full ${
//                       item.status === "Delivered"
//                         ? "bg-green-500"
//                         : item.status === "Pending"
//                         ? "bg-yellow-400"
//                         : "bg-gray-400"
//                     }`}
//                   ></span>
//                   <p
//                     className={`text-sm md:text-base font-medium ${
//                       item.status === "Delivered"
//                         ? "text-green-600"
//                         : item.status === "Pending"
//                         ? "text-yellow-600"
//                         : "text-gray-600"
//                     }`}
//                   >
//                     {item.status || "Processing"}
//                   </p>
//                 </div>

//                 <button onClick={loadOrderData} className="px-5 py-2 text-sm font-medium text-indigo-600 transition border border-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white">
//                   Track Order
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Orders;

// // import React, { useContext, useState, useEffect } from "react";
// // import { ShopContext } from "../context/ShopContext";
// // import Title from "../components/Title";
// // import axios from "axios";

// // const Orders = () => {
// //   const { backend_Url, token, currency } = useContext(ShopContext);

// //   const [orderData, setOrderData] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   const loadOrderData = async () => {
// //     try {
// //       if (!token) return;

// //       setLoading(true);

// //       const response = await axios.post(
// //         `${backend_Url}/api/order/useorders`,
// //         {},
// //         {
// //           headers: {
// //             Authorization: `Bearer ${token}`,
// //             "Content-Type": "application/json",
// //           },
// //         }
// //       );

// //       // Adjust based on your API response structure
// //       setOrderData(response.data.orders || []);
// //     } catch (error) {
// //       console.error("Error fetching orders:", error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     loadOrderData();
// //   }, [token]);

// //   if (loading) {
// //     return (
// //       <div className="flex items-center justify-center min-h-screen">
// //         <p className="text-lg text-gray-600">Loading your orders...</p>
// //       </div>
// //     );
// //   }

// //   if (orderData.length === 0) {
// //     return (
// //       <div className="flex items-center justify-center min-h-screen">
// //         <p className="text-lg text-gray-600">You have no orders yet.</p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen px-4 pt-16 border-t sm:px-8 lg:px-20 bg-gray-50">
// //       {/* Heading */}
// //       <div className="mb-10 text-3xl font-bold text-gray-800">
// //         <Title text1={"MY"} text2={"ORDERS"} />
// //       </div>

// //       <div className="space-y-6">
// //         {orderData.map((item, index) => (
// //           <div
// //             key={index}
// //             className="flex flex-col gap-6 p-6 transition bg-white border shadow-md hover:shadow-lg rounded-xl md:flex-row md:items-center md:justify-between"
// //           >
// //             {/* Left side */}
// //             <div className="flex items-start gap-6 text-sm">
// //               <img
// //                 className="object-cover w-20 h-20 border rounded-lg"
// //                 src={item.image[0]}
// //                 alt={item.name}
// //               />
// //               <div>
// //                 <p className="text-lg font-semibold text-gray-900">
// //                   {item.name}
// //                 </p>
// //                 <div className="flex flex-wrap items-center gap-4 mt-2 text-base text-gray-600">
// //                   <p className="font-semibold text-indigo-600">
// //                     {currency}
// //                     {item.price}
// //                   </p>
// //                   <p>
// //                     Qty: <span className="font-medium">{item.quantity || 1}</span>
// //                   </p>
// //                   <p>
// //                     Size: <span className="font-medium">{item.size || "M"}</span>
// //                   </p>
// //                 </div>
// //                 <p className="mt-2 text-sm text-gray-500">
// //                   Date:{" "}
// //                   <span className="text-gray-400">
// //                     {new Date(item.createdAt).toLocaleDateString()}
// //                   </span>
// //                 </p>
// //               </div>
// //             </div>

// //             {/* Right side */}
// //             <div className="flex flex-col gap-4 md:w-1/2 md:flex-row md:items-center md:justify-between">
// //               {/* Status */}
// //               <div className="flex items-center gap-2">
// //                 <span
// //                   className={`w-3 h-3 rounded-full ${
// //                     item.status === "shipped"
// //                       ? "bg-green-500"
// //                       : item.status === "pending"
// //                       ? "bg-yellow-500"
// //                       : "bg-gray-400"
// //                   }`}
// //                 ></span>
// //                 <p
// //                   className={`text-sm md:text-base font-medium ${
// //                     item.status === "shipped"
// //                       ? "text-green-600"
// //                       : item.status === "pending"
// //                       ? "text-yellow-600"
// //                       : "text-gray-500"
// //                   }`}
// //                 >
// //                   {item.status === "shipped"
// //                     ? "Ready to Ship"
// //                     : item.status === "pending"
// //                     ? "Pending"
// //                     : "Processing"}
// //                 </p>
// //               </div>

// //               {/* Track order button */}
// //               <button className="px-5 py-2 text-sm font-medium text-indigo-600 transition border border-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white">
// //                 Track Order
// //               </button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Orders;


// // import React, { useContext, useState, useEffect } from "react";
// // import { ShopContext } from "../context/ShopContext";
// // import Title from "../components/Title";
// // import axios from "axios";

// // const Orders = () => {
// //   const { backend_Url, token, currency } = useContext(ShopContext);

// //   const [orderData, setOrderData] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   const loadOrderData = async () => {
// //     try {
// //       if (!token) return;

// //       setLoading(true);

// //       // Correct endpoint: /api/order/userorders
// //       const response = await axios.post(
// //         `${backend_Url}/api/order/userorders`,
// //         {},
// //         {
// //           headers: {
// //             Authorization: `Bearer ${token}`,
// //             "Content-Type": "application/json",
// //           },
// //         }
// //         if(response.data.success){
// //           let allOrdersItem = []
// //           response.data.orders.map((order)=>{
// //             order.items.map((item)=>{
// //               item['status'] = order.status
// //               item['payment'] = order.payment
// //               item['paymentMethod'] = order.paymentMethod
// //               item['date'] = order.date
// //               allOrdersItem.push(item)


// //             })
// //           })
// //           setOrderData(allOrdersItem.reverse());
          
// //         }
// //       );

// //       // Set orders from backend
// //       setOrderData(response.data.orders || []);
// //     } catch (error) {
// //       console.error("Error fetching orders:", error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     loadOrderData();
// //   }, [token]);

  

  

// //   return (
// //     <div className="min-h-screen px-4 pt-16 border-t sm:px-8 lg:px-20 bg-gray-50">
// //       {/* Heading */}
// //       <div className="mb-10 text-3xl font-bold text-gray-800">
// //         <Title text1={"MY"} text2={"ORDERS"} />
// //       </div>

// //       <div className="space-y-6">
// //         {orderData.map((item, index) => (
// //           <div
// //             key={index}
// //             className="flex flex-col gap-6 p-6 transition bg-white border shadow-md hover:shadow-lg rounded-xl md:flex-row md:items-center md:justify-between"
// //           >
// //             {/* Left side */}
// //             <div className="flex items-start gap-6 text-sm">
// //               <img
// //                 className="object-cover w-20 h-20 border rounded-lg"
// //                 src={item.items[0]?.image || ""}
// //                 alt={item.items[0]?.name || "Product"}
// //               />
// //               <div>
// //                 <p className="text-lg font-semibold text-gray-900">
// //                   {item.items[0]?.name || "Product Name"}
// //                 </p>
// //                 <div className="flex flex-wrap items-center gap-4 mt-2 text-base text-gray-600">
// //                   <p >
// //                     {currency}
// //                     {item.price}
// //                   </p>
// //                   <p>
// //                     Qty:{item.quantity}
                    
// //                   </p>
// //                   <p>
// //                     Size: {item.size}
// //                     </p>
// //                 </div>
// //                 <p className="mt-2 text-sm text-gray-500">
// //                   Date:{new Date(item.date).toDateString()}
                  
// //                 </p>
// // <p className="mt-2 text-sm text-gray-500">
// //                   Payment:{item.paymentMethod}
                  
// //                 </p>
// //               </div>
// //             </div>

// //             {/* Right side */}
// //             <div className="flex flex-col gap-4 md:w-1/2 md:flex-row md:items-center md:justify-between">
// //               {/* Status */}
// //               <div className="flex items-center gap-2">
// //                 <span
// //                   className={`w-3 h-3 rounded-full ${
// //                     item.status === "shipped"
// //                       ? "bg-green-500"
// //                       : item.status === "pending"
// //                       ? "bg-yellow-500"
// //                       : "bg-gray-400"
// //                   }`}
// //                 ></span>
// //                 <p
// //                   className={`text-sm md:text-base font-medium ${
// //                     item.status === "shipped"
// //                       ? "text-green-600"
// //                       : item.status === "pending"
// //                       ? "text-yellow-600"
// //                       : "text-gray-500"
// //                   }`}
// //                 >
// //                   {item.status === "shipped"
// //                     ? "{item.status}"
// //                     : item.status === "pending"
// //                     ? "Pending"
// //                     : "Processing"}
// //                 </p>
// //               </div>

// //               {/* Track order button */}
// //               <button onClick={loadOrderData} className="px-5 py-2 text-sm font-medium text-indigo-600 transition border border-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white">
// //                 Track Order
// //               </button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Orders;


// // import React, { useContext, useState, useEffect } from "react";
// // import { ShopContext } from "../context/ShopContext";
// // import Title from "../components/Title";
// // import axios from "axios";

// // const Orders = () => {
// //   const { backend_Url, token, currency } = useContext(ShopContext);
// //   const [orderData, setOrderData] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   const loadOrderData = async () => {
// //     try {
// //       if (!token) return;

// //       setLoading(true);

// //       const response = await axios.post(
// //         `${backend_Url}/api/order/userorders`,
// //         {},
// //         {
// //           headers: {
// //             Authorization: `Bearer ${token}`,
// //             "Content-Type": "application/json",
// //           },
// //         }
// //       );

// //       if (response.data.success) {
// //         let allOrdersItem = [];
// //         response.data.orders.forEach((order) => {
// //           order.items.forEach((item) => {
// //             item.status = order.status;
// //             item.payment = order.payment;
// //             item.paymentMethod = order.paymentMethod;
// //             item.date = order.date;
// //             allOrdersItem.push(item);
// //           });
// //         });
// //         setOrderData(allOrdersItem.reverse());
// //       }
// //     } catch (error) {
// //       console.error("Error fetching orders:", error);
// //     } finally {
// //       setLoading(false);
// //     }
// //     console.log("Fetching orders...");
// // console.log("Backend URL:", `${backend_Url}/api/order/userorders`);
// // console.log("Token:", token);
// // console.log("Response:", response.data);

// //   };

// //   useEffect(() => {
// //     loadOrderData();
// //   }, [token]);

// //   if (loading) {
// //     return (
// //       <div className="flex items-center justify-center min-h-screen">
// //         <p className="text-lg text-gray-600">Loading your orders...</p>
// //       </div>
// //     );
// //   }

// //   if (orderData.length === 0) {
// //     return (
// //       <div className="flex items-center justify-center min-h-screen">
// //         <p className="text-lg text-gray-600">You have no orders yet.</p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen px-4 pt-16 border-t sm:px-8 lg:px-20 bg-gray-50">
// //       {/* Heading */}
// //       <div className="mb-10 text-3xl font-bold text-gray-800">
// //         <Title text1={"MY"} text2={"ORDERS"} />
// //       </div>

// //       <div className="space-y-6">
// //         {orderData.map((item, index) => (
// //           <div
// //             key={index}
// //             className="flex flex-col gap-6 p-6 transition bg-white border shadow-md hover:shadow-lg rounded-xl md:flex-row md:items-center md:justify-between"
// //           >
// //             {/* Left side */}
// //             <div className="flex items-start gap-6 text-sm">
// //               <img
// //                 className="object-cover w-20 h-20 border rounded-lg"
// //                 src={item.image?.[0] || item.image || ""}
// //                 alt={item.name || "Product"}
// //               />
// //               <div>
// //                 <p className="text-lg font-semibold text-gray-900">
// //                   {item.name || "Product Name"}
// //                 </p>
// //                 <div className="flex flex-wrap items-center gap-4 mt-2 text-base text-gray-600">
// //                   <p>
// //                     {currency}
// //                     {item.price}
// //                   </p>
// //                   <p>Qty: {item.quantity}</p>
// //                   <p>Size: {item.size}</p>
// //                 </div>
// //                 <p className="mt-2 text-sm text-gray-500">
// //                   Date: {new Date(item.date).toDateString()}
// //                 </p>
// //                 <p className="mt-1 text-sm text-gray-500">
// //                   Payment: {item.paymentMethod}
// //                 </p>
// //               </div>
// //             </div>

// //             {/* Right side */}
// //             <div className="flex flex-col gap-4 md:w-1/2 md:flex-row md:items-center md:justify-between">
// //               {/* Status */}
// //               <div className="flex items-center gap-2">
// //                 <span
// //                   className={`w-3 h-3 rounded-full ${
// //                     item.status === "shipped"
// //                       ? "bg-green-500"
// //                       : item.status === "pending"
// //                       ? "bg-yellow-500"
// //                       : "bg-gray-400"
// //                   }`}
// //                 ></span>
// //                 <p
// //                   className={`text-sm md:text-base font-medium ${
// //                     item.status === "shipped"
// //                       ? "text-green-600"
// //                       : item.status === "pending"
// //                       ? "text-yellow-600"
// //                       : "text-gray-500"
// //                   }`}
// //                 >
// //                   {item.status === "shipped"
// //                     ? "Shipped"
// //                     : item.status === "pending"
// //                     ? "Pending"
// //                     : "Processing"}
// //                 </p>
// //               </div>

// //               {/* Track order button */}
// //               <button
// //                 onClick={loadOrderData}
// //                 className="px-5 py-2 text-sm font-medium text-indigo-600 transition border border-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white"
// //               >
// //                 Track Order
// //               </button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Orders;


// // import React, { useContext, useState, useEffect } from "react";
// // import { ShopContext } from "../context/ShopContext";
// // import Title from "../components/Title";
// // import axios from "axios";

// // const Orders = () => {
// //   const { backend_Url, token, currency } = useContext(ShopContext);
// //   const [orderData, setOrderData] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   const loadOrderData = async () => {
// //     if (!token) return;

// //     try {
// //       setLoading(true);
// //       const response = await axios.post(
// //         `${backend_Url}/api/order/userorders`,
// //         {},
// //         {
// //           headers: {
// //             Authorization: `Bearer ${token}`,
// //             "Content-Type": "application/json",
// //           },
// //         }
// //       );

// //       if (response.data.success) {
// //         let allOrders = [];
// //         response.data.orders.forEach((order) => {
// //           order.items.forEach((item) => {
// //             allOrders.push({
// //               ...item,
// //               status: order.status,
// //               paymentMethod: order.paymentMethod,
// //               date: order.date,
// //             });
// //           });
// //         });
// //         setOrderData(allOrders.reverse());
// //       }
// //     } catch (error) {
// //       console.error("Error fetching orders:", error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     loadOrderData();
// //   }, [token]);

// //   if (loading) {
// //     return (
// //       <div className="flex items-center justify-center min-h-screen">
// //         <p className="text-lg text-gray-600">Loading your orders...</p>
// //       </div>
// //     );
// //   }

// //   if (orderData.length === 0) {
// //     return (
// //       <div className="flex items-center justify-center min-h-screen">
// //         <p className="text-lg text-gray-600">You have no orders yet.</p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen px-4 pt-16 border-t sm:px-8 lg:px-20 bg-gray-50">
// //       <div className="mb-10 text-3xl font-bold text-gray-800">
// //         <Title text1={"MY"} text2={"ORDERS"} />
// //       </div>

// //       <div className="space-y-6">
// //         {orderData.map((item, index) => (
// //           <div
// //             key={index}
// //             className="flex flex-col gap-6 p-6 transition bg-white border shadow-md hover:shadow-lg rounded-xl md:flex-row md:items-center md:justify-between"
// //           >
// //             <div className="flex items-start gap-6 text-sm">
// //               <img
// //                 className="object-cover w-20 h-20 border rounded-lg"
// //                 src={item.image?.[0] || item.image || ""}
// //                 alt={item.name || "Product"}
// //               />
// //               <div>
// //                 <p className="text-lg font-semibold text-gray-900">
// //                   {item.name}
// //                 </p>
// //                 <div className="flex flex-wrap items-center gap-4 mt-2 text-base text-gray-600">
// //                   <p>
// //                     {currency}
// //                     {item.price}
// //                   </p>
// //                   <p>Qty: {item.quantity}</p>
// //                   <p>Size: {item.size}</p>
// //                 </div>
// //                 <p className="mt-2 text-sm text-gray-500">
// //                   Date: {new Date(item.date).toDateString()}
// //                 </p>
// //                 <p className="mt-1 text-sm text-gray-500">
// //                   Payment: {item.paymentMethod}
// //                 </p>
// //               </div>
// //             </div>

// //             <div className="flex flex-col gap-4 md:w-1/2 md:flex-row md:items-center md:justify-between">
// //               <div className="flex items-center gap-2">
// //                 <span
// //                   className={`w-3 h-3 rounded-full ${
// //                     item.status === "shipped"
// //                       ? "bg-green-500"
// //                       : item.status === "pending"
// //                       ? "bg-yellow-500"
// //                       : "bg-gray-400"
// //                   }`}
// //                 ></span>
// //                 <p
// //                   className={`text-sm md:text-base font-medium ${
// //                     item.status === "shipped"
// //                       ? "text-green-600"
// //                       : item.status === "pending"
// //                       ? "text-yellow-600"
// //                       : "text-gray-500"
// //                   }`}
// //                 >
// //                   {item.status || "Processing"}
// //                 </p>
// //               </div>

// //               <button
// //                 onClick={loadOrderData}
// //                 className="px-5 py-2 text-sm font-medium text-indigo-600 transition border border-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white"
// //               >
// //                 Track Order
// //               </button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Orders;


// import React, { useContext, useState, useEffect } from "react";
// import { ShopContext } from "../context/ShopContext";
// import Title from "../components/Title";
// import axios from "axios";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const Orders = () => {
//   const { backend_Url, token, currency } = useContext(ShopContext);
//   const [orderData, setOrderData] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // Load orders from backend
//   const loadOrderData = async () => {
//     if (!token) {
//       // toast.warning("Please login to view your orders.");
//       return;
//     }

//     try {
//       setLoading(true);
//       const userId = localStorage.getItem("userId");

//       const response = await axios.post(
//         `${backend_Url}/api/order/userorders`,
//         { userId },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       if (response.data.success) {
//         const allOrdersItem = [];
//         response.data.orders.forEach((order) => {
//           order.items.forEach((item) => {
//             allOrdersItem.push({
//               ...item,
//               status: order.status,
//               payment: order.payment,
//               paymentMethod: order.paymentMethod,
//               date: order.date,
//             });
//           });
//         });

//         setOrderData(allOrdersItem);
//         toast.success("Your orders have been loaded successfully!");
//       } else {
//         toast.info("No orders found for your account.");
//       }
//     } catch (error) {
//       console.error("Error loading orders:", error);
//       toast.error("Failed to load your orders. Please try again later.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Update status for a single order item
//   const trackOrder = (index) => {
//     setOrderData((prevOrders) =>
//       prevOrders.map((item, i) =>
//         i === index
//           ? {
//               ...item,
//               status:
//                 item.status === "Pending"
//                   ? "Shipped"
//                   : item.status === "Shipped"
//                   ? "Delivered"
//                   : item.status,
//             }
//           : item
//       )
//     );
//     toast.info("Order status updated!");
//   };

//   useEffect(() => {
//     loadOrderData();
//   }, [token]);

//   return (
//     <div className="min-h-screen px-4 pt-16 border-t sm:px-8 lg:px-20 bg-gray-50">
//       <ToastContainer position="top-center" autoClose={2000} hideProgressBar />
//       <div className="mb-10 text-3xl font-bold text-gray-800">
//         <Title text1="MY" text2="ORDERS" />
//       </div>

//       {loading ? (
//         <p className="mt-20 text-lg text-center text-gray-500">
//           ⏳ Loading your orders...
//         </p>
//       ) : orderData.length === 0 ? (
//         <p className="mt-20 text-lg text-center text-gray-500">
//           🛍️ You have no orders yet.
//         </p>
//       ) : (
//         <div className="space-y-6">
//           {orderData.map((item, index) => (
//             <div
//               key={index}
//               className="flex flex-col gap-6 p-6 transition bg-white border shadow-md hover:shadow-lg rounded-xl md:flex-row md:items-center md:justify-between"
//             >
//               {/* Left Side */}
//               <div className="flex items-start gap-6 text-sm">
//                 <img
//                   className="object-cover w-20 h-20 border rounded-lg"
//                   src={item.image?.[0] || "/placeholder.png"}
//                   alt={item.name}
//                 />
//                 <div>
//                   <p className="text-lg font-semibold text-gray-900">
//                     {item.name}
//                   </p>
//                   <div className="flex flex-wrap items-center gap-4 mt-2 text-base text-gray-600">
//                     <p className="font-semibold text-indigo-600">
//                       {currency}
//                       {item.price}
//                     </p>
//                     <p>
//                       Qty:{" "}
//                       <span className="font-medium">{item.quantity || 1}</span>
//                     </p>
//                     <p>
//                       Size:{" "}
//                       <span className="font-medium">{item.size || "M"}</span>
//                     </p>
//                   </div>
//                   <p className="mt-2 text-sm text-gray-500">
//                     Date:{" "}
//                     <span className="text-gray-400">
//                       {new Date(item.date).toLocaleDateString()}
//                     </span>
//                   </p>
//                   <p className="mt-2 text-sm text-gray-500">
//                     Payment:&nbsp;
//                     <span className="font-medium text-gray-700 capitalize">
//                       {item.paymentMethod === "cod"
//                         ? "Cash on Delivery"
//                         : item.paymentMethod}
//                     </span>
//                   </p>
//                 </div>
//               </div>

//               {/* Right Side */}
//               <div className="flex flex-col gap-4 md:w-1/2 md:flex-row md:items-center md:justify-between">
//                 <div className="flex items-center gap-2">
//                   <span
//                     className={`w-3 h-3 rounded-full ${
//                       item.status === "Delivered"
//                         ? "bg-green-500"
//                         : item.status === "Pending"
//                         ? "bg-yellow-400"
//                         : item.status === "Shipped"
//                         ? "bg-blue-400"
//                         : "bg-gray-400"
//                     }`}
//                   ></span>
//                   <p
//                     className={`text-sm md:text-base font-medium ${
//                       item.status === "Delivered"
//                         ? "text-green-600"
//                         : item.status === "Pending"
//                         ? "text-yellow-600"
//                         : item.status === "Shipped"
//                         ? "text-blue-600"
//                         : "text-gray-600"
//                     }`}
//                   >
//                     {item.status || "Processing"}
//                   </p>
//                 </div>

//                 <button
//                   onClick={() => trackOrder(index)}
//                   className="px-5 py-2 text-sm font-medium text-indigo-600 transition border border-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white"
//                 >
//                   Track Order
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Orders;

import React, { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Orders = () => {
  const { backend_Url, token, currency } = useContext(ShopContext);
  const [orderData, setOrderData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load orders from backend
  const loadOrderData = async () => {
    if (!token) {
      toast.warning("Please login to view your orders.");
      return;
    }

    try {
      setLoading(true);

      const user = JSON.parse(localStorage.getItem("user"));
      if (!user?._id) {
        toast.error("❌ User not logged in properly!");
        setLoading(false);
        return;
      }
      const userId = user._id;

      const response = await axios.post(
        `${backend_Url}/api/order/userorders`,
        { userId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        const allOrdersItem = [];
        response.data.orders.forEach((order) => {
          order.items.forEach((item) => {
            allOrdersItem.push({
              ...item,
              status: order.status,
              payment: order.payment,
              paymentMethod: order.paymentMethod,
              date: order.date,
            });
          });
        });

        setOrderData(allOrdersItem);
        toast.success("Your orders have been loaded successfully!");
      } else {
        toast.info("No orders found for your account.");
      }
    } catch (error) {
      console.error("Error loading orders:", error);
      toast.error("Failed to load your orders. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Update status for a single order item
  const trackOrder = (index) => {
    setOrderData((prevOrders) =>
      prevOrders.map((item, i) =>
        i === index
          ? {
              ...item,
              status:
                item.status === "Pending"
                  ? "Shipped"
                  : item.status === "Shipped"
                  ? "Delivered"
                  : item.status,
            }
          : item
      )
    );
    toast.info("Order status updated!");
  };

  useEffect(() => {
    loadOrderData();
  }, [token]);

  return (
    <div className="min-h-screen px-4 pt-16 border-t sm:px-8 lg:px-20 bg-gray-50">
      <ToastContainer position="top-center" autoClose={2000} hideProgressBar />
      <div className="mb-10 text-3xl font-bold text-gray-800">
        <Title text1="MY" text2="ORDERS" />
      </div>

      {loading ? (
        <p className="mt-20 text-lg text-center text-gray-500">
          ⏳ Loading your orders...
        </p>
      ) : orderData.length === 0 ? (
        <p className="mt-20 text-lg text-center text-gray-500">
          🛍️ You have no orders yet.
        </p>
      ) : (
        <div className="space-y-6">
          {orderData.map((item, index) => (
            <div
              key={index}
              className="flex flex-col gap-6 p-6 transition bg-white border shadow-md hover:shadow-lg rounded-xl md:flex-row md:items-center md:justify-between"
            >
              {/* Left Side */}
              <div className="flex items-start gap-6 text-sm">
                <img
                  className="object-cover w-20 h-20 border rounded-lg"
                  src={item.image?.[0] || "/placeholder.png"}
                  alt={item.name}
                />
                <div>
                  <p className="text-lg font-semibold text-gray-900">
                    {item.name}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 mt-2 text-base text-gray-600">
                    <p className="font-semibold text-indigo-600">
                      {currency}
                      {item.price}
                    </p>
                    <p>
                      Qty: <span className="font-medium">{item.quantity || 1}</span>
                    </p>
                    <p>
                      Size: <span className="font-medium">{item.size || "M"}</span>
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-gray-500">
                    Date:{" "}
                    <span className="text-gray-400">
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                  </p>
                  <p className="mt-2 text-sm text-gray-500">
                    Payment:&nbsp;
                    <span className="font-medium text-gray-700 capitalize">
                      {item.paymentMethod === "cod"
                        ? "Cash on Delivery"
                        : item.paymentMethod}
                    </span>
                  </p>
                </div>
              </div>

              {/* Right Side */}
              <div className="flex flex-col gap-4 md:w-1/2 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-3 h-3 rounded-full ${
                      item.status === "Delivered"
                        ? "bg-green-500"
                        : item.status === "Pending"
                        ? "bg-yellow-400"
                        : item.status === "Shipped"
                        ? "bg-blue-400"
                        : "bg-gray-400"
                    }`}
                  ></span>
                  <p
                    className={`text-sm md:text-base font-medium ${
                      item.status === "Delivered"
                        ? "text-green-600"
                        : item.status === "Pending"
                        ? "text-yellow-600"
                        : item.status === "Shipped"
                        ? "text-blue-600"
                        : "text-gray-600"
                    }`}
                  >
                    {item.status || "Processing"}
                  </p>
                </div>

                <button
                  onClick={() => trackOrder(index)}
                  className="px-5 py-2 text-sm font-medium text-indigo-600 transition border border-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white"
                >
                  Track Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
