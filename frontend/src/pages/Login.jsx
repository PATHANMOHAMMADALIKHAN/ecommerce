// import React, { useState } from 'react'

// const Login = () => {

//   const [currentState , setCurrentState] = useState('Sign Up');

//   const onSubmitHandler = async (event) =>{
//     event.preventDefault();
//   }


//   return (
//    <form onSubmit={onSubmitHandler} action="" className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
//       <div className='inline-flex items-center gap-2 mb-2 mt-10'>
//         <p className='prata-regular text-3xl'>{currentState}</p>
//         <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
//       </div>
//       {currentState === 'Login' ? '' :   <input type="text" className='w-full px-3 py-2 border border-gray-800 rounded-full' placeholder='Name'  required/>}
     
//       <input type="email" className='w-full px-3 py-2 border border-gray-800 rounded-full' placeholder='E-mail' required />
//       <input type="password" className='w-full px-3 py-2 border border-gray-800 rounded-full' placeholder='Password' required/>

//       <div className='w-full flex justify-between text-sm mt-[-8px]'>
//         <p className='cursor-pointer'>Forgot Your password</p>
//         {
//           currentState === 'Login'
//           ? <p onClick={()=>setCurrentState('Sign Up')} className='cursor-pointer'>Create Account</p>
//           : <p  onClick={()=>setCurrentState('Sign Up')} className='cursor-pointer'>Login Here</p>
//         }

//       </div>
//       <button className='bg-black text-white font-light px-8 py-2 mt-4'>{currentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>


//    </form>
//   )
// }

// export default Login


// import React, { use, useState } from "react";
// import { ShopContext } from "../context/ShopContext";
// import axios from "axios";
// import { toast } from "react-toastify";

// const [name,setName] = useState('');
// const [email,setEmail] = useState('');
// const [password,setPassword] = useState('');

// const Login = () => {
//   const [currentState, setCurrentState] = useState("Sign Up");
//   const {token,setToken,navigate, backend_Url} = useState(ShopContext);
//   const onSubmitHandler = async (event) => {
//     event.preventDefault();
//     try {
//       if (currentState === "Sign Up") {
//           const response = await axios.post(`${backend_Url}/api/user/register`,{name,email,password}
//             if (response.data.success){
//               setToken(response.data.token);
//               localStorage.setItem('token',response.data.token);

//             }else{
//               toast.error(response.data.message);
//             }
            
//       else{
//         const response = await axios.post(`${backend_Url}/api/user/login`,{email,password});
//         if (response.data.success){
//           setToken(response.data.token);
//           localStorage.setItem('token',response.data.token);
          
//       }else{
//           toast.error(response.data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error("An error occurred. Please try again.");
//       toast.error(error.response.data.message);
//     }
//   };

//     useEffect(() => {
//       if(token){
//         navigate('/');
//       }
//     }, [token]);



//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-100 via-purple-100 to-indigo-50 px-4">
//       <form
//         onSubmit={onSubmitHandler}
//         className="flex flex-col items-center w-full max-w-sm sm:max-w-md bg-white shadow-xl rounded-2xl px-6 sm:px-8 py-8 sm:py-10 gap-5 text-gray-800"
//       >
//         {/* Heading */}
//         <div className="inline-flex items-center gap-3 mb-4">
//           <p className="text-2xl sm:text-3xl font-bold text-indigo-600">
//             {currentState}
//           </p>
//           <hr className="border-none h-[2px] w-8 sm:w-10 bg-indigo-500" />
//         </div>

//         {/* Inputs */}
//         {currentState === "Login" ? null : (
//           <input
//           onChange={(e)=>setName(e.target.value)}
//           value={name}
//             type="text"
//             className="w-full px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-400 outline-none transition text-sm sm:text-base"
//             placeholder="Name"
//             required
//           />
//         )}

//         <input
//         onChange={(e)=>setEmail(e.target.value)}
//         value={email}
//           type="email"
//           className="w-full px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-400 outline-none transition text-sm sm:text-base"
//           placeholder="E-mail"
//           required
//         />
//         <input
//         onChange={(e)=>setPassword(e.target.value)}
//         value={password}
//           type="password"
//           className="w-full px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-400 outline-none transition text-sm sm:text-base"
//           placeholder="Password"
//           required
//         />

//         {/* Links */}
//         <div className="w-full flex flex-col sm:flex-row justify-between text-xs sm:text-sm mt-[-4px] text-gray-600 gap-2 sm:gap-0">
//           <p className="cursor-pointer hover:text-indigo-500 hover:underline transition">
//             Forgot Password?
//           </p>
//           {currentState === "Login" ? (
//             <p
//               onClick={() => setCurrentState("Sign Up")}
//               className="cursor-pointer hover:text-indigo-500 hover:underline transition"
//             >
//               Create Account
//             </p>
//           ) : (
//             <p
//               onClick={() => setCurrentState("Login")}
//               className="cursor-pointer hover:text-indigo-500 hover:underline transition"
//             >
//               Login Here
//             </p>
//           )}
//         </div>

//         {/* Button */}
//         <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium px-6 py-3 mt-4 rounded-full shadow-md hover:from-indigo-700 hover:to-purple-700 transition-transform duration-200 hover:scale-105 text-sm sm:text-base">
//           {currentState === "Login" ? "Sign In" : "Sign Up"}
//         </button>

//         {/* Divider */}
//         <div className="flex items-center w-full gap-3 my-4">
//           <hr className="flex-grow border-gray-300" />
//           <span className="text-xs sm:text-sm text-gray-500">
//             or continue with
//           </span>
//           <hr className="flex-grow border-gray-300" />
//         </div>

//         {/* Social Icons */}
//         <div className="flex flex-col sm:flex-row gap-3 w-full">
//           {/* Google */}
//           <button
//             type="button"
//             className="flex items-center justify-center gap-2 w-full sm:w-1/2 px-4 py-2 border rounded-full shadow-sm hover:bg-gray-100 transition text-sm sm:text-base"
//           >
//             <img
//               src="https://www.svgrepo.com/show/475656/google-color.svg"
//               alt="Google"
//               className="w-5 h-5"
//             />
//             <span className="font-medium text-gray-700">Google</span>
//           </button>

//           {/* Facebook */}
//           <button
//             type="button"
//             className="flex items-center justify-center gap-2 w-full sm:w-1/2 px-4 py-2 border rounded-full shadow-sm hover:bg-gray-100 transition text-sm sm:text-base"
//           >
//             <img
//               src="https://www.svgrepo.com/show/475647/facebook-color.svg"
//               alt="Facebook"
//               className="w-5 h-5"
//             />
//             <span className="font-medium text-gray-700">Facebook</span>
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Login;


// import React, { useState, useEffect, useContext } from "react";
// import { ShopContext } from "../context/ShopContext";
// import axios from "axios";
// import { toast } from "react-toastify";

// const Login = () => {
//   const [currentState, setCurrentState] = useState("Login");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const { token, setToken, navigate, backend_Url } = useContext(ShopContext);

//   const onSubmitHandler = async (event) => {
//     event.preventDefault();

//     try {
//       if (currentState === "Sign Up") {
//         // 🔹 Register User
//         const response = await axios.post(`${backend_Url}/api/user/register`, {
//           name,
//           email,
//           password,
//         });

//         if (response.data.success) {
//           setToken(response.data.token);
//           localStorage.setItem("token", response.data.token);
//           toast.success("✅ Registration successful!");
//         } else {
//           toast.error(response.data.message);
//         }
//       } else {
//         // 🔹 Login User
//         const response = await axios.post(`${backend_Url}/api/user/login`, {
//           email,
//           password,
//         });

//         if (response.data.success) {
//           setToken(response.data.token);
//           localStorage.setItem("token", response.data.token);
//           toast.success("✅ Login successful!");
//         } else {
//           toast.error(response.data.message);
//         }
//       }
//     } catch (error) {
//       console.error("❌ Error during login/register:", error);
//       toast.error(error.response?.data?.message || "Something went wrong!");
//     }
//   };

//   useEffect(() => {
//     if (token) {
//       navigate("/");
//     }
//   }, [token]);

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-100 via-purple-100 to-indigo-50 px-4">
//       <form
//         onSubmit={onSubmitHandler}
//         className="flex flex-col items-center w-full max-w-sm sm:max-w-md bg-white shadow-xl rounded-2xl px-6 sm:px-8 py-8 sm:py-10 gap-5 text-gray-800"
//       >
//         {/* Heading */}
//         <div className="inline-flex items-center gap-3 mb-4">
//           <p className="text-2xl sm:text-3xl font-bold text-indigo-600">
//             {currentState}
//           </p>
//           <hr className="border-none h-[2px] w-8 sm:w-10 bg-indigo-500" />
//         </div>

//         {/* Inputs */}
//         {currentState === "Login" ? null : (
//           <input
//             onChange={(e) => setName(e.target.value)}
//             value={name}
//             type="text"
//             className="w-full px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-400 outline-none transition text-sm sm:text-base"
//             placeholder="Name"
//             required
//           />
//         )}

//         <input
//           onChange={(e) => setEmail(e.target.value)}
//           value={email}
//           type="email"
//           className="w-full px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-400 outline-none transition text-sm sm:text-base"
//           placeholder="E-mail"
//           required
//         />

//         <input
//           onChange={(e) => setPassword(e.target.value)}
//           value={password}
//           type="password"
//           className="w-full px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-400 outline-none transition text-sm sm:text-base"
//           placeholder="Password"
//           required
//         />

//         {/* Links */}
//         <div className="w-full flex flex-col sm:flex-row justify-between text-xs sm:text-sm mt-[-4px] text-gray-600 gap-2 sm:gap-0">
//           <p className="cursor-pointer hover:text-indigo-500 hover:underline transition">
//             Forgot Password?
//           </p>

//           {currentState === "Login" ? (
//             <p
//               onClick={() => setCurrentState("Sign Up")}
//               className="cursor-pointer hover:text-indigo-500 hover:underline transition"
//             >
//               Create Account
//             </p>
//           ) : (
//             <p
//               onClick={() => setCurrentState("Login")}
//               className="cursor-pointer hover:text-indigo-500 hover:underline transition"
//             >
//               Login Here
//             </p>
//           )}
//         </div>

//         {/* Button */}
//         <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium px-6 py-3 mt-4 rounded-full shadow-md hover:from-indigo-700 hover:to-purple-700 transition-transform duration-200 hover:scale-105 text-sm sm:text-base">
//           {currentState === "Login" ? "Sign In" : "Sign Up"}
//         </button>

//         {/* Divider */}
//         <div className="flex items-center w-full gap-3 my-4">
//           <hr className="flex-grow border-gray-300" />
//           <span className="text-xs sm:text-sm text-gray-500">
//             or continue with
//           </span>
//           <hr className="flex-grow border-gray-300" />
//         </div>

//         {/* Social Buttons */}
//         <div className="flex flex-col sm:flex-row gap-3 w-full">
//           <button
//             type="button"
//             className="flex items-center justify-center gap-2 w-full sm:w-1/2 px-4 py-2 border rounded-full shadow-sm hover:bg-gray-100 transition text-sm sm:text-base"
//           >
//             <img
//               src="https://www.svgrepo.com/show/475656/google-color.svg"
//               alt="Google"
//               className="w-5 h-5"
//             />
//             <span className="font-medium text-gray-700">Google</span>
//           </button>

//           <button
//             type="button"
//             className="flex items-center justify-center gap-2 w-full sm:w-1/2 px-4 py-2 border rounded-full shadow-sm hover:bg-gray-100 transition text-sm sm:text-base"
//           >
//             <img
//               src="https://www.svgrepo.com/show/475647/facebook-color.svg"
//               alt="Facebook"
//               className="w-5 h-5"
//             />
//             <span className="font-medium text-gray-700">Facebook</span>
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Login;

import React, { useState, useEffect, useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const [currentState, setCurrentState] = useState("Login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { token, setToken, navigate, backend_Url } = useContext(ShopContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (currentState === "Sign Up") {
        const response = await axios.post(`${backend_Url}/api/user/register`, {
          name,
          email,
          password,
        });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          localStorage.setItem("userId", response.data.user._id);

          toast.success("✅ Registration successful!");
        } else {
          toast.error(response.data.message);
        }
      } else {
        const response = await axios.post(`${backend_Url}/api/user/login`, {
          email,
          password,
        });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
         localStorage.setItem("userId", response.data.user._id);

          toast.success("✅ Login successful!");
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.error("❌ Error during login/register:", error);
      toast.error(error.response?.data?.message || "Something went wrong!");
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-100 via-purple-100 to-indigo-50 px-4">
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col items-center w-full max-w-sm sm:max-w-md bg-white shadow-xl rounded-2xl px-6 sm:px-8 py-8 sm:py-10 gap-5 text-gray-800"
      >
        <div className="inline-flex items-center gap-3 mb-4">
          <p className="text-2xl sm:text-3xl font-bold text-indigo-600">
            {currentState}
          </p>
          <hr className="border-none h-[2px] w-8 sm:w-10 bg-indigo-500" />
        </div>

        {currentState === "Login" ? null : (
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            type="text"
            className="w-full px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-400 outline-none transition text-sm sm:text-base"
            placeholder="Name"
            required
          />
        )}

        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          type="email"
          className="w-full px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-400 outline-none transition text-sm sm:text-base"
          placeholder="E-mail"
          required
        />

        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          type="password"
          className="w-full px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-400 outline-none transition text-sm sm:text-base"
          placeholder="Password"
          required
        />

        <div className="w-full flex flex-col sm:flex-row justify-between text-xs sm:text-sm mt-[-4px] text-gray-600 gap-2 sm:gap-0">
          <p className="cursor-pointer hover:text-indigo-500 hover:underline transition">
            Forgot Password?
          </p>

          {currentState === "Login" ? (
            <p
              onClick={() => setCurrentState("Sign Up")}
              className="cursor-pointer hover:text-indigo-500 hover:underline transition"
            >
              Create Account
            </p>
          ) : (
            <p
              onClick={() => setCurrentState("Login")}
              className="cursor-pointer hover:text-indigo-500 hover:underline transition"
            >
              Login Here
            </p>
          )}
        </div>

        <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium px-6 py-3 mt-4 rounded-full shadow-md hover:from-indigo-700 hover:to-purple-700 transition-transform duration-200 hover:scale-105 text-sm sm:text-base">
          {currentState === "Login" ? "Sign In" : "Sign Up"}
        </button>
      </form>
    </div>
  );
};

export default Login;
