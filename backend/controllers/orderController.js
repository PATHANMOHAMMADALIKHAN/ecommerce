import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

// Placing orders using COD method
// const placeOrder = async (req, res) => {
//   try {
//     const { userId, items, amount, address } = req.body;

//     // ✅ Validate required fields
//     if (!userId || !items || !amount || !address) {
//       return res.json({ success: false, message: "Missing order details" });
//     }

//     // ✅ Create new order
//     const orderData = {
//       userId,
//       items,
//       address,
//       amount,
//       paymentMethod: "COD",
//       payment: false,
//       date: Date.now(),
//       status: "Order Placed",
//     };

//     const newOrder = new orderModel(orderData);
//     await newOrder.save();

//     // ✅ Clear user's cart after placing order
//     await userModel.findByIdAndUpdate(userId, { cartData: {} });

//     // ✅ Send success response
//     res.json({ success: true, message: "Order Placed Successfully!" });
//   } catch (error) {
//     console.error("Error in placeOrder:", error);
//     res.json({ success: false, message: error.message });
//   }
// };

const placeOrder = async (req, res) => {
  try {
    // const { userId, items, amount, address } = req.body;
    // console.log("Incoming order:", req.body); // ✅ Debug line
    const { userId, items, amount, address } = req.body;
console.log("Received order details:", { userId, itemsLength: items?.length, amount, address });


    if (!userId || !items || !amount || !address) {
      return res.json({ success: false, message: "Missing order details" });
    }

    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod: "COD",
      payment: false,
      date: Date.now(),
      status: "Order Placed",
    };

    const newOrder = new orderModel(orderData);
    await newOrder.save();
    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    res.json({ success: true, message: "Order Placed Successfully!" });
  } catch (error) {
    console.error("Error in placeOrder:", error);
    res.json({ success: false, message: error.message });
  }
};


// placing orders using Stripe method
const placeOrderStripe = async (req,res) =>{
    
}



// placing orders using Razorpay method
const placeOrderRazorpay = async (req,res) =>{
    
}

// all orders data for admin panel
const allOrders = async (req,res) =>{

    try {
        const orders = await orderModel.find({})
        res.json({success:true , orders})
    } catch (error) {
        console.log(error);
        res.json({success:false  , message: error.message})
        
    }

}

// user order data for frontend
// const userOrders = async (req,res) =>{
//     try {
//         const {userId} = req.body
//         const orders = await orderModel.find({ userId })
//         res.json({success:true, orders})


//     } catch (error) {
//         console.log(error);
//         res.json({success:false , message: error.message})
        
//     }
// }

const userOrders = async (req, res) => {
  try {
    console.log("🟡 userOrders API hit with body:", req.body); // 👈 Add this line
    const { userId } = req.body;
    const orders = await orderModel.find({ userId });
    res.json({ success: true, orders });
  } catch (error) {
    console.log("❌ Error in userOrders:", error);
    res.json({ success: false, message: error.message });
  }
};

// update order status from admin panel
const updateStatus = async(req,res) =>{
  try {
    const {orderId , status} = req.body
    await orderModel.findByIdAndUpdate(orderId , {status})
    res.json({success:true , message:'Status Updated'})
  } catch (error) {
    console.log(error);
    res.json({success:false , message:error.message})
    
  }

}

export {placeOrder , placeOrderStripe , placeOrderRazorpay , allOrders , userOrders , updateStatus }