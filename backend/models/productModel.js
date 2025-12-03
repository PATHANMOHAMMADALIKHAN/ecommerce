// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema({
//     name: {type:String, required: true},
//     description: {type:String, required: true},
//     price: {type:Number, required: true},
//     image: {type:Array, required: true},
//     category: {type:String, required: true},
//     subCategory: {type:String, required: true},
//     sizes: {type:Array, required: true},
//     bestseller: {type:Boolean}

// })
// const productModel =mongoose.models.product ||  mongoose.model("product",productSchema);

// export default productModel;
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: [String], required: true },   // better to define as array of strings
    category: { type: String, required: true },
    subCategory: { type: String, required: true }, // ✅ required because you need it
    sizes: { type: [String], required: true },     // array of strings
    bestseller: { type: Boolean, default: false },  // optional with default
    date:{type: Number , required:true}
});

const productModel =
  mongoose.models.product || mongoose.model("product", productSchema);

export default productModel;
