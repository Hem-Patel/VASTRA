import express from "express";
import {
	deleteProduct,
	createProduct,
	getAllProducts,
	getfeaturedProducts,
	getRecommendedProducts,
	getProductsByCategory,
	toggleFeaturedProduct,
	getProductById,
} from "../controllers/product.controller.js";
import { protectRoute, adminRoute } from "../middlewares/auth.middleware.js";
import Product from "../models/product.model.js";

const router = express.Router();

router.get("/", protectRoute, adminRoute, getAllProducts);
router.get("/featured", getfeaturedProducts);
router.get("/category/:category", getProductsByCategory);
router.get("/recommendations", getRecommendedProducts);

router.post("/", protectRoute, adminRoute, createProduct);
router.get("/:id", getProductById);
router.put("/:id/stock", protectRoute, adminRoute, async (req, res) => {
	try {
		const updatedProduct = await Product.findByIdAndUpdate(
			req.params.id,
			{ quantity: req.body.quantity },
			{ returnDocument: "after" }
		);
		res.status(200).json(updatedProduct);
	} catch (error) {
		res.status(500).json({ message: "Error updating stock", error: error.message });
	}
});
router.patch("/:id", protectRoute, adminRoute, toggleFeaturedProduct);
router.delete("/:id", protectRoute, adminRoute, deleteProduct);

export default router;
