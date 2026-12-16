import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Tag, X } from "lucide-react";
import { useCartStore } from "../stores/useCartStore";

const GiftCouponCard = () => {
	const [userInputCode, setUserInputCode] = useState("");
	const { coupon, isCouponApplied, applyCoupon, getMyCoupon, removeCoupon } = useCartStore();

	useEffect(() => {
		getMyCoupon();
	}, [getMyCoupon]);

	useEffect(() => {
		if (coupon) setUserInputCode(coupon.code);
	}, [coupon]);

	const handleApplyCoupon = () => {
		if (!userInputCode.trim()) return;
		applyCoupon(userInputCode.trim());
	};

	const handleRemoveCoupon = async () => {
		await removeCoupon();
		setUserInputCode("");
	};

	return (
		<motion.div
			className='bg-[#FAF9F6] border border-[#141413]/20 rounded-sm p-5 sm:p-6 space-y-4'
			initial={{ opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4, delay: 0.1 }}
		>
			<div className='flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#141413]'>
				<Tag size={14} className='text-[#D9431F]' />
				<span>Voucher or Gift Code</span>
			</div>

			<div className='space-y-3'>
				<input
					type='text'
					id='voucher'
					className='w-full h-10 px-3.5 bg-white border border-[#141413]/20 rounded-sm text-xs font-mono uppercase tracking-wider text-[#141413] placeholder-[#141413]/35 focus:outline-none focus:border-[#141413] focus:ring-1 focus:ring-[#141413]'
					placeholder='Enter code here'
					value={userInputCode}
					onChange={(e) => setUserInputCode(e.target.value)}
				/>

				<button
					type='button'
					onClick={handleApplyCoupon}
					className='w-full py-2.5 px-4 bg-[#E7E3D8] hover:bg-[#141413] text-[#141413] hover:text-[#F7F5F0] border border-[#141413]/20 rounded-sm text-xs font-mono font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer'
				>
					Apply Code
				</button>
			</div>

			{isCouponApplied && coupon && (
				<div className='pt-4 border-t border-[#141413]/15 space-y-2.5'>
					<div className='flex items-center justify-between text-xs font-mono'>
						<span className='text-[#141413]/65 uppercase'>Applied Coupon</span>
						<span className='font-bold text-[#D9431F]'>
							{coupon.code} (-{coupon.discountPercentage}%)
						</span>
					</div>

					<button
						type='button'
						onClick={handleRemoveCoupon}
						className='w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 border border-[#D9431F]/40 text-[#D9431F] hover:bg-[#D9431F] hover:text-[#F7F5F0] rounded-sm text-[11px] font-mono font-semibold uppercase tracking-wider transition-colors cursor-pointer'
					>
						<X size={13} />
						<span>Remove Coupon</span>
					</button>
				</div>
			)}

			{coupon && !isCouponApplied && (
				<div className='pt-4 border-t border-[#141413]/15'>
					<p className='text-[11px] font-mono uppercase tracking-wider text-[#141413]/60'>
						Your Available Coupon:
					</p>
					<p className='mt-1 text-xs font-mono font-bold text-[#141413]'>
						{coupon.code} — <span className='text-[#D9431F]'>{coupon.discountPercentage}% OFF</span>
					</p>
				</div>
			)}
		</motion.div>
	);
};

export default GiftCouponCard;
