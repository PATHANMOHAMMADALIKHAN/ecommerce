// import express from 'express';
// import {  addToCart, updateCart, getUserCart } from '../controllers/cartController.js';
// import authUser from '../middleware/auth.js';


// const cartRouter = express.Router()

// cartRouter.post('/add', authUser,addToCart)
// cartRouter.put('/update/:id',authUser, updateCart)
// cartRouter.get('/:userId',authUser, getUserCart)

// export default cartRouter;

// import express from "express";
// import { addToCart, updateCart, getUserCart } from "../controllers/cartController.js";
// import authUser from "../middleware/auth.js";

// const cartRouter = express.Router();

// // Add, update, and get cart
// cartRouter.post("/get", authUser, getUserCart);
// cartRouter.post("/add", authUser, addToCart);
// cartRouter.post("/update", authUser, updateCart);


// export default cartRouter;


import express from "express";
import { addToCart, updateCart, getUserCart } from "../controllers/cartController.js";
import authUser from "../middleware/auth.js";

const cartRouter = express.Router();

// Routes
cartRouter.get("/", authUser, getUserCart);
cartRouter.post("/add", authUser, addToCart);
cartRouter.post("/update", authUser, updateCart);

export default cartRouter;
