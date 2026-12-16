import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Truck, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import CategoryItem from "../components/CategoryItem";
import FeaturedProducts from "../components/FeaturedProducts";
import { useProductStore } from "../stores/useProductStore";

const categories = [
	{ href: "/shoes", name: "Shoes", tag: "01 // Footwear", imageUrl: "/shoes.jpg" },
	{ href: "/jackets", name: "Jackets", tag: "02 // Outerwear", imageUrl: "/jackets.jpg" },
	{ href: "/t-shirts", name: "T-shirts", tag: "03 // Tops", imageUrl: "/tshirts.jpg" },
	{ href: "/jeans", name: "Jeans", tag: "04 // Denim", imageUrl: "/jeans.jpg" },
	{ href: "/suits", name: "Suits", tag: "05 // Tailoring", imageUrl: "/suits.jpg" },
	{ href: "/glasses", name: "Glasses", tag: "06 // Eyewear", imageUrl: "/glasses.png" },
	{ href: "/bags", name: "Bags", tag: "07 // Carry", imageUrl: "/bags.jpg" },
];

const HomePage = () => {
	const { fetchFeaturedProducts, products, isLoading } = useProductStore();

	useEffect(() => {
		fetchFeaturedProducts();
	}, [fetchFeaturedProducts]);

	return (
		<div className='space-y-16'>
			{/* Flagship Editorial Hero */}
			<motion.section
				initial={{ opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.45, ease: "easeOut" }}
				className='relative bg-[#141413] text-[#F7F5F0] border border-[#141413] rounded-sm overflow-hidden shadow-[0_24px_60px_rgba(20,20,19,0.12)]'
			>
				<div className='absolute -top-24 -right-24 w-96 h-96 bg-[#D9431F]/20 rounded-full blur-3xl pointer-events-none' />

				<div className='grid grid-cols-1 lg:grid-cols-12 items-stretch'>
					<div className='lg:col-span-8 p-7 sm:p-11 lg:p-14 flex flex-col justify-between relative z-10'>
						<div>
							<div className='inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#F7F5F0]/75 bg-[#F7F5F0]/[0.06] border border-[#F7F5F0]/15 px-3 py-1.5 rounded-sm'>
								<span className='w-1.5 h-1.5 rounded-full bg-[#D9431F]' />
								<span>Season Drop // Ready-to-Wear &amp; Footwear</span>
							</div>

							<h1 className='mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight'>
								Elevated Wardrobe Staples Built For Every Street.
							</h1>

							<p className='mt-4 max-w-xl text-sm sm:text-base text-[#F7F5F0]/70 leading-relaxed'>
								Discover limited-run sneakers, heavyweight tees, tailored layers, and everyday
								carry—curated with crisp silhouettes and sustainable materials.
							</p>
						</div>

						<div className='mt-8 flex flex-wrap items-center gap-3'>
							<a
								href='#categories'
								className='inline-flex items-center gap-2 bg-[#D9431F] hover:bg-[#F7F5F0] text-[#F7F5F0] hover:text-[#141413] px-6 py-3.5 rounded-sm text-xs font-mono font-semibold uppercase tracking-[0.18em] transition-colors duration-200'
							>
								<span>Explore Categories</span>
								<ArrowUpRight size={15} />
							</a>
							<Link
								to='/category/shoes'
								className='inline-flex items-center gap-2 border border-[#F7F5F0]/25 hover:border-[#F7F5F0] hover:bg-[#F7F5F0]/10 text-[#F7F5F0] px-6 py-3.5 rounded-sm text-xs font-mono font-semibold uppercase tracking-[0.18em] transition-colors duration-200'
							>
								<span>Shop Footwear</span>
							</Link>
						</div>
					</div>

					<div className='lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#F7F5F0]/12 bg-[#FAF9F6]/[0.03] p-7 sm:p-10 flex flex-col justify-between gap-6'>
						<div>
							<p className='text-[10px] font-mono uppercase tracking-[0.24em] text-[#D9431F] font-semibold'>
								Storefront Guarantee
							</p>
							<h2 className='mt-2 font-serif text-xl font-bold text-[#F7F5F0]'>
								Curated Quality, Zero Guesswork.
							</h2>
						</div>

						<div className='space-y-4 text-xs font-mono text-[#F7F5F0]/80'>
							<div className='flex items-start gap-3 pb-4 border-b border-[#F7F5F0]/10'>
								<Truck size={16} className='text-[#D9431F] shrink-0 mt-0.5' />
								<div>
									<p className='font-semibold uppercase tracking-wider text-[#F7F5F0]'>
										Fast Dispatch
									</p>
									<p className='text-[#F7F5F0]/60 mt-0.5'>Tracked express delivery on all orders</p>
								</div>
							</div>
							<div className='flex items-start gap-3 pb-4 border-b border-[#F7F5F0]/10'>
								<RotateCcw size={16} className='text-[#D9431F] shrink-0 mt-0.5' />
								<div>
									<p className='font-semibold uppercase tracking-wider text-[#F7F5F0]'>
										14-Day Size Swap
									</p>
									<p className='text-[#F7F5F0]/60 mt-0.5'>Free size exchanges for shoes &amp; apparel</p>
								</div>
							</div>
							<div className='flex items-start gap-3'>
								<ShieldCheck size={16} className='text-[#D9431F] shrink-0 mt-0.5' />
								<div>
									<p className='font-semibold uppercase tracking-wider text-[#F7F5F0]'>
										Verified Stock
									</p>
									<p className='text-[#F7F5F0]/60 mt-0.5'>Eco-conscious fabrics &amp; authentic pairs</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</motion.section>

			{/* Balanced 2-3-2 Editorial Category Bento Grid */}
			<section id='categories' className='scroll-mt-36'>
				<div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#141413]/15 mb-8'>
					<div>
						<span className='text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-[#D9431F]'>
							Departments // 07
						</span>
						<h2 className='mt-1 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#141413]'>
							Explore Our Categories
						</h2>
					</div>
					<p className='text-xs sm:text-sm text-[#141413]/65 max-w-md'>
						Discover the latest trends in eco-friendly fashion, footwear, and everyday essentials.
					</p>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5'>
					{categories.map((category, index) => {
						const isWide = index < 2 || index >= 5;
						return (
							<div
								key={category.name}
								className={isWide ? "lg:col-span-6" : "lg:col-span-4"}
							>
								<CategoryItem category={category} />
							</div>
						);
					})}
				</div>
			</section>

			{/* Featured Products Section */}
			{!isLoading && products.length > 0 && (
				<section className='pt-4'>
					<div className='flex items-center justify-between gap-4 pb-6 border-b border-[#141413]/15 mb-8'>
						<div>
							<span className='inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-[#D9431F]'>
								<Sparkles size={13} />
								<span>Curated Highlights</span>
							</span>
							<h2 className='mt-1 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#141413]'>
								Featured Releases
							</h2>
						</div>
					</div>
					<FeaturedProducts featuredProducts={products} />
				</section>
			)}
		</div>
	);
};

export default HomePage;
