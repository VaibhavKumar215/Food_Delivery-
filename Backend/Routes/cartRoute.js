import express from 'express'
import { addToCart,getCart,reduceFromCart,removeFromCart } from '../Controller/cartContoller.js'
import authMiddleware from '../Middleware/auth.js';

const cartRouter = express.Router();

cartRouter.post("/add",authMiddleware,addToCart)
cartRouter.post("/reduce",authMiddleware,reduceFromCart)
cartRouter.post("/remove",authMiddleware,removeFromCart)
cartRouter.post("/get",authMiddleware,getCart)

export default cartRouter;