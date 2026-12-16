import Order from "../models/order.model.js";

export const getMyOrders = async (req, res) => {
	try {
		const orders = await Order.find({ user: req.user._id })
			.populate("products.product", "name image category price")
			.sort({ createdAt: -1 });

		res.status(200).json(orders);
	} catch (error) {
		console.error("Error fetching user orders:", error.message);
		res.status(500).json({ message: "Server error", error: error.message });
	}
};

export const getAllOrders = async (req, res) => {
	try {
		const orders = await Order.find({})
			.populate("user", "name email")
			.populate("products.product", "name image")
			.sort({ createdAt: -1 });

		res.status(200).json(orders);
	} catch (error) {
		res.status(500).json({ message: "Server error", error: error.message });
	}
};

export const updateOrderStatus = async (req, res) => {
	try {
		const { status } = req.body;
		const order = await Order.findByIdAndUpdate(
			req.params.id,
			{ orderStatus: status },
			{ returnDocument: "after" }
		);
		if (!order) return res.status(404).json({ message: "Order not found" });
		res.status(200).json(order);
	} catch (error) {
		res.status(500).json({ message: "Server error", error: error.message });
	}
};
