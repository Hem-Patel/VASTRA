import { XCircle, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const PurchaseCancelPage = () => {
	return (
		<div className='min-h-[calc(100vh-14rem)] flex items-center justify-center py-6'>
			<motion.div
				initial={{ opacity: 0, y: 18 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: "easeOut" }}
				className='max-w-md w-full bg-[#FAF9F6] border border-[#141413]/20 rounded-sm shadow-[0_20px_50px_rgba(20,20,19,0.08)] overflow-hidden'
			>
				<div className='flex items-center justify-between px-6 py-3 bg-[#141413] text-[#F7F5F0] text-[10px] font-mono uppercase tracking-[0.22em]'>
					<span>Checkout Status</span>
					<span className='text-[#D9431F]'>Cancelled</span>
				</div>

				<div className='p-6 sm:p-8'>
					<div className='flex justify-center mb-4'>
						<div className='w-14 h-14 rounded-sm bg-[#D9431F]/10 border border-[#D9431F]/30 flex items-center justify-center'>
							<XCircle className='text-[#D9431F] w-8 h-8' />
						</div>
					</div>

					<h1 className='font-serif text-2xl sm:text-3xl font-bold text-center text-[#141413] mb-2'>
						Purchase Cancelled
					</h1>
					<p className='text-sm text-[#141413]/70 text-center mb-6'>
						Your order has been cancelled. No charges have been made to your account.
					</p>

					<div className='bg-white border border-[#141413]/15 rounded-sm p-4 mb-6'>
						<p className='text-xs font-mono text-[#141413]/65 text-center leading-relaxed'>
							If you encountered any issues during checkout, your items are still waiting in your bag.
						</p>
					</div>

					<div className='space-y-2.5'>
						<Link
							to='/cart'
							className='w-full bg-[#141413] hover:bg-[#D9431F] text-[#F7F5F0] font-mono text-xs font-semibold uppercase tracking-[0.18em] py-3 px-4 rounded-sm transition-colors duration-200 flex items-center justify-center gap-2'
						>
							<ArrowLeft size={16} />
							<span>Return to Bag</span>
						</Link>
						<Link
							to='/'
							className='w-full border border-[#141413]/25 hover:border-[#141413] text-[#141413] font-mono text-xs font-semibold uppercase tracking-[0.18em] py-3 px-4 rounded-sm transition-colors duration-200 flex items-center justify-center'
						>
							<span>Back to Storefront</span>
						</Link>
					</div>
				</div>
			</motion.div>
		</div>
	);
};

export default PurchaseCancelPage;
