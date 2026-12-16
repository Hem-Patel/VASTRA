import { useEffect, useState } from "react";
import { ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useCartStore } from "../stores/useCartStore";
import { useUserStore } from "../stores/useUserStore";

const FeaturedProducts = ({ featuredProducts }) => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [itemsPerPage, setItemsPerPage] = useState(4);

	const { addToCart } = useCartStore();
	const { user } = useUserStore();

	useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth < 640) setItemsPerPage(1);
			else if (window.innerWidth < 1024) setItemsPerPage(2);
			else if (window.innerWidth < 1280) setItemsPerPage(3);
			else setItemsPerPage(4);
		};

		handleResize();
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	const nextSlide = () => {
		setCurrentIndex((prevIndex) =>
			Math.min(prevIndex + itemsPerPage, Math.max(0, featuredProducts.length - itemsPerPage))
		);
	};

	const prevSlide = () => {
		setCurrentIndex((prevIndex) => Math.max(0, prevIndex - itemsPerPage));
	};

	const isStartDisabled = currentIndex === 0;
	const isEndDisabled = currentIndex >= featuredProducts.length - itemsPerPage;

	const handleAddToCart = (product) => {
		if (!user) {
			toast.error("Please sign in to add items to your bag", { id: "login" });
			return;
		}
		addToCart(product);
	};

	return (
		<div className='relative'>
			<div className='flex justify-end gap-2 mb-5'>
				<button
					onClick={prevSlide}
					disabled={isStartDisabled}
					aria-label='Previous featured items'
					className={`w-10 h-10 rounded-sm border flex items-center justify-center transition-colors ${
						isStartDisabled
							? "border-[#141413]/15 text-[#141413]/30 cursor-not-allowed bg-[#FAF9F6]"
							: "border-[#141413]/25 bg-[#FAF9F6] text-[#141413] hover:bg-[#141413] hover:text-[#F7F5F0] cursor-pointer"
					}`}
				>
					<ChevronLeft size={18} />
				</button>
				<button
					onClick={nextSlide}
					disabled={isEndDisabled}
					aria-label='Next featured items'
					className={`w-10 h-10 rounded-sm border flex items-center justify-center transition-colors ${
						isEndDisabled
							? "border-[#141413]/15 text-[#141413]/30 cursor-not-allowed bg-[#FAF9F6]"
							: "border-[#141413]/25 bg-[#FAF9F6] text-[#141413] hover:bg-[#141413] hover:text-[#F7F5F0] cursor-pointer"
					}`}
				>
					<ChevronRight size={18} />
				</button>
			</div>

			<div className='overflow-hidden'>
				<div
					className='flex transition-transform duration-500 ease-out -mx-2.5'
					style={{ transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)` }}
				>
					{featuredProducts?.map((product) => (
						<div
							key={product._id}
							className='w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 flex-shrink-0 px-2.5'
						>
							<div className='group h-full flex flex-col bg-[#FAF9F6] border border-[#141413]/15 rounded-sm overflow-hidden hover:border-[#141413]/40 transition-all duration-300'>
								<Link
									to={`/product/${product._id}`}
									className='relative aspect-[4/5] overflow-hidden bg-[#E7E3D8] block'
								>
									<img
										src={product.image}
										alt={product.name}
										loading='lazy'
										className='w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105'
									/>
									<span className='absolute top-3 left-3 bg-[#141413] text-[#F7F5F0] text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-0.5 rounded-sm'>
										Featured
									</span>
								</Link>

								<div className='p-4 flex flex-col flex-1 justify-between gap-4'>
									<div className='flex items-start justify-between gap-2'>
										<Link to={`/product/${product._id}`}>
											<h3 className='font-serif text-lg font-bold text-[#141413] line-clamp-1 group-hover:text-[#D9431F] transition-colors'>
												{product.name}
											</h3>
										</Link>
										<span className='font-mono text-sm font-bold text-[#D9431F] shrink-0'>
											₹{Number(product.price).toFixed(2)}
										</span>
									</div>

									<button
										onClick={() => handleAddToCart(product)}
										className='w-full bg-[#141413] hover:bg-[#D9431F] text-[#F7F5F0] font-mono text-xs font-semibold uppercase tracking-[0.16em] py-2.5 px-4 rounded-sm transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer'
									>
										<ShoppingBag size={15} />
										<span>Add to Bag</span>
									</button>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default FeaturedProducts;
