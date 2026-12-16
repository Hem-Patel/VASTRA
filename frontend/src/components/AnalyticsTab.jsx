import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "../lib/axios";
import { Users, Package, ShoppingCart, IndianRupee, Loader } from "lucide-react";
import {
	LineChart,
	Line,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	Legend,
	ResponsiveContainer,
} from "recharts";

const AnalyticsTab = () => {
	const [analyticsData, setAnalyticsData] = useState({
		users: 0,
		products: 0,
		totalSales: 0,
		totalRevenue: 0,
	});
	const [isLoading, setIsLoading] = useState(true);
	const [dailySalesData, setDailySalesData] = useState([]);

	useEffect(() => {
		const fetchAnalyticsData = async () => {
			try {
				const response = await axios.get("/analytics");
				setAnalyticsData(response.data.analyticsData);

				// Normalize 'date' or 'name' so Recharts always plots the X-axis
				const formattedChartData = (response.data.dailySalesData || []).map((item) => ({
					...item,
					label: item.date || item.name || "",
				}));
				setDailySalesData(formattedChartData);
			} catch (error) {
				console.error("Error fetching analytics data:", error);
			} finally {
				setIsLoading(false);
			}
		};

		fetchAnalyticsData();
	}, []);

	if (isLoading) {
		return (
			<div className='flex items-center justify-center py-24'>
				<Loader className='h-7 w-7 text-[#D9431F] animate-spin' />
			</div>
		);
	}

	return (
		<div className='space-y-8'>
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
				<AnalyticsCard
					title='Total Users'
					value={analyticsData.users.toLocaleString()}
					icon={Users}
				/>
				<AnalyticsCard
					title='Total Products'
					value={analyticsData.products.toLocaleString()}
					icon={Package}
				/>
				<AnalyticsCard
					title='Total Sales'
					value={analyticsData.totalSales.toLocaleString()}
					icon={ShoppingCart}
				/>
				<AnalyticsCard
					title='Total Revenue'
					value={`₹${analyticsData.totalRevenue.toLocaleString()}`}
					icon={IndianRupee}
					accent
				/>
			</div>

			<motion.div
				className='bg-[#FAF9F6] border border-[#141413]/20 rounded-sm p-6 shadow-sm'
				initial={{ opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, delay: 0.1 }}
			>
				<div className='mb-6'>
					<span className='text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-[#D9431F]'>
						Performance // 7-Day Window
					</span>
					<h3 className='mt-1 font-serif text-xl font-bold text-[#141413]'>
						Sales &amp; Revenue Overview
					</h3>
				</div>

				<ResponsiveContainer width='100%' height={380}>
					<LineChart data={dailySalesData}>
						<CartesianGrid strokeDasharray='3 3' stroke='rgba(20,20,19,0.1)' />
						<XAxis dataKey='label' stroke='#141413' tick={{ fontSize: 11, fontFamily: "monospace" }} />
						<YAxis yAxisId='left' stroke='#141413' tick={{ fontSize: 11, fontFamily: "monospace" }} />
						<YAxis
							yAxisId='right'
							orientation='right'
							stroke='#D9431F'
							tick={{ fontSize: 11, fontFamily: "monospace" }}
						/>
						<Tooltip
							contentStyle={{
								backgroundColor: "#141413",
								border: "none",
								borderRadius: "4px",
								color: "#F7F5F0",
								fontSize: "12px",
								fontFamily: "monospace",
							}}
						/>
						<Legend wrapperStyle={{ fontSize: "12px", fontFamily: "monospace" }} />
						<Line
							yAxisId='left'
							type='monotone'
							dataKey='sales'
							stroke='#141413'
							strokeWidth={2.5}
							dot={{ r: 5, fill: "#141413" }}
							activeDot={{ r: 7 }}
							name='Sales'
						/>
						<Line
							yAxisId='right'
							type='monotone'
							dataKey='revenue'
							stroke='#D9431F'
							strokeWidth={2.5}
							dot={{ r: 5, fill: "#D9431F" }}
							activeDot={{ r: 7 }}
							name='Revenue (₹)'
						/>
					</LineChart>
				</ResponsiveContainer>
			</motion.div>
		</div>
	);
};

export default AnalyticsTab;

const AnalyticsCard = ({ title, value, icon: Icon, accent = false }) => (
	<motion.div
		className={`rounded-sm p-5 border shadow-sm relative overflow-hidden ${
			accent
				? "bg-[#141413] text-[#F7F5F0] border-[#141413]"
				: "bg-[#FAF9F6] text-[#141413] border-[#141413]/20"
		}`}
		initial={{ opacity: 0, y: 14 }}
		animate={{ opacity: 1, y: 0 }}
		transition={{ duration: 0.4 }}
	>
		<div className='flex items-start justify-between'>
			<div>
				<p
					className={`text-[11px] font-mono font-semibold uppercase tracking-[0.18em] ${
						accent ? "text-[#F7F5F0]/65" : "text-[#141413]/60"
					}`}
				>
					{title}
				</p>
				<h3 className='mt-2 font-serif text-3xl font-bold tracking-tight'>{value}</h3>
			</div>
			<div
				className={`w-10 h-10 rounded-sm flex items-center justify-center ${
					accent ? "bg-[#D9431F] text-[#F7F5F0]" : "bg-[#E7E3D8] text-[#141413]"
				}`}
			>
				<Icon size={18} />
			</div>
		</div>
	</motion.div>
);
