import Coupon from "../models/coupon.model.js";
import Product from "../models/product.model.js";

export const getCoupon = async (req, res) => {
	try {
		const coupon = await Coupon.findOne({ userId: req.user._id, isActive: true });
		res.status(200).json(coupon || null);
	} catch (error) {
		console.error("Error fetching coupon:", error);
		res.status(500).json({ message: "Error fetching coupon" });
	}
};

export const validateCoupon = async (req, res) => {
	try {
		const { code, subtotal = 0 } = req.body;
		const coupon = await Coupon.findOne({
			code: code?.trim().toUpperCase(),
			isActive: true,
			$or: [{ userId: req.user._id }, { userId: null }],
		});

		if (!coupon) {
			return res.status(404).json({ message: "Coupon not found" });
		}

		if (coupon.expirationDate < new Date()) {
			coupon.isActive = false;
			await coupon.save();
			return res.status(400).json({ message: "Coupon has expired" });
		}

		if (subtotal < coupon.minAmount) {
			return res.status(400).json({
				message: `Minimum order of ₹${coupon.minAmount} required for ${coupon.code}`,
			});
		}

		let freeProduct = null;
		if (coupon.freeGift) {
			freeProduct = await Product.findOne({ price: { $lte: 1500 } }).lean();
		}

		res.json({
			message: "Coupon is valid",
			code: coupon.code,
			discountPercentage: coupon.discountPercentage,
			freeGift: coupon.freeGift,
			freeProduct,
		});
	} catch (error) {
		console.error("Error validating coupon:", error);
		res.status(500).json({ message: "Error validating coupon" });
	}
};
