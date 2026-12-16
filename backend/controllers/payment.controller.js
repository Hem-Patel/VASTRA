import Coupon from "../models/coupon.model.js";
import Order from "../models/order.model.js";
import User from "../models/user.model.js";
import { stripe } from "../lib/stripe.js";
import { sendOrderConfirmationEmail } from "../lib/email.js";
import Product from "../models/product.model.js";

export const createCheckoutSession = async (req, res) => {
	try {
		const { products, couponCode } = req.body;

		if (!Array.isArray(products) || products.length === 0) {
			return res.status(400).json({ error: "Invalid or empty products array" });
		}

		let totalAmount = 0;

		const lineItems = products.map((product) => {
			const amount = Math.round(product.price * 100);
			totalAmount += amount * product.quantity;

			return {
				price_data: {
					currency: "inr",
					product_data: {
						name: product.name,
						images: product.image && product.image.startsWith("http") ? [product.image] : [],
					},
					unit_amount: amount,
				},
				quantity: product.quantity || 1,
			};
		});

		let coupon = null;
		if (couponCode) {
			coupon = await Coupon.findOne({
				code: couponCode,
				isActive: true,
				$or: [{ userId: req.user._id }, { userId: null }],
			});
			if (coupon) {
				totalAmount -= Math.round((totalAmount * coupon.discountPercentage) / 100);
			}
		}

		const session = await stripe.checkout.sessions.create({
			allowed_payment_method_types: ["card"],
			line_items: lineItems,
			mode: "payment",
			billing_address_collection: "required",
			success_url: `${process.env.CLIENT_URL}/purchase-success?session_id={CHECKOUT_SESSION_ID}`,
			cancel_url: `${process.env.CLIENT_URL}/purchase-cancel`,
			discounts: coupon
				? [
						{
							coupon: await createStripeCoupon(coupon.discountPercentage),
						},
				  ]
				: [],
			metadata: {
				userId: req.user._id.toString(),
				couponCode: couponCode || "",
				products: JSON.stringify(
					products.map((p) => ({
						id: p._id,
						name: p.name,
						quantity: p.quantity,
						price: p.price,
					}))
				),
			},
		});

		if (totalAmount >= 200000) {
			await createNewCoupon(req.user._id);
		}
		res.status(200).json({ id: session.id, url: session.url, totalAmount: totalAmount / 100 });
	} catch (error) {
		console.error("Error processing checkout:", error);
		res.status(500).json({ message: "Error processing checkout", error: error.message });
	}
};

export const checkoutSuccess = async (req, res) => {
	try {
		const { sessionId } = req.body;
		const session = await stripe.checkout.sessions.retrieve(sessionId);

		if (session.payment_status === "paid") {
			if (session.metadata.couponCode) {
				await Coupon.findOneAndUpdate(
					{
						code: session.metadata.couponCode,
						userId: session.metadata.userId,
					},
					{
						isActive: false,
					}
				);
			}

			await User.findByIdAndUpdate(session.metadata.userId, {
				$set: { cartItems: [] },
			});

			const existingOrder = await Order.findOne({ stripeSessionId: sessionId });
			if (existingOrder) {
				return res.status(200).json({
					success: true,
					message: "Order already processed.",
					orderId: existingOrder._id,
				});
			}

			const products = JSON.parse(session.metadata.products);
			const newOrder = new Order({
				user: session.metadata.userId,
				products: products.map((product) => ({
					product: product.id,
					quantity: product.quantity,
					price: product.price,
				})),
				totalAmount: session.amount_total / 100,
				paymentMethod: "Card / Online",
				shippingAddress: {
					phone: req.user?.phone || "",
					street: req.user?.address?.street || "",
					city: req.user?.address?.city || "",
					state: req.user?.address?.state || "",
					pincode: req.user?.address?.pincode || "",
				},
				stripeSessionId: sessionId,
			});

			await newOrder.save();

			for (const item of products) {
				await Product.findByIdAndUpdate(item.id, {
					$inc: { quantity: -item.quantity },
				});
			}

			if (req.user?.email) {
				await sendOrderConfirmationEmail({
					toEmail: req.user.email,
					userName: req.user.name,
					orderId: newOrder._id,
					products,
					totalAmount: session.amount_total / 100,
				});
			}

			res.status(200).json({
				success: true,
				message: "Payment successful, order created, and email sent.",
				orderId: newOrder._id,
			});
		} else {
			res.status(400).json({ message: "Payment not completed yet" });
		}
	} catch (error) {
		console.error("Error processing successful checkout:", error);
		res.status(500).json({ message: "Error processing successful checkout", error: error.message });
	}
};

export const createCodOrder = async (req, res) => {
	try {
		const { products, couponCode, totalAmount } = req.body;

		if (!Array.isArray(products) || products.length === 0) {
			return res.status(400).json({ message: "Your bag is empty" });
		}

		if (!req.user?.address?.street || !req.user?.address?.city || !req.user?.address?.pincode) {
			return res.status(400).json({
				message: "Please save your delivery address in Profile before placing a COD order",
			});
		}

		if (couponCode) {
			await Coupon.findOneAndUpdate(
				{ code: couponCode, userId: req.user._id },
				{ isActive: false }
			);
		}

		const newOrder = new Order({
			user: req.user._id,
			products: products.map((p) => ({
				product: p._id,
				quantity: p.quantity,
				price: p.price,
			})),
			totalAmount,
			paymentMethod: "Cash on Delivery (COD)",
			shippingAddress: {
				phone: req.user.phone || "",
				street: req.user.address.street,
				city: req.user.address.city,
				state: req.user.address.state || "",
				pincode: req.user.address.pincode,
			},
		});

		await newOrder.save();

		await User.findByIdAndUpdate(req.user._id, { $set: { cartItems: [] } });

		for (const item of products) {
			await Product.findByIdAndUpdate(item._id, {
				$inc: { quantity: -item.quantity },
			});
		}

		if (req.user?.email) {
			await sendOrderConfirmationEmail({
				toEmail: req.user.email,
				userName: req.user.name,
				orderId: newOrder._id,
				products,
				totalAmount,
			});
		}

		res.status(201).json({
			success: true,
			orderId: newOrder._id,
			message: "Cash on Delivery order placed successfully!",
		});
	} catch (error) {
		console.error("Error creating COD order:", error);
		res.status(500).json({ message: "Failed to place COD order", error: error.message });
	}
};

async function createStripeCoupon(discountPercentage) {
	const coupon = await stripe.coupons.create({
		percent_off: discountPercentage,
		duration: "once",
	});

	return coupon.id;
}

async function createNewCoupon(userId) {
	await Coupon.findOneAndDelete({ userId });

	const newCoupon = new Coupon({
		code: "GIFT" + Math.random().toString(36).substring(2, 8).toUpperCase(),
		discountPercentage: 10,
		expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
		userId: userId,
	});

	await newCoupon.save();

	return newCoupon;
}
