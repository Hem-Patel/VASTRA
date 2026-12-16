import { motion } from "framer-motion";
import { Trash2, Star, Plus } from "lucide-react";
import { useProductStore } from "../stores/useProductStore";
import axios from "../lib/axios";
import toast from "react-hot-toast";

const ProductsList = () => {
	const { deleteProduct, toggleFeaturedProduct, products, fetchAllProducts } = useProductStore();

	const handleRestock = async (product) => {
		try {
			await axios.put(`/products/${product._id}/stock`, { quantity: (product.quantity ?? 25) + 5 });
			toast.success(`Added +5 stock to ${product.name}`);
			fetchAllProducts();
		} catch {
			toast.error("Failed to update stock");
		}
	};

	return (
		<motion.div
			className='bg-[#FAF9F6] border border-[#141413]/20 rounded-sm overflow-hidden shadow-sm max-w-6xl mx-auto'
			initial={{ opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4 }}
		>
			<div className='overflow-x-auto'>
				<table className='min-w-full divide-y divide-[#141413]/15'>
					<thead className='bg-[#141413] text-[#F7F5F0]'>
						<tr>
							<th className='px-6 py-3.5 text-left text-[10px] font-mono font-semibold uppercase tracking-[0.2em]'>
								Product
							</th>
							<th className='px-6 py-3.5 text-left text-[10px] font-mono font-semibold uppercase tracking-[0.2em]'>
								Price
							</th>
							<th className='px-6 py-3.5 text-left text-[10px] font-mono font-semibold uppercase tracking-[0.2em]'>
								Stock Left
							</th>
							<th className='px-6 py-3.5 text-left text-[10px] font-mono font-semibold uppercase tracking-[0.2em]'>
								Category
							</th>
							<th className='px-6 py-3.5 text-left text-[10px] font-mono font-semibold uppercase tracking-[0.2em]'>
								Featured
							</th>
							<th className='px-6 py-3.5 text-left text-[10px] font-mono font-semibold uppercase tracking-[0.2em]'>
								Actions
							</th>
						</tr>
					</thead>

					<tbody className='divide-y divide-[#141413]/10'>
						{products?.map((product) => {
							const stock = product.quantity ?? 25;
							return (
								<tr key={product._id} className='hover:bg-[#F2EFE9]/70 transition-colors'>
									<td className='px-6 py-4 whitespace-nowrap'>
										<div className='flex items-center gap-3.5'>
											<img
												className='h-11 w-11 rounded-sm object-cover border border-[#141413]/15 bg-[#VLE7DF]'
												src={product.image}
												alt={product.name}
											/>
											<span className='text-sm font-semibold text-[#141413]'>{product.name}</span>
										</div>
									</td>
									<td className='px-6 py-4 whitespace-nowrap'>
										<span className='text-sm font-mono font-bold text-[#141413]'>
											₹{product.price.toFixed(2)}
										</span>
									</td>
									<td className='px-6 py-4 whitespace-nowrap'>
										<div className='flex items-center gap-2'>
											<span
												className={`px-2 py-0.5 rounded-sm text-[11px] font-mono font-bold uppercase border ${
													stock === 0
														? "bg-red-100 text-red-700 border-red-300"
														: stock <= 5
														? "bg-amber-100 text-amber-800 border-amber-300"
														: "bg-emerald-50 text-emerald-800 border-emerald-200"
												}`}
											>
												{stock === 0 ? "Out of Stock" : `${stock} Left`}
											</span>
											<button
												onClick={() => handleRestock(product)}
												title='Restock +5'
												className='p-1 border border-[#141413]/20 hover:bg-[#141413] hover:text-white rounded-sm text-[#141413] transition-colors cursor-pointer'
											>
												<Plus size={12} />
											</button>
										</div>
									</td>
									<td className='px-6 py-4 whitespace-nowrap'>
										<span className='px-2.5 py-0.5 bg-[#F2EFE9] border border-[#141413]/15 rounded-sm text-[11px] font-mono uppercase tracking-wider text-[#141413]'>
											{product.category}
										</span>
									</td>
									<td className='px-6 py-4 whitespace-nowrap'>
										<button
											onClick={() => toggleFeaturedProduct(product._id)}
											aria-label='Toggle featured'
											className={`p-1.5 rounded-sm border transition-colors duration-200 cursor-pointer ${
												product.isFeatured
													? "bg-[#D9431F] border-[#D9431F] text-white"
													: "bg-white border-[#141413]/20 text-[#141413]/45 hover:border-[#141413] hover:text-[#141413]"
											}`}
										>
											<Star className='h-4 w-4' fill={product.isFeatured ? "currentColor" : "none"} />
										</button>
									</td>
									<td className='px-6 py-4 whitespace-nowrap text-sm font-medium'>
										<button
											onClick={() => deleteProduct(product._id)}
											aria-label='Delete product'
											className='p-1.5 rounded-sm border border-transparent text-[#141413]/60 hover:text-[#D9431F] hover:border-[#D9431F]/30 hover:bg-[#D9431F]/10 transition-colors cursor-pointer'
										>
											<Trash2 className='h-4 w-4' />
										</button>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
		</motion.div>
	);
};

export default ProductsList;
