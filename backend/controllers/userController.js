// import validator from "validator";
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import userModel from "../models/userModel.js";

// const createToken = (id) => {
//   return jwt.sign({ id }, process.env.JWT_SECRET)};


// // route for user login
// const loginUser = async (req, res) => {


// }

// // route for user registration
// const registerUser = async (req, res) => {
//   // res.json({ message: "User registered API successfully" });
//   try {
//     const { name, email, password } = req.body;
//     // check if user already exists
//     const exist = await userModel.findOne({email});
//     if(exist){
//       return res.status(200).json({message: "User already exists", success: false});
//     }
//     // validate for email and strong password
//     if (!validator.isEmail(email)) {
//       return res.status(200).json({ message: "Invalid email , pls enter a valid e-mail", success: false });
//     }
//     if (password.length < 8) {
//       return res.status(200).json({ message: "Please enter a Strong password.", success: false });
//     }
//     //  hashing user password
//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, salt);

//     // create new user
//     const newUser = new userModel({
//       name,
//       email,
//       password: hashedPassword,
//     });
//     const user = await newUser.save();

//     const token = createToken(user._id);
//     res.status(200).json({ message: "User registered successfully", success: true, token });


//   } catch (error) {
//     console.log("Error in user registration", error);
//     res.status(500).json({ message: "Error in user registration", success: false });
    
    
//   }

// }

// // route for admin login
// const adminLogin = async (req, res) => {

// }

// export { loginUser, registerUser , adminLogin };

import validator from "validator";   // ✅ Library for email validation
import bcrypt from "bcrypt";        // ✅ For hashing & comparing passwords
import jwt from "jsonwebtoken";     // ✅ For generating JSON Web Tokens (JWTs)
import userModel from "../models/userModel.js";  // ✅ User schema/model

// --------------------
// 🔑 Function to create JWT token
// --------------------
const createToken = (id) => {
  // Payload contains user id
  // Secret key comes from .env
  // Expiry: 7 days
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// --------------------
// 📝 User Registration Route
// --------------------
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1️⃣ Check if user already exists in DB
    const exist = await userModel.findOne({ email });
    if (exist) {
      return res.status(200).json({
        message: "User already exists",
        success: false
      });
    }

    // 2️⃣ Validate email format
    if (!validator.isEmail(email)) {
      return res.status(200).json({
        message: "Invalid email, please enter a valid e-mail",
        success: false
      });
    }

    // 3️⃣ Validate password strength
    // Rule: exactly 8 chars, 1 uppercase, 1 lowercase, numbers allowed
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8}$/;
    if (!passwordRegex.test(password)) {
      return res.status(200).json({
        message:
          "Password must be exactly 8 characters, include 1 uppercase, 1 lowercase, and numbers only",
        success: false
      });
    }

    // 4️⃣ Hash password before saving
    const salt = await bcrypt.genSalt(10);         // Generate salt
    const hashedPassword = await bcrypt.hash(password, salt); // Hash password

    // 5️⃣ Save new user in DB
    const newUser = new userModel({ name, email, password: hashedPassword });
    const user = await newUser.save();

    // 6️⃣ Generate JWT token
    const token = createToken(user._id);

    // 7️⃣ Send response back
    res.status(200).json({
      message: "User registered successfully",
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    console.error("❌ Error in user registration:", error);
    res.status(500).json({
      message: "Error in user registration",
      success: false
    });
  }
};

// --------------------
// 🔐 User Login Route
// --------------------
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Check if user exists
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "User not found",
        success: false
      });
    }

    // 2️⃣ Compare password with hashed one
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Incorrect password",
        success: false
      });
    }

    // 3️⃣ Generate JWT token
    const token = createToken(user._id);

    // 4️⃣ Send response
    res.status(200).json({
      message: "Login successful",
      success: true,
      token,
      user: { _id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    console.error("❌ Error in user login:", error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

// --------------------
// 🛠 Admin Login Route
// --------------------
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Compare credentials with environment variables
    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      // ✅ Create JWT token with 1 hour expiry
      const token = jwt.sign(
        { email }, 
        process.env.JWT_SECRET, 
        { expiresIn: "1h" }
      );

      // ✅ Send success response
      return res.json({
        success: true,
        message: "Admin login successful",
        token
      });
    } else {
      // ❌ Invalid credentials
      return res.status(401).json({
        success: false,
        message: "Invalid admin credentials"
      });
    }

  } catch (error) {
    // ❌ Catch unexpected errors
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// --------------------
// 📤 Export controllers
// --------------------
export { loginUser, registerUser, adminLogin };
