// import React, { useState } from "react";
// import { assets } from "../assets/assets";
// import axios from "axios";


// const Add = () => {

//     const [image1,setImage1] = useState(false);
//     const [image2,setImage2] = useState(false);
//     const [image3,setImage3] = useState(false);
//     const [image4,setImage4] = useState(false);

//     const [name,setName] = useState("");
//     const [description,setDescription] = useState("");
//     const [category,setCategory] = useState("Men");
//     const [subCategory,setSubCategory] = useState("Topwear");
//     const [price,setPrice] = useState("");
//     const [sizes,setSizes] = useState([]);
//     const [bestseller,setBestseller] = useState(false);


//     const onSubmit = async (e) =>{
//         e.preventDefault();

//         try {
//           const formData = new FormData();
//           image1 && formData.append("image1", image1);
//           image2 && formData.append("image2", image2);
//           image3 && formData.append("image3", image3);
//           image4 && formData.append("image4", image4);


//           formData.append("name", name);
//           formData.append("description", description);
//           formData.append("category", category);
//           formData.append("subCategory", subCategory);
//           formData.append("price", price);
//           formData.append("sizes", JSON.stringify(sizes));
//           formData.append("bestseller", bestseller);

//           const response = 
//         } catch (error) {
          
//         }
//     }

//   return (
//     <div>
//       <form onSubmit={onSubmit} className="flex flex-col w-full items-start gap-3" action="">
//         <div>
//           <p className="mb-2">UPload Images</p>
//           <div className="flex gap-3">
//             <label htmlFor="image1">
//               <img className="w-20" src={!image1 ? assets.uploadArea : URL.createObjectURL(image1)} alt="" />
//               <input onChange={(e)=>setImage1(e.target.files[0])} type="file" id="image1" hidden />
//             </label>

//             <label htmlFor="image2">
//               <img className="w-20" src={!image2 ? assets.uploadArea : URL.createObjectURL(image2)} alt="" />
//               <input onChange={(e)=>setImage2(e.target.files[0])} type="file" id="image2" hidden />
//             </label>

//             <label htmlFor="image3">
//               <img className="w-20" src={!image3 ? assets.uploadArea : URL.createObjectURL(image3)} alt="" />
//               <input onChange={(e)=>setImage3(e.target.files[0])} type="file" id="image3" hidden />
//             </label>

//             <label htmlFor="image4">
//               <img className="w-20 border-radius-5px" src={!image4 ? assets.uploadArea : URL.createObjectURL(image4)} alt="" />
//               <input onChange={(e)=>setImage4(e.target.files[0])} type="file" id="image4" hidden />
//             </label>
//           </div>
//         </div>
//         {/* input text  */}
//         <div className="w-full">
//             <p className="mb-2">Product Name</p>
//             <input onChange={(e)=>setName(e.target.value)} value={name} className="w-full max-w-[500px] px-3 py-2 " type="text" placeholder="Type Here" required />
//         </div>

//         <div className="w-full">
//             <p className="mb-2">Product Description</p>
//             <input onChange={(e)=>setDescription(e.target.value)} value={description} className="w-full max-w-[500px] px-3 py-2 " type="Write content here" placeholder="Type Here" required />
//         </div>

//         <div className="w-full flex flex-col sm:flex-row sm:gap-8">
//             <div>
//                 <p className="mb-2">Product Category</p>
//                 <select onChange={(e)=>setCategory(e.target.value)} value={category} className="px-3 py-2 w-full max-w-[200px]">
//                     <option value="Men">Men</option>
//                     <option value="Women">Women</option>
//                     <option value="Kids">Kids</option>
//                 </select>
//             </div>

//             <div>
//                 <p className="mb-2">Sub Category</p>
//                 <select onChange={(e)=>setSubCategory(e.target.value)} value={subCategory} className="px-3 py-2 w-full max-w-[200px]">
//                     <option value="Topwear">Topwear</option>
//                     <option value="Bottomwear">Bottomwear</option>
//                     <option value="Winterwear">Winterwear</option>
//                 </select>
//             </div>

//             <div>
//                 <p className="mb-2">Product Price</p>
//                 <input onChange={(e)=>setPrice(e.target.value)} value={price} className="w-full px-3 py-2 sm:w-[120px]" type="Number" placeholder="$2500" />
//             </div>
//         </div>

//         <div>
//             <p className="mb-2 ">Product Sizes</p>
//             <div className="flex g-3">
//                 <div onClick={()=>setSizes(prev => prev.includes("S") ? prev.filter(item => item !== "S") : [...prev])}>
//                     <p className={`${sizes.includes("S") ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>S</p>
//                 </div>

//                 <div  onClick={()=>setSizes(prev => prev.includes("M") ? prev.filter(item => item !== "M") : [...prev])}>
//                     <p classname={`${sizes.includes("M") ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>M</p>
//                 </div>

//                 <div onClick={()=>setSizes(prev => prev.includes("L") ? prev.filter(item => item !== "L") : [...prev])}>
//                     <p classname={`${sizes.includes("L") ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>L</p>
//                 </div>

//                 <div onClick={()=>setSizes(prev => prev.includes("XL") ? prev.filter(item => item !== "XL") : [...prev])}>
//                     <p classname={`${sizes.includes("XL") ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>XL</p>
//                 </div>
//                 <div onClick={()=>setSizes(prev => prev.includes("XXL") ? prev.filter(item => item !== "XXL") : [...prev])}>
//                     <p classname={`${sizes.includes("XXL") ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>XXL</p>
//                 </div>
//             </div>
//         </div>

//         <div className="flex gap-2 mt-2">
//             <input onChange={()=>setBestseller(prev => !prev)} checked={bestseller} type="checkbox" id="bestseller" />
//             <label className="cursor-pointer" htmlFor="bestseller">Add TO Bestseller</label>
//         </div>
//         <button className="bg-blue-600 text-white px-6 py-2 rounded-md mt-4" type="submit">Add Product</button>
//       </form>
//     </div>
//   );
// };

// export default Add;

// import React, { useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";
// import backendUrl from "../utils/backend.js";
// import { assets } from "../assets/assets";

// const Add = ({ token, setToken }) => {
//   const [image1, setImage1] = useState(false);
//   const [image2, setImage2] = useState(false);
//   const [image3, setImage3] = useState(false);
//   const [image4, setImage4] = useState(false);

//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [category, setCategory] = useState("Men");
//   const [subCategory, setSubCategory] = useState("Topwear");
//   const [price, setPrice] = useState("");
//   const [sizes, setSizes] = useState([]);
//   const [bestseller, setBestseller] = useState(false);

//   const toggleSize = (size) => {
//     setSizes((prev) =>
//       prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
//     );
//   };

//   const handleUnauthorized = () => {
//     toast.error("Session expired! Redirecting to login...");
//     setToken("");
//     localStorage.removeItem("token");
//   };

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     if (!token) return handleUnauthorized();

//     try {
//       const formData = new FormData();
//       formData.append("name", name);
//       formData.append("description", description);
//       formData.append("category", category);
//       formData.append("subCategory", subCategory);
//       formData.append("price", price);
//       formData.append("bestseller", bestseller);
//       formData.append("sizes", JSON.stringify(sizes));
//       image1 && formData.append("image1", image1);
//       image2 && formData.append("image2", image2);
//       image3 && formData.append("image3", image3);
//       image4 && formData.append("image4", image4);

//       const response = await axios.post(`${backendUrl}/api/product/add`, formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       if (response.data.success) {
//         toast.success("✅ Product added successfully!");
//         // Reset form
//         setName("");
//         setDescription("");
//         setCategory("Men");
//         setSubCategory("Topwear");
//         setPrice("");
//         setSizes([]);
//         setBestseller(false);
//         setImage1(false);
//         setImage2(false);
//         setImage3(false);
//         setImage4(false);
//       } else {
//         toast.error("Failed to add product!");
//       }
//     } catch (error) {
//       console.error("Error adding product:", error);
//       if (error.response && error.response.status === 401) handleUnauthorized();
//       else toast.error("⚠️ Something went wrong. Please try again.");
//     }
//   };

//   return (
//     <div className="p-4">
//       <form
//         onSubmit={onSubmit}
//         className="flex flex-col w-full items-start gap-3 bg-white shadow-md rounded-lg p-5"
//       >
//         {/* Upload Images */}
//         <div>
//           <p className="mb-2 font-semibold">Upload Images</p>
//           <div className="flex gap-3 flex-wrap">
//             {[setImage1, setImage2, setImage3, setImage4].map((setImg, index) => {
//               const img = [image1, image2, image3, image4][index];
//               return (
//                 <label key={index} htmlFor={`image${index + 1}`}>
//                   <img
//                     className="w-20 h-20 border rounded-lg object-cover"
//                     src={!img ? assets.uploadArea : URL.createObjectURL(img)}
//                     alt=""
//                   />
//                   <input
//                     type="file"
//                     id={`image${index + 1}`}
//                     hidden
//                     accept="image/*"
//                     onChange={(e) => setImg(e.target.files[0])}
//                   />
//                 </label>
//               );
//             })}
//           </div>
//         </div>

//         {/* Product Details */}
//         <div className="w-full">
//           <p className="mb-2 font-semibold">Product Name</p>
//           <input
//             onChange={(e) => setName(e.target.value)}
//             value={name}
//             className="w-full max-w-[500px] px-3 py-2 border rounded-md"
//             type="text"
//             placeholder="Type Here"
//             required
//           />
//         </div>

//         <div className="w-full">
//           <p className="mb-2 font-semibold">Product Description</p>
//           <textarea
//             onChange={(e) => setDescription(e.target.value)}
//             value={description}
//             className="w-full max-w-[500px] px-3 py-2 border rounded-md"
//             placeholder="Write content here"
//           />
//         </div>

//         {/* Category and Price */}
//         <div className="w-full flex flex-col sm:flex-row sm:gap-8">
//           <div>
//             <p className="mb-2 font-semibold">Product Category</p>
//             <select
//               onChange={(e) => setCategory(e.target.value)}
//               value={category}
//               className="px-3 py-2 border rounded-md w-full max-w-[200px]"
//             >
//               <option value="Men">Men</option>
//               <option value="Women">Women</option>
//               <option value="Kids">Kids</option>
//             </select>
//           </div>

//           <div>
//             <p className="mb-2 font-semibold">Sub Category</p>
//             <select
//               onChange={(e) => setSubCategory(e.target.value)}
//               value={subCategory}
//               className="px-3 py-2 border rounded-md w-full max-w-[200px]"
//             >
//               <option value="Topwear">Topwear</option>
//               <option value="Bottomwear">Bottomwear</option>
//               <option value="Winterwear">Winterwear</option>
//             </select>
//           </div>

//           <div>
//             <p className="mb-2 font-semibold">Product Price</p>
//             <input
//               onChange={(e) => setPrice(e.target.value)}
//               value={price}
//               className="px-3 py-2 border rounded-md w-full max-w-[150px]"
//               type="number"
//               placeholder="₹2500"
//               required
//             />
//           </div>
//         </div>

//         {/* Sizes */}
//         <div>
//           <p className="mb-2 font-semibold">Product Sizes</p>
//           <div className="flex gap-3 flex-wrap">
//             {["S", "M", "L", "XL", "XXL"].map((size) => (
//               <div key={size} onClick={() => toggleSize(size)}>
//                 <p
//                   className={`px-3 py-1 rounded cursor-pointer ${
//                     sizes.includes(size)
//                       ? "bg-blue-500 text-white"
//                       : "bg-gray-200"
//                   }`}
//                 >
//                   {size}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Bestseller */}
//         <div className="flex items-center gap-2 mt-2">
//           <input
//             onChange={() => setBestseller((prev) => !prev)}
//             checked={bestseller}
//             type="checkbox"
//             id="bestseller"
//           />
//           <label className="cursor-pointer" htmlFor="bestseller">
//             Add to Bestseller
//           </label>
//         </div>

//         <button
//           className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md mt-4"
//           type="submit"
//         >
//           Add Product
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Add;
// import React, { useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";
// import backendUrl from "../utils/backend.js";
// import { assets } from "../assets/assets.js";

// const Add = ({ token, setToken }) => {
//   // Image states initialized as null
//   const [image1, setImage1] = useState(null);
//   const [image2, setImage2] = useState(null);
//   const [image3, setImage3] = useState(null);
//   const [image4, setImage4] = useState(null);

//   // Product details
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [category, setCategory] = useState("Men");
//   const [subCategory, setSubCategory] = useState("Topwear");
//   const [price, setPrice] = useState("");
//   const [sizes, setSizes] = useState([]);
//   const [bestseller, setBestseller] = useState(false);

//   // Toggle sizes
//   const toggleSize = (size) => {
//     setSizes((prev) =>
//       prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
//     );
//   };

//   // Handle unauthorized
//   const handleUnauthorized = () => {
//     toast.error("Session expired! Redirecting to login...");
//     setToken("");
//     localStorage.removeItem("token");
//   };

//   // Submit form
//   const onSubmit = async (e) => {
//     e.preventDefault();
//     if (!token) return handleUnauthorized();

//     try {
//       const formData = new FormData();
//       formData.append("name", name);
//       formData.append("description", description);
//       formData.append("category", category);
//       formData.append("subCategory", subCategory);
//       formData.append("price", price);
//       formData.append("bestseller", bestseller);
//       formData.append("sizes", JSON.stringify(sizes));
//       image1 && formData.append("image1", image1);
//       image2 && formData.append("image2", image2);
//       image3 && formData.append("image3", image3);
//       image4 && formData.append("image4", image4);

//       const response = await axios.post(`${backendUrl}/api/product/add`, formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       console.log(response.data);

//       if (response.data.success) {
//         toast.success("✅ Product added successfully!");
//         // Reset form
//         setName("");
//         setDescription("");
//         setCategory("Men");
//         setSubCategory("Topwear");
//         setPrice("");
//         setSizes([]);
//         setBestseller(false);
//         setImage1(null);
//         setImage2(null);
//         setImage3(null);
//         setImage4(null);
//       } else {
//         toast.error("Failed to add product!");
//       }
//     } catch (error) {
//       console.error("Error adding product:", error);
//       if (error.response && error.response.status === 401) handleUnauthorized();
//       else toast.error("⚠️ Something went wrong. Please try again.");
//     }
//   };

//   // Image upload preview
//   const renderImageUpload = (img, setImg) => (
//     <label className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center cursor-pointer overflow-hidden transition-all hover:scale-105 hover:border-purple-400 bg-white shadow-sm">
//       {img ? (
//         <img src={URL.createObjectURL(img)} alt="Preview" className="w-full h-full object-cover" />
//       ) : (
//         <div className="flex flex-col items-center justify-center text-gray-400 text-lg sm:text-xl font-bold">
//           <img src={assets.uploadArea} alt="Upload" className="w-10 h-10 sm:w-12 sm:h-12" />
//           <span className="text-xs sm:text-sm mt-1">Upload</span>
//         </div>
//       )}
//       <input type="file" accept="image/*" hidden onChange={(e) => setImg(e.target.files[0])} />
//     </label>
//   );

//   return (
//     <div className="p-4 sm:p-6 md:p-8">
//       <form
//         onSubmit={onSubmit}
//         className="flex flex-col w-full gap-6 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 shadow-xl rounded-3xl p-6 sm:p-8 md:p-10"
//       >
//         {/* Upload Images */}
//         <div>
//           <p className="mb-3 text-lg sm:text-xl md:text-2xl font-semibold text-gray-700">
//             Upload Images
//           </p>
//           <div className="flex gap-3 flex-wrap">
//             {[
//               renderImageUpload(image1, setImage1),
//               renderImageUpload(image2, setImage2),
//               renderImageUpload(image3, setImage3),
//               renderImageUpload(image4, setImage4),
//             ]}
//           </div>
//         </div>

//         {/* Product Name */}
//         <div className="w-full">
//           <p className="mb-2 text-lg sm:text-xl md:text-2xl font-semibold text-gray-700">Product Name</p>
//           <input
//             onChange={(e) => setName(e.target.value)}
//             value={name}
//             className="w-full sm:max-w-[500px] px-4 py-3 border-2 border-gray-300 rounded-2xl text-base sm:text-lg md:text-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
//             type="text"
//             placeholder="Type product name here"
//             required
//           />
//         </div>

//         {/* Description */}
//         <div className="w-full">
//           <p className="mb-2 text-lg sm:text-xl md:text-2xl font-semibold text-gray-700">Product Description</p>
//           <textarea
//             onChange={(e) => setDescription(e.target.value)}
//             value={description}
//             className="w-full sm:max-w-[500px] px-4 py-3 border-2 border-gray-300 rounded-2xl text-base sm:text-lg md:text-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
//             placeholder="Write product details here"
//           />
//         </div>

//         {/* Category, Subcategory & Price */}
//         <div className="w-full flex flex-col sm:flex-row sm:gap-6 gap-4">
//           <div className="flex flex-col">
//             <p className="mb-2 text-lg sm:text-xl font-semibold text-gray-700">Category</p>
//             <select
//               onChange={(e) => setCategory(e.target.value)}
//               value={category}
//               className="px-4 py-3 border-2 border-gray-300 rounded-2xl text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
//             >
//               <option value="Men">Men</option>
//               <option value="Women">Women</option>
//               <option value="Kids">Kids</option>
//             </select>
//           </div>

//           <div className="flex flex-col">
//             <p className="mb-2 text-lg sm:text-xl font-semibold text-gray-700">Sub Category</p>
//             <select
//               onChange={(e) => setSubCategory(e.target.value)}
//               value={subCategory}
//               className="px-4 py-3 border-2 border-gray-300 rounded-2xl text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
//             >
//               <option value="Topwear">Topwear</option>
//               <option value="Bottomwear">Bottomwear</option>
//               <option value="Winterwear">Winterwear</option>
//             </select>
//           </div>

//           <div className="flex flex-col">
//             <p className="mb-2 text-lg sm:text-xl font-semibold text-gray-700">Price</p>
//             <input
//               onChange={(e) => setPrice(e.target.value)}
//               value={price}
//               className="px-4 py-3 border-2 border-gray-300 rounded-2xl text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
//               type="number"
//               placeholder="₹2500"
//               required
//             />
//           </div>
//         </div>

//         {/* Sizes */}
//         <div>
//           <p className="mb-2 text-lg sm:text-xl font-semibold text-gray-700">Sizes</p>
//           <div className="flex gap-3 flex-wrap">
//             {["S", "M", "L", "XL", "XXL"].map((size) => (
//               <div key={size} onClick={() => toggleSize(size)}>
//                 <p
//                   className={`px-4 py-2 rounded-2xl cursor-pointer text-base sm:text-lg font-medium transition-all ${
//                     sizes.includes(size)
//                       ? "bg-purple-600 text-white shadow-md"
//                       : "bg-gray-200 text-gray-700 hover:bg-purple-200"
//                   }`}
//                 >
//                   {size}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Bestseller */}
//         <div className="flex items-center gap-3 mt-2">
//           <input
//             onChange={() => setBestseller((prev) => !prev)}
//             checked={bestseller}
//             type="checkbox"
//             id="bestseller"
//             className="w-5 h-5 sm:w-6 sm:h-6 accent-purple-600"
//           />
//           <label className="cursor-pointer text-base sm:text-lg font-medium" htmlFor="bestseller">
//             Add to Bestseller
//           </label>
//         </div>

//         <button
//           className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-2xl font-semibold text-lg sm:text-xl shadow-lg transition-transform hover:scale-105 mt-4"
//           type="submit"
//         >
//           Add Product
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Add;


import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import backendUrl from "../utils/backend.js";
import { assets } from "../assets/assets.js";

const Add = ({ token, setToken }) => {
  // Image states
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);
  const [image4, setImage4] = useState(null);

  // Product details
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [price, setPrice] = useState("");
  const [sizes, setSizes] = useState([]);
  const [bestseller, setBestseller] = useState(false);

  // Toggle size
  const toggleSize = (size) => {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  // Handle Unauthorized
  const handleUnauthorized = () => {
    toast.error("Session expired! Redirecting to login...");
    setToken("");
    localStorage.removeItem("token");
  };

  // Submit form
  const onSubmit = async (e) => {
    e.preventDefault();
    if (!token) return handleUnauthorized();

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("price", price);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(sizes));
      image1 && formData.append("image1", image1);
      image2 && formData.append("image2", image2);
      image3 && formData.append("image3", image3);
      image4 && formData.append("image4", image4);

      const response = await axios.post(`${backendUrl}/api/product/add`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        toast.success("✅ Product added successfully!");
        setName("");
        setDescription("");
        setCategory("Men");
        setSubCategory("Topwear");
        setPrice("");
        setSizes([]);
        setBestseller(false);
        setImage1(null);
        setImage2(null);
        setImage3(null);
        setImage4(null);
      } else {
        toast.error(response.data.message || "Failed to add product!");
      }
    } catch (error) {
      console.error("Error adding product:", error);
      if (error.response?.status === 401) handleUnauthorized();
      else toast.error("⚠️ Something went wrong. Please try again.");
    }
  };

  // Upload preview
  const renderImageUpload = (img, setImg) => (
    <label className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center cursor-pointer overflow-hidden transition-all hover:scale-105 hover:border-purple-500 hover:shadow-md bg-gradient-to-br from-white to-purple-50">
      {img ? (
        <img src={URL.createObjectURL(img)} alt="Preview" className="w-full h-full object-cover" />
      ) : (
        <div className="flex flex-col items-center justify-center text-gray-400 text-lg sm:text-xl font-semibold">
          <img src={assets.uploadArea} alt="Upload" className="w-10 h-10 sm:w-12 sm:h-12 mb-1" />
          <span className="text-xs sm:text-sm">Upload</span>
        </div>
      )}
      <input type="file" accept="image/*" hidden onChange={(e) => setImg(e.target.files[0])} />
    </label>
  );

  return (
    <div className="p-6 md:p-10 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 min-h-screen">
      <form
        onSubmit={onSubmit}
        className="flex flex-col w-full gap-6 bg-white/70 backdrop-blur-md shadow-2xl rounded-3xl p-6 sm:p-8 md:p-10 border border-purple-100"
      >
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 drop-shadow-sm mb-2">
          🛒 Add New Product
        </h1>
        <p className="text-center text-gray-500 text-base mb-6">
          Fill out the product details and upload images below
        </p>

        {/* Upload Images */}
        <div>
          <p className="mb-3 text-lg sm:text-xl font-semibold text-gray-700">Upload Images</p>
          <div className="flex gap-3 flex-wrap">
            {[renderImageUpload(image1, setImage1),
              renderImageUpload(image2, setImage2),
              renderImageUpload(image3, setImage3),
              renderImageUpload(image4, setImage4)]}
          </div>
        </div>

        {/* Product Name */}
        <div>
          <p className="mb-2 text-lg sm:text-xl font-semibold text-gray-700">Product Name</p>
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            className="w-full sm:max-w-[500px] px-4 py-3 border-2 border-gray-300 rounded-2xl text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white shadow-sm hover:shadow-md transition"
            type="text"
            placeholder="Enter product name"
            required
          />
        </div>

        {/* Description */}
        <div>
          <p className="mb-2 text-lg sm:text-xl font-semibold text-gray-700">Product Description</p>
          <textarea
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            className="w-full sm:max-w-[500px] px-4 py-3 border-2 border-gray-300 rounded-2xl text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white shadow-sm hover:shadow-md transition"
            placeholder="Write product details here"
          />
        </div>

        {/* Category, SubCategory & Price */}
        <div className="flex flex-col sm:flex-row gap-5">
          <div className="flex flex-col">
            <p className="mb-2 text-lg sm:text-xl font-semibold text-gray-700">Category</p>
            <select
              onChange={(e) => setCategory(e.target.value)}
              value={category}
              className="px-4 py-3 border-2 border-gray-300 rounded-2xl text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white shadow-sm hover:shadow-md transition"
            >
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>

          <div className="flex flex-col">
            <p className="mb-2 text-lg sm:text-xl font-semibold text-gray-700">Sub Category</p>
            <select
              onChange={(e) => setSubCategory(e.target.value)}
              value={subCategory}
              className="px-4 py-3 border-2 border-gray-300 rounded-2xl text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white shadow-sm hover:shadow-md transition"
            >
              <option value="Topwear">Topwear</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="Winterwear">Winterwear</option>
            </select>
          </div>

          <div className="flex flex-col">
            <p className="mb-2 text-lg sm:text-xl font-semibold text-gray-700">Price (₹)</p>
            <input
              onChange={(e) => setPrice(e.target.value)}
              value={price}
              className="px-4 py-3 border-2 border-gray-300 rounded-2xl text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white shadow-sm hover:shadow-md transition"
              type="number"
              placeholder="2500"
              required
            />
          </div>
        </div>

        {/* Sizes */}
        <div>
          <p className="mb-2 text-lg sm:text-xl font-semibold text-gray-700">Available Sizes</p>
          <div className="flex gap-3 flex-wrap">
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <div key={size} onClick={() => toggleSize(size)}>
                <p
                  className={`px-5 py-2 rounded-2xl cursor-pointer text-base sm:text-lg font-medium transition-all duration-200 ${
                    sizes.includes(size)
                      ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg scale-105"
                      : "bg-gray-200 text-gray-700 hover:bg-purple-200 hover:text-purple-700"
                  }`}
                >
                  {size}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bestseller */}
        <div className="flex items-center gap-3 mt-3">
          <input
            onChange={() => setBestseller((prev) => !prev)}
            checked={bestseller}
            type="checkbox"
            id="bestseller"
            className="w-5 h-5 sm:w-6 sm:h-6 accent-purple-600"
          />
          <label htmlFor="bestseller" className="cursor-pointer text-base sm:text-lg font-medium text-gray-700">
            Mark as Bestseller
          </label>
        </div>

        {/* Submit Button */}
        <button
          className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-10 py-3 rounded-2xl font-semibold text-lg sm:text-xl shadow-lg hover:shadow-2xl transition-transform hover:scale-105 mt-5"
          type="submit"
        >
          ➕ Add Product
        </button>
      </form>
    </div>
  );
};

export default Add;
