import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import axios from "../lib/axios";
import toast from "react-hot-toast";
import { Loader } from "lucide-react";

const PeopleAlsoBought = () => {
	const [recommendations, setRecommendations] = useState([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const fetchRecommendations = async () => {
			try {
				const res = await axios.get("/products/recommendations");
				setRecommendations(res.data);
			} catch (error) {
				toast.error(error.response?.data?.message || "Failed to load recommendations");
			} finally {
				setIsLoading(false);
			}
		};

		fetchRecommendations();
	}, []);

	if (isLoading) {
		return (
			<div className='mt-12 flex items-center justify-center py-10'>
				<Loader className='h-6 w-6 text-[#D9431F] animate-spin' />
			</div>
		);
	}

	if (!recommendations.length) return null;

	return (
		<section className='mt-12 pt-8 border-t border-[#141413]/15'>
			<span className='text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-[#D9431F]'>
				Complete The Look
			</span>
			<h3 className='mt-1 font-serif text-2xl font-bold text-[#141413] mb-6'>
				People Also Bought
			</h3>
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
				{recommendations.map((product) => (
					<ProductCard key={product._id} product={product} />
				))}
			</div>
		</section>
	);
};

export default PeopleAlsoBought;
