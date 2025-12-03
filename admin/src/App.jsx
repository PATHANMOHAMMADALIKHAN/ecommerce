// // import React, { useState, useEffect } from "react";
// // import { Routes, Route } from "react-router-dom";
// // import Navbar from "./components/Navbar";
// // import Sidebar from "./components/Sidebar";
// // import Add from "./pages/Add";
// // import List from "./pages/List";
// // import Orders from "./pages/Orders";
// // import Login from "./components/Login";
// // import { ToastContainer } from "react-toastify";
// // import "react-toastify/dist/ReactToastify.css";

// //   export const backendUrl = import.meta.env.VITE_BACKEND_URL;
// // console.log("Backend URL:", backendUrl);

// // const App = () => {
// //   const [token, setToken] = useState(() => localStorage.getItem("token") || "");

// //   useEffect(() => {
// //     localStorage.setItem("token", token);
// //   }, [token]);

// //   if (!token) {
// //     return <Login setToken={setToken} />;
// //   }

// //   const handleLogout = () => {
// //     localStorage.removeItem("token");
// //     setToken("");
// //   };

// //   return (
// //     <div className="min-h-screen bg-gradient-to-b from-gray-50 via-purple-50 to-blue-50 text-gray-700 font-sans">
// //       <ToastContainer />
// //       <Navbar onLogout={handleLogout} />

// //       <div className="flex w-full">
// //         <Sidebar />

// //         <main className="flex-1 mx-auto px-6 py-8">
// //           <Routes>
// //             <Route path="/" element={<Add token={token}/>} />
// //             <Route path="/add" element={<Add token={token}/>} />
// //             <Route path="/list-items" element={<List token={token}/>} />
// //             <Route path="/orders" element={<Orders token={token}/>} />
// //           </Routes>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // };

// // export default App;
// // import React, { useState, useEffect } from "react";
// // import { Routes, Route } from "react-router-dom";
// // import Navbar from "./components/Navbar";
// // import Sidebar from "./components/Sidebar";
// // import Add from "./pages/Add";
// // import List from "./pages/List";
// // import Orders from "./pages/Orders";
// // import Login from "./components/Login";
// // import { ToastContainer } from "react-toastify";
// // import "react-toastify/dist/ReactToastify.css";

// // export const backendUrl = import.meta.env.VITE_BACKEND_URL;
// // console.log("Backend URL:", backendUrl);

// // export const currency = '$';

// // const App = () => {
// //   const [token, setToken] = useState(() => localStorage.getItem("token") || "");

// //   // Sync token with localStorage
// //   useEffect(() => {
// //     if (token) localStorage.setItem("token", token);
// //     else localStorage.removeItem("token");
// //   }, [token]);

// //   // Logout function
// //   const handleLogout = () => {
// //     setToken("");
// //     localStorage.removeItem("token");
// //   };

// //   if (!token) {
// //     return <Login setToken={setToken} />;
// //   }

// //   return (
// //     <div className="min-h-screen bg-gradient-to-b from-gray-50 via-purple-50 to-blue-50 text-gray-700 font-sans">
// //       <ToastContainer />
// //       <Navbar onLogout={handleLogout} />

// //       <div className="flex w-full">
// //         <Sidebar />

// //         <main className="flex-1 mx-auto px-6 py-8">
// //           <Routes>
// //             <Route path="/" element={<Add token={token} setToken={setToken} />} />
// //             <Route path="/add" element={<Add token={token} setToken={setToken} />} />
// //             <Route path="/list-items" element={<List token={token} setToken={setToken} />} />
// //             <Route path="/orders" element={<Orders token={token} setToken={setToken} />} />
// //           </Routes>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // };

// // export default App;

// import React, { useState, useEffect } from "react";
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Sidebar from "./components/Sidebar";
// import Add from "./pages/Add";
// import List from "./pages/List";
// import Orders from "./pages/Orders";
// import Login from "./components/Login";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// // ✅ Environment variable for backend URL
// export const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";
// console.log("✅ Backend URL:", backendUrl);

// // ✅ Currency Symbol
// export const currency = "₹";

// const App = () => {
//   const [token, setToken] = useState(() => localStorage.getItem("token") || "");

//   // 🔁 Keep token synced with localStorage
//   useEffect(() => {
//     if (token) localStorage.setItem("token", token);
//     else localStorage.removeItem("token");
//   }, [token]);

//   // 🚪 Logout function
//   const handleLogout = () => {
//     setToken("");
//     localStorage.removeItem("token");
//   };

//   // 🔐 Redirect to login if not authenticated
//   if (!token) {
//     return <Login setToken={setToken} />;
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-blue-100 text-gray-700 font-sans transition-all duration-300">
//       {/* ✅ Toast Notifications */}
//       <ToastContainer position="top-center" autoClose={2000} hideProgressBar={false} />

//       {/* ✅ Navbar with Logout */}
//       <Navbar onLogout={handleLogout} />

//       {/* ✅ Main Layout */}
//       <div className="flex flex-col md:flex-row w-full">
//         {/* Sidebar (Fixed on large screens) */}
//         <Sidebar />

//         {/* Main Content */}
//         <main className="flex-1 mx-auto px-6 py-8 w-full overflow-auto">
//           <Routes>
//             <Route path="/" element={<Add token={token} setToken={setToken} />} />
//             <Route path="/add" element={<Add token={token} setToken={setToken} />} />
//             <Route path="/list-items" element={<List token={token} setToken={setToken} />} />
//             <Route path="/orders" element={<Orders token={token} setToken={setToken} />} />
//           </Routes>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default App;

import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Add from "./pages/Add";
import List from "./pages/List";
import Orders from "./pages/Orders";
import Login from "./components/Login";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";
export const currency = "₹";

const App = () => {
  const [token, setToken] = useState(() => localStorage.getItem("adminToken") || "");

  useEffect(() => {
    if (token) localStorage.setItem("adminToken", token);
    else localStorage.removeItem("adminToken");
  }, [token]);

  const handleLogout = () => {
    setToken("");
    localStorage.removeItem("adminToken");
  };

  if (!token) {
    return <Login setToken={setToken} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-blue-100 text-gray-700 font-sans transition-all duration-300">
      <ToastContainer position="top-center" autoClose={2000} hideProgressBar={false} />
      <Navbar onLogout={handleLogout} />
      <div className="flex flex-col md:flex-row w-full">
        <Sidebar />
        <main className="flex-1 mx-auto px-6 py-8 w-full overflow-auto">
          <Routes>
            <Route path="/" element={<Add token={token} />} />
            <Route path="/add" element={<Add token={token} />} />
            <Route path="/list-items" element={<List token={token} />} />
            <Route path="/orders" element={<Orders token={token} />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;
