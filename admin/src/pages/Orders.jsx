// // // import React, { useEffect, useState } from 'react'
// // // import axios from 'axios'
// // // import { backendUrl } from '../App'

// // // const Orders = ({token}) => {

// // //   const [orders , setOrders] = useState([])

// // //   const fetchAllOrders = async () =>{

// // //       if (!token) {
// // //         return null;
// // //       }

// // //       try {
// // //         const response = await axios.post(backendUrl + '/api/order/list',{},{
// // //         headers: {
// // //           Authorization: `Bearer ${token}`,
// // //           "Content-Type": "multipart/form-data",

// // //         },
// // //       });
// // //       console.log(response);

// // //       } catch (error) {
// // //         console.log(error);

// // //       }
// // //   }

// // //   useEffect(()=>{
// // //     fetchAllOrders();
// // //   },[])
// // //   return (
// // //     <div>

// // //     </div>
// // //   )
// // // }

// // // export default Orders

// // import React, { useEffect, useState } from "react";
// // import axios from "axios";
// // import { backendUrl } from "../App";
// // import { toast, ToastContainer } from "react-toastify";
// // import "react-toastify/dist/ReactToastify.css";

// // const Orders = ({ token, currency = "$" }) => {
// //   const [orders, setOrders] = useState([]);
// //   const [loading, setLoading] = useState(false);

// //   const fetchAllOrders = async () => {
// //     if (!token) {
// //       toast.warning("You must be logged in as admin.");
// //       return;
// //     }

// //     try {
// //       setLoading(true);
// //       const response = await axios.post(
// //         backendUrl + "/api/order/list",
// //         {},
// //         {
// //           headers: {
// //             headers: {
// //   Authorization: `Bearer ${token}`,
// //   "Content-Type": "application/json",
// // },

// //           },
// //         }
// //       );

// //       if (response.data.success) {
// //         setOrders(response.data.orders);
// //         toast.success("Orders loaded successfully!");
// //       } else {
// //         toast.info("No orders found.");
// //       }
// //     } catch (error) {
// //       console.error(error);
// //       toast.error("Failed to load orders.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchAllOrders();
// //   }, [token]);

// //   return (
// //     <div className="min-h-screen p-6 bg-gray-50">
// //       <ToastContainer position="top-center" autoClose={2000} hideProgressBar />
// //       <h1 className="text-3xl font-bold mb-6">All Orders</h1>

// //       {loading ? (
// //         <p className="text-gray-500 text-center mt-10">⏳ Loading orders...</p>
// //       ) : orders.length === 0 ? (
// //         <p className="text-gray-500 text-center mt-10">No orders found.</p>
// //       ) : (
// //         <div className="overflow-x-auto">
// //           <table className="min-w-full bg-white shadow-md rounded-lg">
// //             <thead>
// //               <tr className="bg-gray-200 text-gray-700">
// //                 <th className="py-3 px-4">Order ID</th>
// //                 <th className="py-3 px-4">User</th>
// //                 <th className="py-3 px-4">Products</th>
// //                 <th className="py-3 px-4">Total Amount</th>
// //                 <th className="py-3 px-4">Payment Method</th>
// //                 <th className="py-3 px-4">Status</th>
// //                 <th className="py-3 px-4">Date</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {orders.map((order) => (
// //                 <tr key={order._id} className="border-b text-sm">
// //                   <td className="py-2 px-4">{order._id}</td>
// //                   <td className="py-2 px-4">{order.userId}</td>
// //                   <td className="py-2 px-4">
// //                     {order.items
// //                       .map(
// //                         (item) =>
// //                           `${item.name} (Qty: ${item.quantity}, Size: ${item.size})`
// //                       )
// //                       .join(", ")}
// //                   </td>
// //                   <td className="py-2 px-4">
// //                     {currency}
// //                     {order.items
// //                       .reduce(
// //                         (total, item) => total + item.price * item.quantity,
// //                         0
// //                       )
// //                       .toFixed(2)}
// //                   </td>
// //                   <td className="py-2 px-4">
// //                     {order.paymentMethod === "cod"
// //                       ? "Cash on Delivery"
// //                       : order.paymentMethod}
// //                   </td>
// //                   <td className="py-2 px-4">{order.status}</td>
// //                   <td className="py-2 px-4">
// //                     {new Date(order.date).toLocaleDateString()}
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default Orders;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import backendUrl from "../utils/backend.js";

// const Orders = ({ token, currency = "$" }) => {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const fetchAllOrders = async () => {
//     if (!token) {
//       toast.warning("You must be logged in as admin.");
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await axios.post(
//         `${backendUrl}/api/order/list`,
//         {}, // request body
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       if (response.data.success) {
//         setOrders(response.data.orders);
//         toast.success("Orders loaded successfully!");
//       } else {
//         toast.info("No orders found.");
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to load orders.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchAllOrders();
//   }, [token]);

//   return (
//     <div className="min-h-screen p-6 bg-gray-50">
//       <ToastContainer position="top-center" autoClose={2000} hideProgressBar />
//       <h1 className="text-3xl font-bold mb-6">All Orders</h1>

//       {loading ? (
//         <p className="text-center text-gray-500 mt-10">⏳ Loading orders...</p>
//       ) : orders.length === 0 ? (
//         <p className="text-center text-gray-500 mt-10">No orders found.</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full bg-white shadow-md rounded-lg">
//             <thead>
//               <tr className="bg-gray-200 text-gray-700">
//                 <th className="py-3 px-4">Order ID</th>
//                 <th className="py-3 px-4">User</th>
//                 <th className="py-3 px-4">Products</th>
//                 <th className="py-3 px-4">Total Amount</th>
//                 <th className="py-3 px-4">Payment Method</th>
//                 <th className="py-3 px-4">Status</th>
//                 <th className="py-3 px-4">Date</th>
//               </tr>
//             </thead>
//             <tbody>
//               {orders.map((order) => (
//                 <tr key={order._id} className="border-b text-sm">
//                   <td className="py-2 px-4">{order._id}</td>
//                   <td className="py-2 px-4">{order.userId}</td>
//                   <td className="py-2 px-4">
//                     {order.items
//                       .map(
//                         (item) =>
//                           `${item.name} (Qty: ${item.quantity}, Size: ${item.size})`
//                       )
//                       .join(", ")}
//                   </td>
//                   <td className="py-2 px-4">
//                     {currency}
//                     {order.items
//                       .reduce((total, item) => total + item.price * item.quantity, 0)
//                       .toFixed(2)}
//                   </td>
//                   <td className="py-2 px-4">
//                     {order.paymentMethod === "cod"
//                       ? "Cash on Delivery"
//                       : order.paymentMethod}
//                   </td>
//                   <td className="py-2 px-4">{order.status}</td>
//                   <td className="py-2 px-4">
//                     {new Date(order.date).toLocaleDateString()}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Orders;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import backendUrl from "../utils/backend.js";
// import { assets } from "../assets/assets.js";

// const Orders = ({ token, currency = "₹" }) => {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const fetchAllOrders = async () => {
//     if (!token) {
//       toast.warning("You must be logged in as admin.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await axios.post(
//         `${backendUrl}/api/order/list`,
//         {}, // request body can be empty
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       if (response.data.success && response.data.orders) {
//         setOrders(response.data.orders);
//         toast.success("Orders loaded successfully!");
//       } else {
//         setOrders([]);
//         toast.info("No orders found.");
//       }
//     } catch (error) {
//       console.error("Fetch orders error:", error.response || error.message);
//       toast.error(
//         error.response?.data?.message ||
//           "Failed to load orders. Please check your token."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchAllOrders();
//   }, [token]);

//   return (
//     <div>
//       <h2>All Orders</h2>

//       <div>
//         {orders.map((order, index) => {
//           <div className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm tet-gray-700" key={index}>
//             <img src={assets.parcelIcon} alt="" />
//             <div>
//               <div>
//                 {order.items.map((item, index) => {
//                   if (index === order.items.length - 1) {
//                     return (
//                       <p key={index}>
//                         {item.name} X {item.quantity} <span>{item.size}</span>{" "}
//                       </p>
//                     );
//                   } else {
//                     return (
//                       <p key={index}>
//                         {item.name} X {item.quantity} <span>{item.size}</span> ,{" "}
//                       </p>
//                     );
//                   }
//                 })}
//               </div>
//               <p>{order.address.firstName + " " + order.lastName}</p>
//               <div>
//                 <p>{order.address.street + " ,"}</p>
//                 <p>
//                   {order.address.city +
//                     " , " +
//                     order.address.state +
//                     ", " +
//                     order.address.country +
//                     "," +
//                     order.address.zipcode}
//                 </p>
//               </div>
//               <p>{order.phone}</p>
//             </div>
//             <div>
//               <p>Items : {order.items.length}</p>
//               <p>Method : {order.paymentMethod}</p>
//               <p>Payment : {order.payment ? 'DONE' : 'PENDING'}</p>
//               <p>Date : {new Date(order.date).toLocaleDateString()}</p>
//             </div>
//             <p>{currency} {order.amount}</p>
//             <select >
//               <option value="OrderPlaced">OrderPlaced</option>
//               <option value="Packing">Packing</option>
//               <option value="Shipped">Shipped</option>
//               <option value="Out For Delivery">Out For Delivery</option>
//               <option value="Delivered">Delivered</option>

//             </select>
//           </div>
//         })}
//       </div>
//     </div>
//   );
// };

// export default Orders;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import backendUrl from "../utils/backend.js";
// import { assets } from "../assets/assets.js";

// const Orders = ({ token, currency = "₹" }) => {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const fetchAllOrders = async () => {
//     if (!token) {
//       toast.warning("You must be logged in as admin.");
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await axios.post(
//         `${backendUrl}/api/order/list`,
//         {}, // request body can be empty
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       if (response.data.success && response.data.orders) {
//         setOrders(response.data.orders);
//         toast.success("Orders loaded successfully!");
//       } else {
//         setOrders([]);
//         toast.info("No orders found.");
//       }
//     } catch (error) {
//       console.error("Fetch orders error:", error.response || error.message);
//       toast.error(
//         error.response?.data?.message ||
//           "Failed to load orders. Please check your token."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // const statusHandler = async (event, orderId) => {
//   //   try {
//   //     const response = await axios.post(
//   //       backendUrl + "/api/order/status",
//   //       { orderId, status: event.target.value },
//   //       {
//   //         headers: {
//   //           Authorization: `Bearer ${token}`,
//   //           "Content-Type": "application/json",
//   //         },
//   //       }
//   //     );
//   //     if (response.data.success) {
//   //       await fetchAllOrders()
//   //     }
//   //   } catch (error) {
//   //     console.log(error);
//   //     toast.error(response.data.message)
      
//   //   }
//   // };

//   const statusHandler = async (event, orderId) => {
//   const newStatus = event.target.value;

//   try {
//     const response = await axios.post(
//       `${backendUrl}/api/order/status`,
//       { orderId, status: newStatus },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//       }
//     );

//     if (response.data.success) {
//       // ✅ Update local state immediately
//       setOrders((prevOrders) =>
//         prevOrders.map((order) =>
//           order._id === orderId ? { ...order, status: newStatus } : order
//         )
//       );

//       toast.success("Order status updated!");
//     } else {
//       toast.error(response.data.message || "Failed to update order status.");
//     }
//   } catch (error) {
//     console.error("Status update error:", error);
//     toast.error(
//       error.response?.data?.message || "Failed to update order status."
//     );
//   }
// };

//   useEffect(() => {
//     fetchAllOrders();
//   }, [token]);

//   return (
//     <div className="min-h-screen p-6 bg-gray-50">
//       <ToastContainer position="top-center" autoClose={2000} hideProgressBar />

//       <h2 className="text-2xl font-bold mb-4">All Orders</h2>

//       {loading ? (
//         <p className="text-gray-500">⏳ Loading orders...</p>
//       ) : orders.length === 0 ? (
//         <p className="text-gray-500">No orders found.</p>
//       ) : (
//         <div>
//           {orders.map((order, index) => {
//             return (
//               <div
//                 className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-700"
//                 key={order._id}
//               >
//                 <img src={assets.parcelIcon} alt="parcel" />

//                 <div>
//                   <div>
//                     {order.items.map((item, idx) => (
//                       <span key={idx}>
//                         {item.name} X {item.quantity} <span>{item.size}</span>
//                         {idx !== order.items.length - 1 && ", "}
//                       </span>
//                     ))}
//                   </div>
//                   <p>
//                     {order.address.firstName + " " + order.address.lastName}
//                   </p>
//                   <div>
//                     <p>{order.address.street + ","}</p>
//                     <p>
//                       {order.address.city +
//                         " , " +
//                         order.address.state +
//                         ", " +
//                         order.address.country +
//                         " , " +
//                         order.address.zipcode}
//                     </p>
//                   </div>
//                   <p>{order.phone}</p>
//                 </div>

//                 <div>
//                   <p>Items: {order.items.length}</p>
//                   <p>Method: {order.paymentMethod}</p>
//                   <p>Payment: {order.payment ? "DONE" : "PENDING"}</p>
//                   <p>Date: {new Date(order.date).toLocaleDateString()}</p>
//                 </div>

//                 <p>
//                   {currency} {order.amount}
//                 </p>

//                 <select onChange={(event)=>statusHandler(event,order._id)} value={order.status}>
//                   <option value="OrderPlaced">OrderPlaced</option>
//                   <option value="Packing">Packing</option>
//                   <option value="Shipped">Shipped</option>
//                   <option value="Out For Delivery">Out For Delivery</option>
//                   <option value="Delivered">Delivered</option>
//                 </select>
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Orders;


import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import backendUrl from "../utils/backend.js";
import { assets } from "../assets/assets.js";

const Orders = ({ token, currency = "₹" }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAllOrders = async () => {
    if (!token) {
      toast.warning("You must be logged in as admin.");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        `${backendUrl}/api/order/list`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success && response.data.orders) {
        setOrders(response.data.orders);
      } else {
        setOrders([]);
        toast.info("No orders found.");
      }
    } catch (error) {
      console.error("Fetch orders error:", error.response || error.message);
      toast.error(
        error.response?.data?.message ||
          "Failed to load orders. Please check your token."
      );
    } finally {
      setLoading(false);
    }
  };

  const statusHandler = async (event, orderId) => {
    const newStatus = event.target.value;

    try {
      const response = await axios.post(
        `${backendUrl}/api/order/status`,
        { orderId, status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        // ✅ Update local state instantly
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId ? { ...order, status: newStatus } : order
          )
        );
        toast.success("Order status updated!");
      } else {
        toast.error(response.data.message || "Failed to update order status.");
      }
    } catch (error) {
      console.error("Status update error:", error);
      toast.error(
        error.response?.data?.message || "Failed to update order status."
      );
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  // 🌈 Status color styling helper
  const getStatusColor = (status) => {
    switch (status) {
      case "OrderPlaced":
        return "bg-blue-100 text-blue-600 border-blue-400";
      case "Packing":
        return "bg-yellow-100 text-yellow-700 border-yellow-400";
      case "Shipped":
        return "bg-purple-100 text-purple-600 border-purple-400";
      case "Out For Delivery":
        return "bg-orange-100 text-orange-600 border-orange-400";
      case "Delivered":
        return "bg-green-100 text-green-600 border-green-400";
      default:
        return "bg-gray-100 text-gray-600 border-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-8">
      <ToastContainer position="top-center" autoClose={2000} hideProgressBar />

      <h2 className="text-3xl font-extrabold mb-6 text-gray-800 text-center">
        📦 All Orders
      </h2>

      {loading ? (
        <p className="text-gray-600 text-center animate-pulse">
          ⏳ Loading orders...
        </p>
      ) : orders.length === 0 ? (
        <p className="text-gray-600 text-center">No orders found.</p>
      ) : (
        <div className="flex flex-col gap-5">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 rounded-xl p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-[1fr_2fr_1fr_1fr] gap-4 sm:gap-6"
            >
              {/* 🖼️ Icon */}
              <div className="flex justify-center sm:justify-start">
                <img
                  src={assets.parcelIcon}
                  alt="parcel"
                  className="w-12 h-12 sm:w-14 sm:h-14"
                />
              </div>

              {/* 📋 Order Details */}
              <div className="text-gray-800 text-sm space-y-1">
                <p className="font-semibold text-base text-gray-900">
                  {order.address.firstName} {order.address.lastName}
                </p>
                <p className="text-gray-700 text-sm">
                  {order.address.street}, {order.address.city}, {order.address.state},{" "}
                  {order.address.country} - {order.address.zipcode}
                </p>
               <p className="flex items-center gap-2 text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-lg w-fit shadow-sm hover:bg-blue-100 transition-all duration-200">
  <span className="text-blue-700 text-lg">📞</span>
  {order.address?.phone || order.phone || "No phone available"}
</p>



                <p className="text-gray-700 text-sm mt-2">
                  <span className="font-medium">Items:</span>{" "}
                  {order.items
                    .map(
                      (item) =>
                        `${item.name} × ${item.quantity} (${item.size})`
                    )
                    .join(", ")}
                </p>
              </div>

              {/* 💳 Payment Info */}
              <div className="text-gray-700 text-sm space-y-1">
                <p>
                  <span className="font-medium">Payment:</span>{" "}
                  <span
                    className={`font-semibold ${
                      order.payment ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {order.payment ? "DONE" : "PENDING"}
                  </span>
                </p>
                <p>
                  <span className="font-medium">Method:</span>{" "}
                  {order.paymentMethod}
                </p>
                <p>
                  <span className="font-medium">Amount:</span> {currency}
                  {order.amount}
                </p>
                <p>
                  <span className="font-medium">Date:</span>{" "}
                  {new Date(order.date).toLocaleDateString()}
                </p>
              </div>

              {/* 🚚 Status Dropdown */}
              <div className="flex flex-col justify-center sm:justify-start gap-2">
                <span
                  className={`text-center font-semibold border rounded-md py-1.5 ${getStatusColor(
                    order.status
                  )}`}
                >
                  {order.status}
                </span>

                <select
                  onChange={(event) => statusHandler(event, order._id)}
                  value={order.status}
                  className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm bg-gray-50 hover:bg-gray-100 transition-all cursor-pointer focus:ring-2 focus:ring-blue-400"
                >
                  <option value="OrderPlaced">Order Placed</option>
                  <option value="Packing">Packing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Out For Delivery">Out For Delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
