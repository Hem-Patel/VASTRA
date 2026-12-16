import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ShoppingBag, Zap, ShieldCheck, RefreshCw, Truck, ArrowLeft } from "lucide-react";
import axios from "../lib/axios";
import { useCartStore } from "../stores/useCartStore";
import { useUserStore } from "../stores/useUserStore";
import toast from "react-hot-toast";

const ProductDetailPage = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const [product, setProduct] = useState(null);
	const [selectedSize, setSelectedSize] = useState("M");
	const [loading, setLoading] = useState(true);

	const { addToCart } = useCartStore();
	const { user } = useUserStore();

	useEffect(() => {
		const fetchProduct = async () => {
			try {
				const res = await axios.get(`/products/${id}`);
				setProduct(res.data);
				if (res.data.category === "shoes") setSelectedSize("UK 9");
			} catch (error) {
				console.error(error);
			} finally {
				setLoading(false);
			}
		};
		fetchProduct();
	}, [id]);

	if (loading) return <div className='py-20 text-center font-mono text-xs uppercase'>Loading Spec...</div>;
	if (!product) return <div className='py-20 text-center font-mono text-xs uppercase'>Product Not Found</div>;

	const sizes =
		product.category === "shoes"
			? ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"]
			: product.category === "glasses" || product.category === "bags"
			? ["ONE SIZE"]
			: ["S", "M", "L", "XL"];

	const handleAdd = () => {
		if (!user) return toast.error("Please login to add items to your bag");
		addToCart(product);
	};

	const handleBuyNow = async () => {
		if (!user) return toast.error("Please login to continue");
		await addToCart(product);
		navigate("/cart");
	};

	return (
		<div className='space-y-6'>
			<Link
				to={`/category/${product.category}`}
				className='inline-flex items-center gap-1.5 text-xs font-mono uppercase text-[#141413]/70 hover:text-[#D9431F]'
			>
				<ArrowLeft size={14} />
				<span>Back to {product.category}</span>
			</Link>

			<div className='grid md:grid-cols-2 gap-8 bg-[#FAF9F6] border border-[#141413]/20 rounded-sm p-6 sm:p-8 shadow-sm'>
				<div className='aspect-square bg-white border border-[#141413]/15 rounded-sm overflow-hidden'>
					<img src={product.image} alt={product.name} className='w-full h-full object-cover' />
				</div>

				<div className='flex flex-col justify-between space-y-6'>
					<div className='space-y-4'>
						<div className='flex items-center justify-between text-[11px] font-mono uppercase tracking-widest'>
							<span className='text-[#D9431F] font-bold'>{product.category}</span>
							<span className='text-emerald-700 font-semibold'>● In Stock</span>
						</div>

						<h1 className='text-2xl sm:text-3xl font-serif text-[#141413]'>{product.name}</h1>
						<div className='text-2xl font-mono font-bold text-[#141413]'>
							₹{product.price.toFixed(2)}
							<span className='text-[11px] font-normal text-[#141413]/55 ml-2'>
								Inclusive of all taxes
							</span>
						</div>

						<p className='text-sm text-[#141413]/75 leading-relaxed border-t border-[#141413]/15 pt-4'>
							{product.description}
						</p>

						{/* Size Selector */}
						<div className='pt-2'>
							<span className='block text-[11px] font-mono uppercase tracking-wider text-[#141413]/70 mb-2'>
								Select Size: <strong>{selectedSize}</strong>
							</span>
							<div className='flex flex-wrap gap-2'>
								{sizes.map((size) => (
									<button
										key={size}
										type='button'
										onClick={() => setSelectedSize(size)}
										className={`px-3.5 py-1.5 text-xs font-mono border rounded-sm cursor-pointer transition-colors ${
											selectedSize === size
												? "bg-[#141413] text-[#F7F5F0] border-[#141413]"
												: "bg-[#F2EFE9] text-[#141413] border-[#141413]/20 hover:border-[#141413]"
										}`}
									>
										{size}
									</button>
								))}
							</div>
						</div>
					</div>

					{/* Amazon-Style Dual CTA (Add to Bag + Buy Now) */}
					<div className='space-y-4 pt-4 border-t border-[#141413]/15'>
						<div className='grid sm:grid-cols-2 gap-3'>
							<button
								onClick={handleAdd}
								className='flex items-center justify-center gap-2 py-3 px-4 bg-[#141413] hover:bg-[#141413]/85 text-[#F7F5F0] rounded-sm text-xs font-mono font-semibold uppercase tracking-widest cursor-pointer'
							>
								<ShoppingBag size={15} />
								<span>Add to Bag</span>
							</button>
							<button
								onClick={handleBuyNow}
								className='flex items-center justify-center gap-2 py-3 px-4 bg-[#D9431F] hover:bg-[#b83516] text-white rounded-sm text-xs font-mono font-semibold uppercase tracking-widest cursor-pointer'
							>
								<Zap size={15} />
								<span>Buy Now</span>
							</button>
						</div>

						<div className='grid grid-cols-3 gap-2 pt-2 text-[10px] font-mono text-[#141413]/70 text-center'>
							<div className='p-2 bg-[#F2EFE9] rounded-sm flex flex-col items-center gap-1'>
								<Truck size={14} className='text-[#D9431F]' />
								<span>Free Delivery</span>
							</div>
							<div className='p-2 bg-[#F2EFE9] rounded-sm flex flex-col items-center gap-1'>
								<RefreshCw size={14} className='text-[#D9431F]' />
								<span>14-Day Swap</span>
							</div>
							<div className='p-2 bg-[#F2EFE9] rounded-sm flex flex-col items-center gap-1'>
								<ShieldCheck size={14} className='text-[#D9431F]' />
								<span>100% Authentic</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProductDetailPage;
