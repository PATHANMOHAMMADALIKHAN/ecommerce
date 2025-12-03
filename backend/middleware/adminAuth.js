// import jwt from "jsonwebtoken";

// const adminAuth = async (req, res, next) => {
//     try {
//         const {token} = req.headers
//         if(!token){
//             return res.json({success: false, message: "Unauthorized Access, Login Again"})

//         }
//         const token_decode = jwt.verify(token, process.env.JWT_SECRET)
//         if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
//             return res.json({success: false, message: "Unauthorized Access, Login Again"})
            
//         }
//         next()
//     } catch (error) {
//         res.json({success: false, message: "Unauthorized Access, Login Again",message: error.message})
//     }
// }
// export default adminAuth;

import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
  try {
    // 1️⃣ Get token from Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized Access, Login Again" });
    }

    const token = authHeader.split(" ")[1]; // Remove "Bearer " prefix

    // 2️⃣ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3️⃣ Check if decoded email matches admin email
    if (decoded.email !== process.env.ADMIN_EMAIL) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized Access, Login Again" });
    }

    // ✅ Token is valid, allow access
    next();
  } catch (error) {
    res
      .status(401)
      .json({ success: false, message: "Unauthorized Access, Login Again", error: error.message });
  }
};

export default adminAuth;
