import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/UserRouter.js";
import productRouter from "./routes/productRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";

dotenv.config();

// App config
const app = express();
const PORT = process.env.PORT || 4000;

// Connect to MongoDB
connectDB();
connectCloudinary();

// Middlewares
app.use(express.json());
app.use(cors());

// API endpoints
app.use('/api/user', userRouter);
app.use('/api/product',productRouter);

app.use('/api/cart', cartRouter)

app.use('/api/order',orderRouter)

app.get("/", (req, res) => {
  res.status(200).send("API working from backend");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


// "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZTkzMGEwZjIxN2U0MzAwMWE2OWNlMCIsImlhdCI6MTc2MDI1MjgzMywiZXhwIjoxNzYwODU3NjMzfQ.ufFA4QhYHgaSAQUlawztW961ohR7tPofAOqieB2mNbM",