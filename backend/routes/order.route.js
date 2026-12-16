import express from "express";
import { protectRoute, adminRoute } from "../middlewares/auth.middleware.js";
import { getMyOrders, getAllOrders, updateOrderStatus } from "../controllers/order.controller.js";

const router = express.Router();

router.get("/my-orders", protectRoute, getMyOrders);
router.get("/", protectRoute, adminRoute, getAllOrders);
router.patch("/:id/status", protectRoute, adminRoute, updateOrderStatus);

export default router;
