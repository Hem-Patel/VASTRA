import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, PackageOpen } from "lucide-react";
import { useProductStore } from "../stores/useProductStore";
import ProductCard from "../components/ProductCard";

const CategoryPage = () => {
	const { fetchProductsByCategory, products } = useProductStore();
	const { category } = useParams();

	useEffect(() => {
		fetchProductsByCategory(category);
	}, [fetchProductsByCategory, category]);

	const formattedCategory = category
		? category
				.split("-")
				.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
				.join(" ")
		: "Collection";

	return (
		<div className='min-h-[calc(100vh-12rem)]'>
			<motion.div
				initial={{ opacity: 0, y: -14 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4 }}
				className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#141413]/15 mb-10'
			>
				<div>
					<Link
						to='/'
						className='inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#141413]/60 hover:text-[#D9431F] transition-colors mb-3'
					>
						<ArrowLeft size={14} />
						<span>Back to Storefront</span>
					</Link>
					<h1 className='font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#141413]'>
						{formattedCategory}
					</h1>
				</div>

				<span className='text-xs font-mono uppercase tracking-[0.2em] text-[#141413]/60'>
					{products?.length || 0} {products?.length === 1 ? "Item" : "Items"} Available
				</span>
			</motion.div>

			<motion.div
				initial={{ opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.45, delay: 0.1 }}
			>
				{products?.length === 0 ? (
					<div className='bg-[#FAF9F6] border border-[#141413]/20 rounded-sm py-20 px-6 text-center max-w-xl mx-auto'>
						<PackageOpen className='h-12 w-12 text-[#141413]/35 mx-auto mb-4' strokeWidth={1.5} />
						<h2 className='font-serif text-2xl font-bold text-[#141413]'>
							No Pieces Found Yet
						</h2>
						<p className='mt-2 text-xs font-mono text-[#141413]/60'>
							We are currently restocking {formattedCategory}. Check back soon or browse other drops.
						</p>
						<Link
							to='/'
							className='mt-6 inline-flex items-center gap-2 bg-[#141413] hover:bg-[#D9431F] text-[#F7F5F0] px-5 py-2.5 rounded-sm text-xs font-mono font-semibold uppercase tracking-[0.18em] transition-colors'
						>
							Explore All Categories
						</Link>
					</div>
				) : (
					<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
						{products?.map((product) => (
							<ProductCard key={product._id} product={product} />
						))}
					</div>
				)}
			</motion.div>
		</div>
	);
};

export default CategoryPage;
