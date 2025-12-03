// // // import jwt from 'jsonwebtoken';


// // // const authUser = async (req, res, next) => {

// // //     const token = req.headers;
// // //     if (!token) {
// // //         return res.json({success:false, message: "Unauthorized access login Again..!"});
        
// // //     }

// // //     try {
// // //         const token_decode = jwt.verify(token, process.env.JWT_SECRET);
// // //         req.body.userId = token_decode.id;
// // //         next();
// // //     } catch (error) {
// // //         console.log(error);
// // //         res.json({success:false, message: "error.message"});
        
// // //     }

// // // }
// // // export default authUser;

// // import jwt from "jsonwebtoken";

// // const authUser = (req, res, next) => {
// //   try {
// //     const authHeader = req.headers.authorization;

// //     if (!authHeader || !authHeader.startsWith("Bearer ")) {
// //       return res.status(401).json({
// //         success: false,
// //         message: "Unauthorized access. Please login.",
// //       });
// //     }

// //     const token = authHeader.split(" ")[1];
// //     const decoded = jwt.verify(token, process.env.JWT_SECRET);

// //     // ✅ Store user info safely
// //     req.user = { id: decoded.id };

// //     next();
// //   } catch (error) {
// //     console.error("Auth error:", error);
// //     return res.status(403).json({
// //       success: false,
// //       message: "Invalid or expired token.",
// //     });
// //   }
// // };

// // export default authUser;



// import jwt from "jsonwebtoken";


// const authUser = (req, res, next) => {

//   const {token} = req.headers;
//   if(!token){
//     return res.status(401).json({success:false, message: "Unauthorized access. Please login."});
//   }
//   try {
//     const token_decode = jwt.verify(token, process.env.JWT_SECRET);
//     req.body.userId = token_decode.id;
//     next();
//   } catch (error) {
//     console.log(error);
//     return res.status(403).json({success:false, message: "Invalid or expired token." , message: error.message});
    
//   }
// }
// export default authUser;


import jwt from "jsonwebtoken";

const authUser = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ success: false, message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id; // ✅ store userId in request
    next();
  } catch (error) {
    console.log("❌ Auth error:", error.message);
    res.status(403).json({ success: false, message: "Invalid or expired token" });
  }
};

export default authUser;
