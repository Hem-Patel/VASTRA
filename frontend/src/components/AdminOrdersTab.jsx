import { useEffect, useState } from "react";
import axios from "../lib/axios";
import toast from "react-hot-toast";

const STATUSES = ["Confirmed", "Shipped", "Out for Delivery", "Delivered"];

const AdminOrdersTab = () => {
	const [orders, setOrders] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchOrders = async () => {
			try {
				const res = await axios.get("/orders");
				setOrders(res.data);
			} catch {
				toast.error("Failed to load customer orders");
			} finally {
				setLoading(false);
			}
		};
		fetchOrders();
	}, []);

	const handleStatusChange = async (orderId, newStatus) => {
		try {
			await axios.patch(`/orders/${orderId}/status`, { status: newStatus });
			setOrders((prev) =>
				prev.map((o) => (o._id === orderId ? { ...o, orderStatus: newStatus } : o))
			);
			toast.success(`Order updated to ${newStatus}`);
		} catch {
			toast.error("Failed to update order status");
		}
	};

	if (loading) {
		return <div className='py-16 text-center font-mono text-xs uppercase'>Loading Orders...</div>;
	}

	return (
		<div className='bg-[#FAF9F6] border border-[#141413]/20 rounded-sm overflow-hidden shadow-sm max-w-6xl mx-auto'>
			<div className='overflow-x-auto'>
				<table className='min-w-full divide-y divide-[#141413]/15'>
					<thead className='bg-[#141413] text-[#F7F5F0]'>
						<tr>
							<th className='px-5 py-3.5 text-left text-[10px] font-mono uppercase tracking-widest'>
								Order ID
							</th>
							<th className='px-5 py-3.5 text-left text-[10px] font-mono uppercase tracking-widest'>
								Customer &amp; Address
							</th>
							<th className='px-5 py-3.5 text-left text-[10px] font-mono uppercase tracking-widest'>
								Items Ordered
							</th>
							<th className='px-5 py-3.5 text-left text-[10px] font-mono uppercase tracking-widest'>
								Total
							</th>
							<th className='px-5 py-3.5 text-left text-[10px] font-mono uppercase tracking-widest'>
								Date
							</th>
							<th className='px-5 py-3.5 text-left text-[10px] font-mono uppercase tracking-widest'>
								Delivery Status
							</th>
						</tr>
					</thead>
					<tbody className='divide-y divide-[#141413]/10 text-xs font-mono'>
						{orders.map((order) => (
							<tr key={order._id} className='hover:bg-[#F2EFE9]/70 align-top'>
								<td className='px-5 py-4 font-bold whitespace-nowrap'>
									#VL-{order._id.slice(-6).toUpperCase()}
								</td>
								<td className='px-5 py-4'>
									<div className='font-semibold text-[#141413]'>{order.user?.name || "Customer"}</div>
									<div className='text-[11px] text-[#141413]/60'>{order.user?.email}</div>
									{order.shippingAddress?.street && (
										<div className='text-[10px] text-[#141413]/75 mt-1 max-w-[200px] whitespace-normal leading-snug'>
											📍 {order.shippingAddress.street}, {order.shippingAddress.city} (
											{order.shippingAddress.pincode})
											{order.shippingAddress.phone && ` • ${order.shippingAddress.phone}`}
										</div>
									)}
									<span className='inline-block mt-1.5 px-1.5 py-0.5 bg-[#E7E3D8] text-[#141413] rounded-sm text-[9px] font-bold uppercase'>
										{order.paymentMethod || "Card / Online"}
									</span>
								</td>
								<td className='px-5 py-4'>
									<div className='space-y-2 min-w-[220px]'>
										{order.products?.map((item, idx) => (
											<div key={idx} className='flex items-center gap-2.5'>
												<img
													src={item.product?.image || "/shoes.jpg"}
													alt={item.product?.name || "Product"}
													className='w-8 h-8 rounded-sm object-cover border border-[#141413]/15 bg-white shrink-0'
												/>
												<div className='leading-tight'>
													<span className='font-semibold text-[#141413] block'>
														{item.product?.name || "Archived Item"}
													</span>
													<span className='text-[10px] text-[#141413]/60'>
														Qty: {item.quantity} × ₹{item.price.toFixed(2)}
													</span>
												</div>
											</div>
										))}
									</div>
								</td>
								<td className='px-5 py-4 font-bold text-[#D9431F] whitespace-nowrap'>
									₹{order.totalAmount.toFixed(2)}
								</td>
								<td className='px-5 py-4 whitespace-nowrap'>
									{new Date(order.createdAt).toLocaleDateString("en-IN")}
								</td>
								<td className='px-5 py-4 whitespace-nowrap'>
									<select
										value={order.orderStatus || "Confirmed"}
										onChange={(e) => handleStatusChange(order._id, e.target.value)}
										className='bg-white border border-[#141413]/25 rounded-sm px-2.5 py-1.5 text-xs font-mono uppercase cursor-pointer focus:border-[#D9431F] focus:outline-none'
									>
										{STATUSES.map((s) => (
											<option key={s} value={s}>
												{s}
											</option>
										))}
									</select>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
};

export default AdminOrdersTab;
