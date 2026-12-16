import { create } from "zustand";
import axios from "../lib/axios";
import { toast } from "react-hot-toast";

export const useCartStore = create((set, get) => ({
	cart: [],
	coupon: null,
	total: 0,
	subtotal: 0,
	isCouponApplied: false,

	getMyCoupon: async () => {
		try {
			const response = await axios.get("/coupons");
			const couponData =
				response.data?.coupon !== undefined ? response.data.coupon : response.data;
			set({ coupon: couponData || null });
			get().calculateTotals();
		} catch (error) {
			console.error("Error fetching coupon:", error);
		}
	},

	applyCoupon: async (code) => {
		try {
			const { subtotal, cart } = get();
			const response = await axios.post("/coupons/validate", { code, subtotal });
			const couponData = response.data;

			let updatedCart = [...cart];
			if (couponData.freeGift && couponData.freeProduct) {
				const alreadyAdded = updatedCart.some((item) => item.isFreeGift);
				if (!alreadyAdded) {
					updatedCart.push({
						...couponData.freeProduct,
						name: `${couponData.freeProduct.name} (FREE GIFT)`,
						price: 0,
						quantity: 1,
						isFreeGift: true,
					});
				}
			}

			set({ coupon: couponData, isCouponApplied: true, cart: updatedCart });
			get().calculateTotals();
			toast.success(
				couponData.freeGift
					? "FREEGIFT10K applied! Free product added to your bag."
					: "Coupon applied successfully"
			);
		} catch (error) {
			toast.error(error.response?.data?.message || "Failed to apply coupon");
		}
	},

	removeCoupon: () => {
		set((prevState) => ({
			coupon: null,
			isCouponApplied: false,
			cart: prevState.cart.filter((item) => !item.isFreeGift),
		}));
		get().calculateTotals();
		toast.success("Coupon removed");
	},

	getCartItems: async () => {
		try {
			const res = await axios.get("/cart");
			set({ cart: res.data });
			get().calculateTotals();
		} catch (error) {
			set({ cart: [] });
			toast.error(error.response?.data?.message || "An error occurred");
		}
	},

	clearCart: async () => {
		set({ cart: [], coupon: null, total: 0, subtotal: 0, isCouponApplied: false });
	},

	addToCart: async (product) => {
		try {
			await axios.post("/cart", { productId: product._id });
			toast.success("Product added to bag");

			set((prevState) => {
				const existingItem = prevState.cart.find(
					(item) => item._id === product._id && !item.isFreeGift
				);
				const newCart = existingItem
					? prevState.cart.map((item) =>
							item._id === product._id && !item.isFreeGift
								? { ...item, quantity: item.quantity + 1 }
								: item
					  )
					: [...prevState.cart, { ...product, quantity: 1 }];
				return { cart: newCart };
			});
			get().calculateTotals();
		} catch (error) {
			toast.error(error.response?.data?.message || "An error occurred");
		}
	},

	removeFromCart: async (productId) => {
		await axios.delete(`/cart`, { data: { productId } });
		set((prevState) => ({
			cart: prevState.cart.filter((item) => item._id !== productId || item.isFreeGift),
		}));
		get().calculateTotals();
	},

	updateQuantity: async (productId, quantity) => {
		if (quantity === 0) {
			get().removeFromCart(productId);
			return;
		}

		await axios.put(`/cart/${productId}`, { quantity });
		set((prevState) => ({
			cart: prevState.cart.map((item) =>
				item._id === productId && !item.isFreeGift ? { ...item, quantity } : item
			),
		}));
		get().calculateTotals();
	},

	calculateTotals: () => {
		const { cart, coupon, isCouponApplied } = get();
		const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
		let total = subtotal;

		if (coupon && isCouponApplied && coupon.discountPercentage) {
			const discount = subtotal * (coupon.discountPercentage / 100);
			total = subtotal - discount;
		}

		set({ subtotal, total });
	},
}));
