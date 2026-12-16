import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
	{
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		products: [
			{
				product: {
					type: mongoose.Schema.Types.ObjectId,
					ref: "Product",
					required: true,
				},
				quantity: {
					type: Number,
					required: true,
					min: 1,
				},
				price: {
					type: Number,
					required: true,
					min: 0,
				},
			},
		],
		totalAmount: {
			type: Number,
			required: true,
			min: 0,
		},
		paymentMethod: {
			type: String,
			enum: ["Card / Online", "Cash on Delivery (COD)"],
			default: "Card / Online",
		},
		shippingAddress: {
			phone: { type: String, default: "" },
			street: { type: String, default: "" },
			city: { type: String, default: "" },
			state: { type: String, default: "" },
			pincode: { type: String, default: "" },
		},
		stripeSessionId: {
			type: String,
			unique: true,
			sparse: true,
		},
		orderStatus: {
			type: String,
			enum: ["Confirmed", "Shipped", "Out for Delivery", "Delivered"],
			default: "Confirmed",
		},
	},
	{ timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;
