
// // import multer from "multer";

// // const storage = multer.diskStorage({
// //   destination: function (req, file, callback) {
// //     callback(null, "uploads/"); 
// //     callback(null, file.originalname);
// //   },
// //   filename: function (req, file, callback) {
// //     callback(null, Date.now() + "-" + file.originalname);
// //   },
// // });

// // const upload = multer({ storage: storage });

// // export default upload;

// import multer from "multer";
// import path from "path";
// import fs from "fs";

// // Get absolute path to 'uploads' folder
// const uploadFolder = path.join(process.cwd(), "uploads");

// // Create folder if it doesn't exist
// if (!fs.existsSync(uploadFolder)) {
//   fs.mkdirSync(uploadFolder, { recursive: true });
// }

// const storage = multer.diskStorage({
//   destination: function (req, file, callback) {
//     callback(null, uploadFolder); // absolute path
//   },
//   filename: function (req, file, callback) {
//     const ext = path.extname(file.originalname);
//     const name = path.basename(file.originalname, ext);
//     callback(null, Date.now() + "-" + name + ext);
//   },
// });

// const fileFilter = (req, file, callback) => {
//   const allowedTypes = /jpeg|jpg|png/;
//   const extName = allowedTypes.test(path.extname(file.originalname).toLowerCase());
//   const mimeType = allowedTypes.test(file.mimetype);

//   if (extName && mimeType) callback(null, true);
//   else callback(new Error("Only images (jpeg, jpg, png) are allowed"));
// };

// const limits = {
//   fileSize: 2 * 1024 * 1024, // 2MB
// };

// const upload = multer({ storage, fileFilter, limits });

// export default upload;

import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

export const upload = multer({ storage });

export const uploadProductImages = upload.fields([
  { name: "image1", maxCount: 1 },
  { name: "image2", maxCount: 1 },
  { name: "image3", maxCount: 1 },
  { name: "image4", maxCount: 1 },
]);
export default upload;