import express from "express";
import authMiddleware from "../middlewares/auth.js";
import { placeOrder, verifyOrder, usersOrders, listOrders, updateStatus } from "../controllers/orderController.js";

const orderRouter = express.Router();

orderRouter.post("/placeorder", authMiddleware, placeOrder);
orderRouter.post("/verify", verifyOrder);
orderRouter.post("/userorders", authMiddleware, usersOrders);
orderRouter.get("/list", listOrders);
orderRouter.post("/status", updateStatus)

export default orderRouter;