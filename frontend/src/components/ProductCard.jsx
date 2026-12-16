import toast from "react-hot-toast";
import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";

const ProductCard = ({ product }) => {
	const { user } = useUserStore();
	const { addToCart } = useCartStore();

	const handleAddToCart = () => {
		if (!user) {
			toast.error("Please login to add products to bag", { id: "login" });
			return;
		}
		addToCart(product);
	};

	return (
		<div className='group flex flex-col bg-[#FAF9F6] border border-[#141413]/15 rounded-sm overflow-hidden hover:border-[#141413]/45 transition-colors duration-300'>
			<Link to={`/product/${product._id}`} className='relative aspect-[4/5] w-full overflow-hidden bg-[#VLE7DF] block'>
				<img
					className='object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 ease-out'
					src={product.image}
					alt={product.name}
				/>
				<span className='absolute top-3 left-3 bg-[#FAF9F6]/90 backdrop-blur-sm border border-[#141413]/15 px-2.5 py-0.5 rounded-sm text-[10px] font-mono uppercase tracking-widest text-[#141413]'>
					{product.category}
				</span>
			</Link>

			<div className='p-4 sm:p-5 flex-1 flex flex-col justify-between'>
				<div>
					<Link to={`/product/${product._id}`}>
						<h5 className='text-base font-semibold tracking-tight text-[#141413] line-clamp-1 group-hover:text-[#D9431F] transition-colors'>
							{product.name}
						</h5>
					</Link>
					{product.description && (
						<p className='mt-1 text-xs text-[#141413]/60 line-clamp-2 leading-relaxed'>
							{product.description}
						</p>
					)}
				</div>

				<div className='mt-5 pt-4 border-t border-[#141413]/10 flex items-center justify-between gap-3'>
					<div>
						<span className='block text-[9px] font-mono uppercase tracking-widest text-[#141413]/50'>
							Price
						</span>
						<span className='text-lg font-mono font-bold text-[#141413]'>
							₹{product.price.toFixed(2)}
						</span>
					</div>

					<button
						className='flex items-center gap-2 rounded-sm bg-[#141413] hover:bg-[#D9431F] px-3.5 py-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#F7F5F0] transition-colors duration-200 cursor-pointer'
						onClick={handleAddToCart}
					>
						<ShoppingBag size={14} />
						<span>Add to Bag</span>
					</button>
				</div>
			</div>
		</div>
	);
};

export default ProductCard;
