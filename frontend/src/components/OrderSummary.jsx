import { motion } from "framer-motion";
import { useState } from "react";
import { useCartStore } from "../stores/useCartStore";
import { useUserStore } from "../stores/useUserStore";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Lock, CreditCard, Banknote, MapPin } from "lucide-react";
import axios from "../lib/axios";
import toast from "react-hot-toast";

const OrderSummary = () => {
	const { total, subtotal, coupon, isCouponApplied, cart, clearCart } = useCartStore();
	const { user } = useUserStore();
	const navigate = useNavigate();

	const [paymentMethod, setPaymentMethod] = useState("online");
	const [processing, setProcessing] = useState(false);

	const savings = subtotal - total;
	const formattedSubtotal = subtotal.toFixed(2);
	const formattedTotal = total.toFixed(2);
	const formattedSavings = savings.toFixed(2);

	const hasAddress = user?.address?.street && user?.address?.city && user?.address?.pincode;

	const handleCheckout = async () => {
		if (!hasAddress) {
			toast.error("Please add your delivery address in Profile first!");
			return navigate("/profile");
		}

		setProcessing(true);
		try {
			if (paymentMethod === "cod") {
				await axios.post("/payments/cod-order", {
					products: cart,
					couponCode: coupon && isCouponApplied ? coupon.code : null,
					totalAmount: total,
				});
				clearCart();
				toast.success("Order placed with Cash on Delivery!");
				navigate("/orders");
			} else {
				const res = await axios.post("/payments/create-checkout-session", {
					products: cart,
					couponCode: coupon && isCouponApplied ? coupon.code : null,
				});

				if (res.data?.url) {
					window.location.href = res.data.url;
				} else {
					toast.error("Unable to start online checkout session");
				}
			}
		} catch (error) {
			toast.error(
				error.response?.data?.error ||
					error.response?.data?.message ||
					"Failed to initiate checkout"
			);
		} finally {
			setProcessing(false);
		}
	};

	return (
		<motion.div
			className='bg-[#FAF9F6] border border-[#141413]/20 rounded-sm overflow-hidden shadow-sm'
			initial={{ opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4 }}
		>
			<div className='px-5 py-3 bg-[#141413] text-[#F7F5F0] flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em]'>
				<span>Order Summary</span>
				<span className='text-[#D9431F]'>Receipt</span>
			</div>

			<div className='p-5 sm:p-6 space-y-5'>
				{/* Delivery Address Box */}
				<div className='bg-[#F2EFE9] border border-[#141413]/15 rounded-sm p-3.5 text-xs font-mono'>
					<div className='flex items-center justify-between mb-1'>
						<span className='inline-flex items-center gap-1.5 font-bold uppercase text-[#141413]'>
							<MapPin size={13} className='text-[#D9431F]' />
							<span>Deliver To</span>
						</span>
						<Link to='/profile' className='text-[10px] uppercase underline text-[#D9431F]'>
							{hasAddress ? "Change" : "Add Address"}
						</Link>
					</div>
					{hasAddress ? (
						<p className='text-[11px] text-[#141413]/75 leading-relaxed'>
							{user.address.street}, {user.address.city}, {user.address.state} -{" "}
							{user.address.pincode}
							{user.phone && <span className='block mt-0.5'>Phone: {user.phone}</span>}
						</p>
					) : (
						<p className='text-[11px] text-[#D9431F]'>
							No delivery address saved. Click &ldquo;Add Address&rdquo; to continue.
						</p>
					)}
				</div>

				{/* Itemized Products List */}
				<div className='space-y-2.5 border-b border-dashed border-[#141413]/20 pb-4 text-xs font-mono'>
					<div className='text-[10px] uppercase tracking-widest text-[#141413]/50 mb-1'>
						Items ({cart.reduce((sum, item) => sum + item.quantity, 0)})
					</div>
					{cart.map((item) => (
						<div
							key={`${item._id}-${item.isFreeGift ? "gift" : "paid"}`}
							className='flex items-start justify-between gap-3'
						>
							<div className='text-[#141413]/85 leading-snug'>
								<span className='font-medium'>{item.name}</span>
								<span className='text-[#141413]/50 ml-1.5'>×{item.quantity}</span>
							</div>
							<span className='font-semibold text-[#141413] shrink-0'>
								{item.price === 0 ? "FREE" : `₹${(item.price * item.quantity).toFixed(2)}`}
							</span>
						</div>
					))}
				</div>

				{/* Payment Mode Selector */}
				<div className='space-y-2 text-xs font-mono'>
					<span className='block text-[10px] uppercase tracking-widest text-[#141413]/60'>
						Select Payment Method
					</span>
					<div className='grid grid-cols-2 gap-2'>
						<button
							type='button'
							onClick={() => setPaymentMethod("online")}
							className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-sm border text-[11px] font-semibold uppercase cursor-pointer transition-colors ${
								paymentMethod === "online"
									? "bg-[#141413] text-[#F7F5F0] border-[#141413]"
									: "bg-white text-[#141413] border-[#141413]/20 hover:border-[#141413]"
							}`}
						>
							<CreditCard size={14} />
							<span>Card / Online</span>
						</button>
						<button
							type='button'
							onClick={() => setPaymentMethod("cod")}
							className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-sm border text-[11px] font-semibold uppercase cursor-pointer transition-colors ${
								paymentMethod === "cod"
									? "bg-[#141413] text-[#F7F5F0] border-[#141413]"
									: "bg-white text-[#141413] border-[#141413]/20 hover:border-[#141413]"
							}`}
						>
							<Banknote size={14} />
							<span>Cash on Delivery</span>
						</button>
					</div>
				</div>

				{/* Price Breakdown */}
				<div className='space-y-3 text-xs font-mono'>
					<dl className='flex items-center justify-between'>
						<dt className='text-[#141413]/65 uppercase'>Original Price</dt>
						<dd className='font-semibold text-[#141413]'>₹{formattedSubtotal}</dd>
					</dl>

					{savings > 0 && (
						<dl className='flex items-center justify-between'>
							<dt className='text-[#141413]/65 uppercase'>Savings</dt>
							<dd className='font-semibold text-[#D9431F]'>-₹{formattedSavings}</dd>
						</dl>
					)}

					{coupon && isCouponApplied && (
						<dl className='flex items-center justify-between'>
							<dt className='text-[#141413]/65 uppercase'>Coupon ({coupon.code})</dt>
							<dd className='font-semibold text-[#D9431F]'>-{coupon.discountPercentage}%</dd>
						</dl>
					)}

					<dl className='flex items-center justify-between border-t border-[#141413]/15 pt-3.5 text-sm'>
						<dt className='font-bold uppercase text-[#141413]'>Total</dt>
						<dd className='font-bold text-[#141413] text-base'>₹{formattedTotal}</dd>
					</dl>
				</div>

				<motion.button
					disabled={processing}
					className='w-full flex items-center justify-center gap-2 bg-[#141413] hover:bg-[#D9431F] text-[#F7F5F0] py-3 px-5 rounded-sm text-xs font-mono font-semibold uppercase tracking-[0.18em] transition-colors duration-200 cursor-pointer disabled:opacity-50'
					whileTap={{ scale: 0.98 }}
					onClick={handleCheckout}
				>
					<Lock size={14} />
					<span>
						{processing
							? "Processing..."
							: paymentMethod === "cod"
							? "Place COD Order"
							: "Proceed to Online Payment"}
					</span>
				</motion.button>

				<div className='flex items-center justify-center gap-2 pt-1 text-xs font-mono'>
					<span className='text-[#141413]/50'>or</span>
					<Link
						to='/'
						className='inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[#141413] hover:text-[#D9431F] transition-colors'
					>
						<span>Continue Shopping</span>
						<ArrowRight size={14} />
					</Link>
				</div>
			</div>
		</motion.div>
	);
};

export default OrderSummary;
