// we create four controller functions
import { v2 as cloudinary  } from "cloudinary";
import Product from "../models/productModel.js";

// ================ function for add product ================



const addProduct = async (req, res) => {
  try {
    const { name, description, price, category, subCategory, bestseller, sizes } = req.body;

    // Collect uploaded files dynamically
    const files = [];
    ["image1", "image2", "image3", "image4"].forEach((field) => {
      if (req.files[field]) {
        files.push(req.files[field][0]);
      }
    });

    // Upload images to Cloudinary
    const imageUrls = await Promise.all(
      files.map(async (file) => {
        const result = await cloudinary.uploader.upload(file.path, { resource_type: "image" });
        return result.secure_url;
      })
    );

    // Create product with Cloudinary URLs
    const productData = new Product({
      name,
      description,
      price: Number(price),
      category,
      subCategory,
      sizes: JSON.parse(sizes),         // sizes should come as JSON string from frontend
      bestseller: bestseller === "true" ? true : false, // convert string to boolean
      image: imageUrls,                 // save Cloudinary URLs
      date: Date.now()                  // ✅ current timestamp
    });

    const savedProduct = await productData.save();

    console.log("✅ Product saved:", savedProduct);

    res.json({
      success: true,
      message: "Product added successfully",
      product: savedProduct
    });

  } catch (error) {
    console.error("❌ Error adding product:", error.message);
    res.json({ success: false, message: error.message });
  }
};

export default addProduct;




// ================ function for list product ================
const listProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json({ success: true, products });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ================ function for remove product ================
const removeProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Try deleting product
    const deleted = await Product.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, message: "Product removed successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
// ================ function for single info product ================
const singleProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      return res.json({ success: false, message: "Product not found" });
    }

    res.json({ success: true, product });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};



export { addProduct, listProducts, removeProduct, singleProduct };
