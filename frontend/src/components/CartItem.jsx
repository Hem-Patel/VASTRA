import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "../stores/useCartStore";

const CartItem = ({ item }) => {
	const { removeFromCart, updateQuantity } = useCartStore();

	return (
		<div className='bg-[#FAF9F6] border border-[#141413]/15 rounded-sm p-4 sm:p-5 transition-colors hover:border-[#141413]/30'>
			<div className='flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6'>
				<div className='shrink-0 w-full sm:w-28 h-40 sm:h-28 bg-[#E7E3D8] rounded-sm overflow-hidden border border-[#141413]/10'>
					<img
						src={item.image}
						alt={item.name}
						className='w-full h-full object-cover'
					/>
				</div>

				<div className='flex-1 min-w-0 space-y-1.5'>
					<div className='flex items-start justify-between gap-4'>
						<h3 className='font-serif text-lg font-bold text-[#141413] truncate'>
							{item.name}
						</h3>
						<p className='font-mono text-base font-bold text-[#141413] shrink-0'>
							₹{(item.price * item.quantity).toFixed(2)}
						</p>
					</div>

					<p className='text-xs text-[#141413]/60 line-clamp-2'>
						{item.description}
					</p>

					<p className='text-[11px] font-mono uppercase tracking-wider text-[#141413]/50'>
						Unit Price: ₹{Number(item.price).toFixed(2)}
					</p>

					<div className='pt-3 flex items-center justify-between gap-4'>
						<div className='inline-flex items-center border border-[#141413]/20 rounded-sm bg-white overflow-hidden'>
							<button
								onClick={() => updateQuantity(item._id, item.quantity - 1)}
								aria-label='Decrease quantity'
								className='w-8 h-8 flex items-center justify-center text-[#141413] hover:bg-[#141413] hover:text-[#F7F5F0] transition-colors cursor-pointer'
							>
								<Minus size={14} />
							</button>
							<span className='w-9 text-center font-mono text-xs font-bold text-[#141413]'>
								{item.quantity}
							</span>
							<button
								onClick={() => updateQuantity(item._id, item.quantity + 1)}
								aria-label='Increase quantity'
								className='w-8 h-8 flex items-center justify-center text-[#141413] hover:bg-[#141413] hover:text-[#F7F5F0] transition-colors cursor-pointer'
							>
								<Plus size={14} />
							</button>
						</div>

						<button
							onClick={() => removeFromCart(item._id)}
							className='inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#141413]/55 hover:text-[#D9431F] transition-colors cursor-pointer'
						>
							<Trash2 size={14} />
							<span>Remove</span>
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default CartItem;
