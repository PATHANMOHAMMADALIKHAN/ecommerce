// import { createContext,  useEffect, useState } from "react";
// // import { products } from "../assets/assets"; i will import from baackend
// import { toast } from "react-toastify";
// import {useNavigate} from "react-router-dom"
// import axios from "axios";


// export const ShopContext = createContext();

// const ShopContextProvider = (props)=>{
// const currency = '$';
// const delivery_fee = 10;
// const backend_Url = import.meta.env.VITE_BACKEND_URL;
// const [search,setSearch] = useState('');
// const [showSearch,setShowSearch] = useState(false);
// const [cartItems,setCartItems] = useState({});
// const [products,setProducts] = useState([]);
// const [token,setToken] = useState('');
// const navigate = useNavigate();


// const addToCart = async (itemId, size) => {
//   if (!size) {
//     toast.warn("⚠️ Please select a product size!");
//     return;
//   }

//   // Clone cart items
//   let cartData = structuredClone(cartItems);

//   // Update local cart
//   if (cartData[itemId]) {
//     if (cartData[itemId][size]) {
//       cartData[itemId][size] += 1;
//     } else {
//       cartData[itemId][size] = 1;
//     }
//   } else {
//     cartData[itemId] = {};
//     cartData[itemId][size] = 1;
//   }

//   // Update state immediately
//   setCartItems(cartData);
//   toast.success("✅ Product added to cart!");

//   // Send to backend if logged in
//   if (token) {
//     try {
//       await axios.post(
//         `${backend_Url}/api/cart/add`,
//         {
//           itemId,
//           size,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`, // ✅ Correct way to send token
//           },
//         }
//       );
//     } catch (error) {
//       console.log("❌ Error adding to cart:", error);
//       toast.error("Failed to sync cart with server!" ,error.message);
//     }
//   }
// };

// const getCartAmount = () => {
//   let totalAmount = 0;

//   for (const productId in cartItems) {
//     const itemInfo = products.find(product => product._id === productId);

//     if (!itemInfo) continue; // Skip if product not found

//     for (const size in cartItems[productId]) {
//       const quantity = cartItems[productId][size];
//       if (quantity > 0) {
//         totalAmount += itemInfo.price * quantity;
//       }
//     }
//   }

//   return totalAmount;
// };


// // const getCartCount = ()=>{
// //     let totalCount = 0;

// //     for(const items in cartItems){
// //         for(const item in cartItems[items]){

// //             try {
// //                 if (cartItems[item][item] > 0 ) {
// //                     totalCount += cartItems[items][item];
                    
// //                 }
// //             } catch (error) {
                
// //             }
// //         }
// //     }
// //     return totalCount;
// // }


// const getCartCount = () => {
//   let totalCount = 0;

//   for (const productId in cartItems) {
//     const sizes = cartItems[productId];
//     for (const size in sizes) {
//       totalCount += sizes[size]; // add quantity for each size
//     }
//   }

//   return totalCount;
// };

// // const updateQuantity = async (itemId,size,quantity)=>{
    
// //     let cartData = structuredClone(cartItems);

// //     cartData[itemId][size] = quantity;

// //     setCartItems(cartData)

// //     if (token) {
// //       try {
// //         await axios.post(`${backend_Url}/api/cart/update`,{
// //           itemId,size,quantity
// //         }, {
// //           headers: {
// //             Authorization: `Bearer ${token}`, // ✅ Correct way to send token
// //           },
// //         })
// //       } catch (error) {
// //         console.log(error);
// //         toast.error("Failed to update cart on server" , error.message);
        
// //       }
// //       console.log("Update Cart URL:", `${backend_Url}/api/cart/update`);

      
// //     }

// // }

// const updateQuantity  = async (itemId,size , quantity) =>{
//   let cartData = structuredClone(cartItems);
//   cartData[itemId][size] = quantity;
//   setCartItems(cartData)

//   if (token) {
//     try {
//        await axios.post(
//         `${backend_Url}/api/cart/update`,
//         {
//           itemId,
//           size,
//           quantity
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`, // ✅ Correct way to send token
//           },
//         }
//       );
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);

    
      
//     }    
//   }
// }


// const getProductsData = async () => {
//   try {
//     const response = await axios.get(`${backend_Url}/api/product/list`);
//     if(response.data){
//       setProducts(response.data.products);
//     }else{
//       toast.error("Failed to fetch products");
//     }
//   } catch (error) {
//     console.error("Error fetching products:", error);
//     toast.error("An error occurred while fetching products");
//   }
// };

// const getUserCart = async (token) => {
 
//     try {

//     const response =  await axios.post(
//         `${backend_Url}/api/cart/get`,
//         {
          
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`, // ✅ Correct way to send token
//           },
//         }
//       );

//       if (response.data.success) {
//         setCartItems(response.data.cartData)
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
      
//     }
// };

// useEffect(() => {
//   getProductsData();
// }, []);

// useEffect(() => {
//   if (!token && localStorage.getItem('token')) {
//     setToken(localStorage.getItem('token'))
//     getUserCart(localStorage.getItem('token'));
//   }
// },[])


//     const value = {
//         products,currency,delivery_fee,search,setSearch,showSearch,setShowSearch,
//         cartItems,addToCart,getCartCount,updateQuantity,getCartAmount,navigate,backend_Url,token,setToken
//     }
//     return(
//         <ShopContext.Provider value={value}>
//             {props.children }
//         </ShopContext.Provider>
//     )
// }

// export default ShopContextProvider;








// import { createContext, useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// export const ShopContext = createContext();

// const ShopContextProvider = (props) => {
//   const currency = "$";
//   const delivery_fee = 10;
//   const backend_Url = import.meta.env.VITE_BACKEND_URL;
//   const [search, setSearch] = useState("");
//   const [showSearch, setShowSearch] = useState(false);
//   const [cartItems, setCartItems] = useState({});
//   const [products, setProducts] = useState([]);
//   const [token, setToken] = useState("");
//   const navigate = useNavigate();

//   // 🛒 Add To Cart
//   const addToCart = async (itemId, size) => {
//     if (!size) return toast.warn("⚠️ Please select a product size!");

//     const newCart = structuredClone(cartItems);
//     if (newCart[itemId]) {
//       newCart[itemId][size] = (newCart[itemId][size] || 0) + 1;
//     } else {
//       newCart[itemId] = { [size]: 1 };
//     }

//     setCartItems(newCart);
//     toast.success("✅ Product added to cart!");

//     if (token) {
//       try {
//         await axios.post(
//           `${backend_Url}/api/cart/add`,
//           { itemId, size },
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//               "Content-Type": "application/json",
//             },
//           }
//         );
//       } catch (error) {
//         console.error("❌ Error adding to cart:", error);
//         toast.error("Failed to sync cart with server!");
//       }
//     }
//   };

//   // 🔢 Update Quantity
//   const updateQuantity = async (itemId, size, quantity) => {
//     const newCart = structuredClone(cartItems);
//     newCart[itemId][size] = quantity;
//     setCartItems(newCart);

//     if (token) {
//       try {
//         await axios.post(
//           `${backend_Url}/api/cart/update`,
//           { itemId, size, quantity },
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//               "Content-Type": "application/json",
//             },
//           }
//         );
//       } catch (error) {
//         console.error("❌ Error updating cart:", error);
//         toast.error("Failed to update cart on server!");
//       }
//     }
//   };

//   // 💰 Total Price
//   const getCartAmount = () => {
//     let total = 0;
//     for (const id in cartItems) {
//       const item = products.find((p) => p._id === id);
//       if (!item) continue;
//       for (const size in cartItems[id]) {
//         total += item.price * cartItems[id][size];
//       }
//     }
//     return total;
//   };

//   // 🧮 Count
//   const getCartCount = () => {
//     let count = 0;
//     for (const id in cartItems) {
//       for (const size in cartItems[id]) count += cartItems[id][size];
//     }
//     return count;
//   };

//   // 📦 Fetch Products
//   const getProductsData = async () => {
//     try {
//       const res = await axios.get(`${backend_Url}/api/product/list`);
//       if (res.data.products) setProducts(res.data.products);
//     } catch {
//       toast.error("Failed to load products");
//     }
//   };

//   // 🧺 Fetch User Cart
//   const getUserCart = async (token) => {
//     try {
//       const res = await axios.get(`${backend_Url}/api/cart`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       if (res.data.success) setCartItems(res.data.cartData);
//     } catch (error) {
//       console.error("❌ Error fetching cart:", error);
//     }
//   };

//   // 🔁 Initial Load
//   useEffect(() => {
//     getProductsData();
//   }, []);

//   // 🔐 Load Cart if Logged In
//   useEffect(() => {
//     const savedToken = localStorage.getItem("token");
//     if (savedToken) {
//       setToken(savedToken);
//       getUserCart(savedToken);
//     }
//   }, []);

//   const value = {
//   products,
//   currency,
//   delivery_fee,
//   search,
//   setSearch,
//   showSearch,
//   setShowSearch,
//   cartItems,
//   setCartItems, // ✅ needed for PlaceOrder.jsx
//   addToCart,
//   getCartCount,
//   updateQuantity,
//   getCartAmount,
//   navigate,
//   backend_Url,
//   token,
//   setToken,
// };


//   return (
//     <ShopContext.Provider value={value}>
//       {props.children}
//     </ShopContext.Provider>
//   );
// };

// export default ShopContextProvider;


import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = "₹";
  const delivery_fee = 10;
  const backend_Url = import.meta.env.VITE_BACKEND_URL;

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([]);
  const [token, setToken] = useState("");
  const navigate = useNavigate();

  // 🛒 Add to Cart
  const addToCart = async (itemId, size) => {
    if (!size) return toast.warn("⚠️ Please select a product size!");

    const newCart = structuredClone(cartItems);
    newCart[itemId] = {
      ...(newCart[itemId] || {}),
      [size]: (newCart[itemId]?.[size] || 0) + 1,
    };

    setCartItems(newCart);
    toast.success("✅ Product added to cart!");

    localStorage.setItem("cartItems", JSON.stringify(newCart));

    if (token) {
      try {
        await axios.post(
          `${backend_Url}/api/cart/add`,
          { itemId, size },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
      } catch (error) {
        console.error("❌ Error adding to cart:", error);
        toast.error("Failed to sync cart with server!");
      }
    }
  };

  // 🔢 Update quantity
  const updateQuantity = async (itemId, size, quantity) => {
    const newCart = structuredClone(cartItems);
    newCart[itemId][size] = quantity;
    setCartItems(newCart);
    localStorage.setItem("cartItems", JSON.stringify(newCart));

    if (token) {
      try {
        await axios.post(
          `${backend_Url}/api/cart/update`,
          { itemId, size, quantity },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
      } catch (error) {
        console.error("❌ Error updating cart:", error);
        toast.error("Failed to update cart on server!");
      }
    }
  };

  // 💰 Total price
  const getCartAmount = () => {
    let total = 0;
    for (const id in cartItems) {
      const item = products.find((p) => p._id === id);
      if (!item) continue;
      for (const size in cartItems[id]) {
        total += item.price * cartItems[id][size];
      }
    }
    return total;
  };

  // 🧮 Item count
  const getCartCount = () => {
    let count = 0;
    for (const id in cartItems) {
      for (const size in cartItems[id]) count += cartItems[id][size];
    }
    return count;
  };

  // 📦 Fetch products
  const getProductsData = async () => {
    try {
      const res = await axios.get(`${backend_Url}/api/product/list`);
      if (res.data.products) {
        setProducts(res.data.products);
        localStorage.setItem("products", JSON.stringify(res.data.products));
      }
    } catch {
      toast.error("Failed to load products");
    }
  };

  // 🧺 Fetch user cart
  const getUserCart = async (token) => {
    try {
      const res = await axios.get(`${backend_Url}/api/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setCartItems(res.data.cartData);
        localStorage.setItem("cartItems", JSON.stringify(res.data.cartData));
      }
    } catch (error) {
      console.error("❌ Error fetching cart:", error);
    }
  };

  // 🔁 Load products & cart from localStorage first
  useEffect(() => {
    const savedProducts = localStorage.getItem("products");
    const savedCart = localStorage.getItem("cartItems");
    const savedToken = localStorage.getItem("token");

    if (savedProducts) setProducts(JSON.parse(savedProducts));
    else getProductsData(); // fetch if not cached

    if (savedCart) setCartItems(JSON.parse(savedCart));

    if (savedToken) {
      setToken(savedToken);
      getUserCart(savedToken);
    }
  }, []);

  // 🧠 Auto-save cart to localStorage on every change
  useEffect(() => {
    if (Object.keys(cartItems).length > 0) {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }
  }, [cartItems]);

  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    setCartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
    backend_Url,
    token,
    setToken,
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
