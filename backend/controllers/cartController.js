// // // create 3 functions addtocart , updatecrt , getusercart


// // // add products to user cart
// // const addToCart = async (req, res) => {

// // }


// // // update user cart
// // const updateCart = async (req, res) => {
    
// // }


// // // get user  cart data
// // const getUserCart = async (req, res) => {
    
// // }

// // export { addToCart, updateCart, getUserCart };

// // import Cart from "../models/cartModel.js";
// // import Product from "../models/productModel.js";
// // import userModel from "../models/userModel.js";

// // // 🛒 Add product to cart
// // const addToCart = async (req, res) => {
// //     try {
// //         const {userId , itemId , size} = req.body;

// //         const userData = await userModel.findById(userId);
// //         let cartData = await userData.cartData;

// //         if(cartData[itemId]){
// //             if (cartData[itemId][size]) {
// //                 cartData[itemId][size] += 1;
                
// //             }else{
// //                 cartData[itemId][size] = 1;
// //             }
// //         }else{
// //             cartData[itemId] = {};
// //             cartData[itemId][size] = 1;
// //         }
// //         await userModel.findByIdAndUpdate(userId, {cartData});
// //         res.status(200).json({success:true, message:"Product added to cart"});
// //     } catch (error) {
// //         console.log(error);
// //         res.status(500).json({success:false, message:error.message});
        
// //     }
  
// // };

// // // ✏️ Update cart item quantity
// // const updateCart = async (req, res) => {
// //     try {
// //         const { userId, itemId, size, quantity } = req.body; // action can be 'increment' or 'decrement'
        
// //         const userData = await userModel.findById(userId);
// //         let cartData = await userData.cartData;

// //         cartData[itemId][size] = quantity;

// //         await userModel.findByIdAndUpdate(userId, {cartData});
// //         res.status(200).json({success:true, message:"Cart updated successfully"});

// //     } catch (error) {
// //         console.log(error)
// //         res.status(500).json({success:false, message:error.message});
        
// //     }

// //   };

// // // 📦 Get all cart items for logged-in user
// // const getUserCart = async (req, res) => {

// //     try {
// //         const {userId} = req.body;

// //         const userData = await userModel.findById(userId);
// //         let cartData = await userData.cartData;
        
// //         res.status(200).json({success:true, cartData});

// //     } catch (error) {
// //         console.log(error);
// //         res.status(500).json({success:false, message:error.message});
        
// //     }
  
// // };

// // export { addToCart, updateCart, getUserCart };



// import Cart from "../models/cartModel.js";
// import Product from "../models/productModel.js";
// import userModel from "../models/userModel.js";

// // 🛒 Add product to user cart
// const addToCart = async (req, res) => {
//   try {
//     const { userId, itemId, size } = req.body;

//     // Ensure user exists
//     const userData = await userModel.findById(userId);
//     if (!userData) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

//     // Get user's cart data
//     let cartData = userData.cartData || {};

//     // Update product quantity
//     if (cartData[itemId]) {
//       if (cartData[itemId][size]) {
//         cartData[itemId][size] += 1;
//       } else {
//         cartData[itemId][size] = 1;
//       }
//     } else {
//       cartData[itemId] = {};
//       cartData[itemId][size] = 1;
//     }

//     // Save cart update
//     await userModel.findByIdAndUpdate(userId, { cartData });
//     res.status(200).json({ success: true, message: "Product added to cart" });

//   } catch (error) {
//     console.log("❌ Error in addToCart:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // ✏️ Update item quantity in cart
// // const updateCart = async (req, res) => {
// //   try {
// //     const { userId, itemId, size, quantity } = req.body;

// //     const userData = await userModel.findById(userId);
// //     if (!userData) {
// //       return res.status(404).json({ success: false, message: "User not found" });
// //     }

// //     let cartData = userData.cartData;

// //     // Validate product in cart
// //     if (!cartData[itemId] || !cartData[itemId][size]) {
// //       return res.status(400).json({ success: false, message: "Product not found in cart" });
// //     }

// //     // Update quantity (remove if quantity is 0)
// //     if (quantity <= 0) {
// //       delete cartData[itemId][size];
// //       if (Object.keys(cartData[itemId]).length === 0) {
// //         delete cartData[itemId];
// //       }
// //     } else {
// //       cartData[itemId][size] = quantity;
// //     }

// //     await userModel.findByIdAndUpdate(userId, { cartData });
// //     res.status(200).json({ success: true, message: "Cart updated successfully" });

// //   } catch (error) {
// //     console.log("❌ Error in updateCart:", error);
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };

// // controllers/cartController.js
// const updateCart = async (req, res) => {
//   try {
//     const { userId, itemId, size, quantity } = req.body;

//     const userData = await userModel.findById(userId);
//     if (!userData) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

//     let cartData = userData.cartData || {};

//     // If quantity <= 0, remove the item/size
//     if (!cartData[itemId]) cartData[itemId] = {};
//     if (quantity <= 0) {
//       delete cartData[itemId][size];
//       if (Object.keys(cartData[itemId]).length === 0) delete cartData[itemId];
//     } else {
//       cartData[itemId][size] = quantity;
//     }

//     await userModel.findByIdAndUpdate(userId, { cartData });
//     return res.status(200).json({ success: true, message: "Cart updated successfully", cartData });
//   } catch (error) {
//     console.error("❌ Error in updateCart:", error);
//     return res.status(500).json({ success: false, message: "Failed to update cart" });
//   }
// };







// // 📦 Get all cart items for a user
// // const getUserCart = async (req, res) => {
// //   try {
// //     const { userId } = req.body;

// //     const userData = await userModel.findById(userId);
// //     if (!userData) {
// //       return res.status(404).json({ success: false, message: "User not found" });
// //     }

// //     res.status(200).json({ success: true, cartData: userData.cartData || {} });
// //   } catch (error) {
// //     console.log("❌ Error in getUserCart:", error);
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };


// const getUserCart = async (req, res) => {
//   try {
//     const userId = req.user.id; // ✅ get userId from auth middleware

//     const userData = await userModel.findById(userId);
//     if (!userData) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

//     return res.status(200).json({
//       success: true,
//       cartData: userData.cartData || {},
//     });
//   } catch (error) {
//     console.error("❌ Error in getUserCart:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch user cart",
//     });
//   }
// };


// export { addToCart, updateCart, getUserCart };



// //  new one
// import userModel from "../models/userModel.js";


// // add products to user cart
// const addToCart = async (req, res) => {
//   try {
//     const { userId, itemId, size } = req.body;

//     const userData = await userModel.findById(userId);
//     let cartData = await userData.cartData;

//     if (cartData[itemId]) {
//       if (cartData[itemId][size]) {
//         cartData[itemId][size] += 1;
//       } else {
//         cartData[itemId][size] = 1;
//       }
//     } else{
//       cartData[itemId] = {};
//       cartData[itemId][size] = 1;
//     }

//     await userModel.findByIdAndUpdate(userId, { cartData });
//     res.status(200).json({ success: true, message: "Product added to cart" });
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ success: false, message: error.message });
    
//   }
// }


// // update user cart
// const updateCart = async (req, res) => {

//     try {
//       const { userId, itemId, size, quantity } = req.body; // action can be 'increment' or 'decrement'
      
//       const userData = await userModel.findById(userId);
//       let cartData = await userData.cartData;

//       cartData[itemId][size] = quantity;

//       await userModel.findByIdAndUpdate(userId, {cartData});
//       res.status(200).json({success:true, message:"Cart updated successfully"});
//     } catch (error) {
//       console.log(error);
//       res.status(500).json({success:false, message:error.message});
      
//     }

// }


// // get user  cart data
// const getUserCart = async (req, res) => {

//     try {
//       const {userId} = req.body;

//       const userData = await userModel.findById(userId)
//       let cartData = await userData.cartData;
//       res.status(200).json({success:true, cartData , message:"cart updated"})
//     } catch (error) {
//      console.log(error);
//      res.status(500).json({success:false , message:"error.message"})
      
//     }
// }

// export { addToCart, updateCart, getUserCart };



import userModel from "../models/userModel.js";

// 🛒 Add to Cart
export const addToCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { itemId, size } = req.body;

    const userData = await userModel.findById(userId);
    if (!userData) return res.status(404).json({ success: false, message: "User not found" });

    const cartData = userData.cartData || {};

    // update cart
    if (cartData[itemId]) {
      cartData[itemId][size] = (cartData[itemId][size] || 0) + 1;
    } else {
      cartData[itemId] = { [size]: 1 };
    }

    await userModel.findByIdAndUpdate(userId, { cartData });
    res.status(200).json({ success: true, message: "✅ Product added to cart" });
  } catch (error) {
    console.log("❌ AddToCart Error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🧾 Update Quantity
export const updateCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { itemId, size, quantity } = req.body;

    const userData = await userModel.findById(userId);
    if (!userData) return res.status(404).json({ success: false, message: "User not found" });

    const cartData = userData.cartData || {};
    if (!cartData[itemId]) cartData[itemId] = {};
    cartData[itemId][size] = quantity;

    await userModel.findByIdAndUpdate(userId, { cartData });
    res.status(200).json({ success: true, message: "Cart updated successfully" });
  } catch (error) {
    console.log("❌ UpdateCart Error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🧺 Get User Cart
export const getUserCart = async (req, res) => {
  try {
    const userId = req.userId;

    const userData = await userModel.findById(userId);
    if (!userData) return res.status(404).json({ success: false, message: "User not found" });

    res.status(200).json({ success: true, cartData: userData.cartData || {} });
  } catch (error) {
    console.log("❌ GetCart Error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
