import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, Truck, CheckCircle2, Clock, ArrowUpRight } from "lucide-react";
import axios from "../lib/axios";

const STEPS = ["Confirmed", "Shipped", "Out for Delivery", "Delivered"];

const OrdersPage = () => {
	const [orders, setOrders] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchOrders = async () => {
			try {
				const res = await axios.get("/orders/my-orders");
				setOrders(res.data);
			} catch (error) {
				console.error("Failed to fetch orders:", error);
			} finally {
				setLoading(false);
			}
		};
		fetchOrders();
	}, []);

	if (loading) {
		return <div className='py-20 text-center font-mono text-xs uppercase'>Loading Orders...</div>;
	}

	return (
		<div className='space-y-8'>
			<div className='border-b border-[#141413]/15 pb-5 flex flex-wrap items-end justify-between gap-4'>
				<div>
					<p className='text-[11px] font-mono uppercase tracking-[0.22em] text-[#D9431F] mb-1'>
						Account // Dispatch Log
					</p>
					<h1 className='text-3xl sm:text-4xl font-serif text-[#141413]'>Your Orders</h1>
				</div>
				<span className='text-xs font-mono uppercase text-[#141413]/60'>
					{orders.length} Total {orders.length === 1 ? "Order" : "Orders"}
				</span>
			</div>

			{orders.length === 0 ? (
				<div className='bg-[#FAF9F6] border border-[#141413]/20 rounded-sm p-12 text-center space-y-4'>
					<Package className='w-10 h-10 mx-auto text-[#141413]/40' />
					<p className='font-mono text-sm uppercase text-[#141413]/70'>No orders placed yet</p>
					<Link
						to='/'
						className='inline-block bg-[#141413] hover:bg-[#D9431F] text-[#F7F5F0] px-6 py-2.5 rounded-sm text-xs font-mono uppercase tracking-widest transition-colors'
					>
						Explore Storefront
					</Link>
				</div>
			) : (
				<div className='space-y-6'>
					{orders.map((order) => {
						const currentStep = STEPS.indexOf(order.orderStatus || "Confirmed");
						return (
							<div
								key={order._id}
								className='bg-[#FAF9F6] border border-[#141413]/20 rounded-sm overflow-hidden shadow-sm'
							>
								{/* Top Order Metadata Bar */}
								<div className='bg-[#141413] text-[#F7F5F0] px-5 py-3 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-wider'>
									<div className='flex flex-wrap gap-6'>
										<div>
											<span className='text-[#F7F5F0]/55 block text-[9px]'>Order ID</span>
											<span>#VL-{order._id.slice(-6).toUpperCase()}</span>
										</div>
										<div>
											<span className='text-[#F7F5F0]/55 block text-[9px]'>Date Placed</span>
											<span>{new Date(order.createdAt).toLocaleDateString("en-IN")}</span>
										</div>
										<div>
											<span className='text-[#F7F5F0]/55 block text-[9px]'>Total Paid</span>
											<span className='text-[#D9431F] font-bold'>₹{order.totalAmount.toFixed(2)}</span>
										</div>
									</div>
									<span className='px-2.5 py-1 bg-[#D9431F] text-white rounded-sm text-[10px] font-bold'>
										{order.orderStatus || "Confirmed"}
									</span>
								</div>

								{/* Delivery Progress Bar */}
								<div className='px-6 py-4 bg-[#F2EFE9] border-b border-[#141413]/15'>
									<div className='grid grid-cols-4 gap-2 text-[10px] font-mono uppercase'>
										{STEPS.map((step, idx) => (
											<div key={step} className='space-y-1.5'>
												<div
													className={`h-1.5 rounded-full ${
														idx <= currentStep ? "bg-[#D9431F]" : "bg-[#141413]/15"
													}`}
												/>
												<div className='flex items-center gap-1 text-[#141413]/80'>
													{idx === 0 && <Clock size={11} />}
													{idx === 1 && <Package size={11} />}
													{idx === 2 && <Truck size={11} />}
													{idx === 3 && <CheckCircle2 size={11} />}
													<span className='truncate'>{step}</span>
												</div>
											</div>
										))}
									</div>
								</div>

								{/* Ordered Products */}
								<div className='p-5 divide-y divide-[#141413]/10'>
									{order.products.map((item, i) => (
										<div key={i} className='py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4'>
											<div className='flex items-center gap-4'>
												<img
													src={item.product?.image || "/shoes.jpg"}
													alt={item.product?.name || "Product"}
													className='w-16 h-16 object-cover rounded-sm border border-[#141413]/15 bg-white'
												/>
												<div>
													<Link
														to={item.product?._id ? `/product/${item.product._id}` : "/"}
														className='font-semibold text-sm text-[#141413] hover:text-[#D9431F] inline-flex items-center gap-1'
													>
														<span>{item.product?.name || "Archived Vastra Piece"}</span>
														<ArrowUpRight size={13} />
													</Link>
													<p className='text-xs font-mono text-[#141413]/60 mt-0.5'>
														Qty: {item.quantity} × ₹{item.price.toFixed(2)}
													</p>
												</div>
											</div>
											<span className='font-mono font-bold text-sm text-[#141413]'>
												₹{(item.price * item.quantity).toFixed(2)}
											</span>
										</div>
									))}
								</div>
							</div>
						);
					})}
				</div>
			)}
		</div>
	);
};

export default OrdersPage;
