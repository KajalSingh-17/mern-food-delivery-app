import express from "express";
import {
  placeOrder,
  listOrders,
  updateStatus,
  userOrders,
} from "../controllers/orderController.js";
import authMiddleware from "../middleware/auth.js";

const orderRouter = express.Router();

orderRouter.post("/place", authMiddleware, placeOrder);
orderRouter.get("/list", listOrders);           // admin
orderRouter.post("/status", updateStatus);       // admin
orderRouter.post("/userorders", authMiddleware, userOrders);

export default orderRouter;