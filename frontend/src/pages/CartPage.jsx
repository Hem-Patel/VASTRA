import { Link } from "react-router-dom";
import { useCartStore } from "../stores/useCartStore";
import { motion } from "framer-motion";
import { ShoppingBag, ArrowRight } from "lucide-react";
import CartItem from "../components/CartItem";
import PeopleAlsoBought from "../components/PeopleAlsoBought";
import OrderSummary from "../components/OrderSummary";
import GiftCouponCard from "../components/GiftCouponCard";

const CartPage = () => {
	const { cart } = useCartStore();

	return (
		<div className='min-h-[calc(100vh-12rem)]'>
			<div className='flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-[#141413]/15 mb-8'>
				<div>
					<span className='text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-[#D9431F]'>
						Checkout // Bag
					</span>
					<h1 className='mt-1 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#141413]'>
						Shopping Bag
					</h1>
				</div>
				<span className='text-xs font-mono uppercase tracking-[0.18em] text-[#141413]/60'>
					{cart.length} {cart.length === 1 ? "Item" : "Items"}
				</span>
			</div>

			<div className='lg:flex lg:items-start lg:gap-8'>
				<motion.div
					className='w-full flex-none lg:max-w-2xl xl:max-w-4xl'
					initial={{ opacity: 0, x: -16 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.4 }}
				>
					{cart.length === 0 ? (
						<EmptyCartUI />
					) : (
						<div className='space-y-4'>
							{cart.map((item) => (
								<CartItem key={item._id} item={item} />
							))}
						</div>
					)}
					{cart.length > 0 && <PeopleAlsoBought />}
				</motion.div>

				{cart.length > 0 && (
					<motion.div
						className='mt-8 lg:mt-0 flex-1 space-y-5 lg:sticky lg:top-36'
						initial={{ opacity: 0, x: 16 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.4, delay: 0.1 }}
					>
						<OrderSummary />
						<GiftCouponCard />
					</motion.div>
				)}
			</div>
		</div>
	);
};

export default CartPage;

const EmptyCartUI = () => (
	<motion.div
		className='bg-[#FAF9F6] border border-[#141413]/20 rounded-sm py-20 px-6 flex flex-col items-center justify-center text-center'
		initial={{ opacity: 0, y: 16 }}
		animate={{ opacity: 1, y: 0 }}
		transition={{ duration: 0.4 }}
	>
		<div className='w-16 h-16 rounded-sm bg-[#141413] text-[#F7F5F0] flex items-center justify-center mb-5'>
			<ShoppingBag className='h-8 w-8' strokeWidth={1.6} />
		</div>
		<h3 className='font-serif text-2xl sm:text-3xl font-bold text-[#141413]'>
			Your bag is empty
		</h3>
		<p className='mt-2 text-xs font-mono text-[#141413]/65 max-w-sm'>
			Looks like you haven&apos;t added any footwear or apparel yet. Explore the latest drops to get started.
		</p>
		<Link
			className='mt-7 inline-flex items-center gap-2 bg-[#141413] hover:bg-[#D9431F] text-[#F7F5F0] px-6 py-3 rounded-sm text-xs font-mono font-semibold uppercase tracking-[0.18em] transition-colors duration-200'
			to='/'
		>
			<span>Start Shopping</span>
			<ArrowRight size={15} />
		</Link>
	</motion.div>
);
