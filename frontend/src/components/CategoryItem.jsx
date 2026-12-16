import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const CategoryItem = ({ category }) => {
	return (
		<Link
			to={"/category" + category.href}
			className='group relative block h-80 sm:h-96 w-full overflow-hidden rounded-sm border border-[#141413]/15 bg-[#E7E3D8]'
		>
			<img
				src={category.imageUrl}
				alt={category.name}
				loading='lazy'
				className='w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105'
			/>

			<div className='absolute inset-0 bg-gradient-to-t from-[#141413]/85 via-[#141413]/20 to-transparent transition-opacity duration-300' />

			{category.tag && (
				<span className='absolute top-4 left-4 bg-[#F7F5F0]/90 backdrop-blur-sm text-[#141413] text-[10px] font-mono font-semibold uppercase tracking-[0.18em] px-2.5 py-1 rounded-sm'>
					{category.tag}
				</span>
			)}

			<div className='absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4'>
				<div>
					<h3 className='font-serif text-2xl sm:text-3xl font-bold text-[#F7F5F0] tracking-tight'>
						{category.name}
					</h3>
					<p className='mt-1 text-xs font-mono uppercase tracking-[0.16em] text-[#F7F5F0]/75'>
						Explore {category.name}
					</p>
				</div>

				<span className='w-10 h-10 rounded-sm bg-[#F7F5F0] text-[#141413] group-hover:bg-[#D9431F] group-hover:text-[#F7F5F0] flex items-center justify-center transition-colors duration-200 shrink-0'>
					<ArrowUpRight size={18} />
				</span>
			</div>
		</Link>
	);
};

export default CategoryItem;
