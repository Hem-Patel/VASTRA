import { ArrowRight, CheckCircle2, Sparkles, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCartStore } from "../stores/useCartStore";
import { useUserStore } from "../stores/useUserStore";
import axios from "../lib/axios";
import Confetti from "react-confetti";

const PurchaseSuccessPage = () => {
	const [isProcessing, setIsProcessing] = useState(true);
	const [error, setError] = useState(null);
	const [orderId, setOrderId] = useState(null);
	const { clearCart } = useCartStore();
	const { checkingAuth } = useUserStore();

	useEffect(() => {
		if (checkingAuth) return;

		const handleCheckoutSuccess = async (sessionId, attempt = 1) => {
			try {
				const res = await axios.post("/payments/checkout-success", {
					sessionId,
				});
				setOrderId(res.data?.orderId || null);
				clearCart();
				setError(null);
				setIsProcessing(false);
			} catch (err) {
				if (attempt < 3) {
					setTimeout(() => handleCheckoutSuccess(sessionId, attempt + 1), 1000);
				} else {
					console.error(err);
					setError(err.response?.data?.message || "Failed to confirm payment.");
					setIsProcessing(false);
				}
			}
		};

		const sessionId = new URLSearchParams(window.location.search).get("session_id");
		if (sessionId) {
			handleCheckoutSuccess(sessionId);
		} else {
			setIsProcessing(false);
			setError("No session ID found in the URL");
		}
	}, [clearCart, checkingAuth]);

	if (isProcessing) {
		return (
			<div className='min-h-[calc(100vh-11rem)] flex items-center justify-center px-4'>
				<div className='bg-[#FAF9F6] border border-[#141413]/20 rounded-sm px-8 py-6 text-center shadow-sm'>
					<div className='w-8 h-8 border-2 border-[#141413] border-t-transparent rounded-full animate-spin mx-auto mb-3' />
					<p className='text-xs font-mono uppercase tracking-[0.2em] text-[#141413]'>
						Confirming Order...
					</p>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className='min-h-[calc(100vh-11rem)] flex items-center justify-center px-4'>
				<div className='max-w-md w-full bg-[#FAF9F6] border border-[#D9431F]/40 rounded-sm p-8 text-center shadow-sm'>
					<AlertCircle className='w-10 h-10 text-[#D9431F] mx-auto mb-3' />
					<h1 className='text-xl font-serif text-[#141413] mb-2'>Verification Error</h1>
					<p className='text-xs font-mono text-[#141413]/70 mb-6'>{error}</p>
					<Link
						to='/'
						className='inline-flex items-center justify-center w-full bg-[#141413] hover:bg-[#D9431F] text-[#F7F5F0] py-3 px-5 rounded-sm text-xs font-mono font-semibold uppercase tracking-[0.18em] transition-colors'
					>
						Return to Store
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className='min-h-[calc(100vh-11rem)] flex items-center justify-center px-4'>
			<Confetti
				width={window.innerWidth}
				height={window.innerHeight}
				gravity={0.12}
				style={{ zIndex: 99 }}
				numberOfPieces={500}
				recycle={false}
			/>

			<div className='max-w-md w-full bg-[#FAF9F6] border border-[#141413]/20 rounded-sm overflow-hidden shadow-sm relative z-10'>
				<div className='px-5 py-3 bg-[#141413] text-[#F7F5F0] flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em]'>
					<span>Order Confirmed</span>
					<span className='text-[#D9431F]'>Vastra // Paid</span>
				</div>

				<div className='p-6 sm:p-8 text-center'>
					<div className='w-12 h-12 rounded-sm bg-[#141413] text-[#D9431F] flex items-center justify-center mx-auto mb-5'>
						<CheckCircle2 className='w-6 h-6' />
					</div>

					<h1 className='text-2xl sm:text-3xl font-serif text-[#141413] mb-2'>
						Purchase Successful
					</h1>
					<p className='text-xs font-mono text-[#141413]/70 mb-1.5'>
						Thank you for your order. We&apos;re preparing your pieces for dispatch.
					</p>
					<p className='text-[11px] font-mono text-[#D9431F] mb-6'>
						Check your email for receipt &amp; tracking updates.
					</p>

					<div className='bg-[#F2EFE9] border border-[#141413]/15 rounded-sm p-4 mb-6 text-xs font-mono space-y-2.5'>
						<div className='flex items-center justify-between'>
							<span className='text-[#141413]/60 uppercase'>Order Number</span>
							<span className='font-bold text-[#141413]'>
								{orderId ? `#VL-${orderId.slice(-6).toUpperCase()}` : "#VL-12345"}
							</span>
						</div>
						<div className='flex items-center justify-between'>
							<span className='text-[#141413]/60 uppercase'>Estimated Delivery</span>
							<span className='font-bold text-[#141413]'>3–5 Business Days</span>
						</div>
					</div>

					<div className='space-y-2.5'>
						<div className='w-full bg-[#F2EFE9] border border-[#141413]/15 text-[#141413] py-2.5 px-4 rounded-sm text-[11px] font-mono font-semibold uppercase tracking-widest flex items-center justify-center gap-2'>
							<Sparkles size={14} className='text-[#D9431F]' />
							<span>Thanks for trusting Vastra</span>
						</div>

						<Link
							to='/'
							className='w-full bg-[#141413] hover:bg-[#D9431F] text-[#F7F5F0] py-3 px-5 rounded-sm text-xs font-mono font-semibold uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2'
						>
							<span>Continue Shopping</span>
							<ArrowRight size={14} />
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};

export default PurchaseSuccessPage;
