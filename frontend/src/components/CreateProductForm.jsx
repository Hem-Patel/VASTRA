import { useState } from "react";
import { motion } from "framer-motion";
import { PlusCircle, Upload, Loader, Check } from "lucide-react";
import { useProductStore } from "../stores/useProductStore";

const categories = ["jeans", "t-shirts", "shoes", "glasses", "jackets", "suits", "bags"];

const CreateProductForm = () => {
	const [newProduct, setNewProduct] = useState({
		name: "",
		description: "",
		price: "",
		category: "",
		image: "",
	});

	const { createProduct, loading } = useProductStore();

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			await createProduct(newProduct);
			setNewProduct({ name: "", description: "", price: "", category: "", image: "" });
		} catch {
			console.log("error creating a product");
		}
	};

	const handleImageChange = (e) => {
		const file = e.target.files[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setNewProduct({ ...newProduct, image: reader.result });
			};
			reader.readAsDataURL(file);
		}
	};

	return (
		<motion.div
			className='max-w-2xl mx-auto bg-[#FAF9F6] border border-[#141413]/20 rounded-sm overflow-hidden shadow-sm'
			initial={{ opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4 }}
		>
			<div className='px-6 py-3 bg-[#141413] text-[#F7F5F0] flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em]'>
				<span>Catalog Entry</span>
				<span className='text-[#D9431F]'>New Product</span>
			</div>

			<div className='p-6 sm:p-8'>
				<h2 className='font-serif text-2xl font-bold text-[#141413] mb-6'>
					Create New Product
				</h2>

				<form onSubmit={handleSubmit} className='space-y-5'>
					<div>
						<label
							htmlFor='name'
							className='block text-[11px] font-mono font-semibold uppercase tracking-widest text-[#141413]/75 mb-1.5'
						>
							Product Name
						</label>
						<input
							type='text'
							id='name'
							name='name'
							value={newProduct.name}
							onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
							className='w-full h-11 px-3.5 bg-white border border-[#141413]/20 rounded-sm text-sm text-[#141413] focus:outline-none focus:border-[#141413] focus:ring-1 focus:ring-[#141413]'
							placeholder='e.g. Heavyweight Boxy Jacket'
							required
						/>
					</div>

					<div>
						<label
							htmlFor='description'
							className='block text-[11px] font-mono font-semibold uppercase tracking-widest text-[#141413]/75 mb-1.5'
						>
							Description
						</label>
						<textarea
							id='description'
							name='description'
							value={newProduct.description}
							onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
							rows='3'
							className='w-full px-3.5 py-2.5 bg-white border border-[#141413]/20 rounded-sm text-sm text-[#141413] focus:outline-none focus:border-[#141413] focus:ring-1 focus:ring-[#141413]'
							placeholder='Material, fit details, and colorway...'
							required
						/>
					</div>

					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
						<div>
							<label
								htmlFor='price'
								className='block text-[11px] font-mono font-semibold uppercase tracking-widest text-[#141413]/75 mb-1.5'
							>
								Price ($)
							</label>
							<input
								type='number'
								id='price'
								name='price'
								value={newProduct.price}
								onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
								step='0.01'
								min='0'
								className='w-full h-11 px-3.5 bg-white border border-[#141413]/20 rounded-sm text-sm font-mono text-[#141413] focus:outline-none focus:border-[#141413] focus:ring-1 focus:ring-[#141413]'
								placeholder='0.00'
								required
							/>
						</div>

						<div>
							<label
								htmlFor='category'
								className='block text-[11px] font-mono font-semibold uppercase tracking-widest text-[#141413]/75 mb-1.5'
							>
								Category
							</label>
							<select
								id='category'
								name='category'
								value={newProduct.category}
								onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
								className='w-full h-11 px-3.5 bg-white border border-[#141413]/20 rounded-sm text-sm text-[#141413] focus:outline-none focus:border-[#141413] focus:ring-1 focus:ring-[#141413]'
								required
							>
								<option value=''>Select a category</option>
								{categories.map((category) => (
									<option key={category} value={category}>
										{category}
									</option>
								))}
							</select>
						</div>
					</div>

					<div>
						<span className='block text-[11px] font-mono font-semibold uppercase tracking-widest text-[#141413]/75 mb-1.5'>
							Product Photo
						</span>
						<div className='flex flex-wrap items-center gap-4'>
							<input
								type='file'
								id='image'
								className='sr-only'
								accept='image/*'
								onChange={handleImageChange}
							/>
							<label
								htmlFor='image'
								className='cursor-pointer inline-flex items-center gap-2 bg-white hover:bg-[#E7E3D8] py-2.5 px-4 border border-[#141413]/25 rounded-sm text-xs font-mono font-semibold uppercase tracking-wider text-[#141413] transition-colors'
							>
								<Upload className='h-4 w-4 text-[#D9431F]' />
								<span>Upload Image</span>
							</label>

							{newProduct.image && (
								<div className='flex items-center gap-2.5'>
									<img
										src={newProduct.image}
										alt='Preview'
										className='h-11 w-11 rounded-sm object-cover border border-[#141413]/20'
									/>
									<span className='inline-flex items-center gap-1 text-xs font-mono text-[#141413]/75'>
										<Check size={14} className='text-[#D9431F]' />
										Image ready
									</span>
								</div>
							)}
						</div>
					</div>

					<button
						type='submit'
						disabled={loading}
						className='w-full h-11 flex items-center justify-center gap-2 bg-[#141413] hover:bg-[#D9431F] text-[#F7F5F0] rounded-sm text-xs font-mono font-semibold uppercase tracking-[0.18em] transition-colors duration-200 disabled:opacity-50 cursor-pointer'
					>
						{loading ? (
							<>
								<Loader className='h-4 w-4 animate-spin' />
								<span>Creating Product...</span>
							</>
						) : (
							<>
								<PlusCircle className='h-4 w-4' />
								<span>Create Product</span>
							</>
						)}
					</button>
				</form>
			</div>
		</motion.div>
	);
};

export default CreateProductForm;
