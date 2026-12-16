import { BarChart, PlusCircle, ShoppingBasket, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import AnalyticsTab from "../components/AnalyticsTab";
import CreateProductForm from "../components/CreateProductForm";
import ProductsList from "../components/ProductsList";
import AdminOrdersTab from "../components/AdminOrdersTab";
import { useProductStore } from "../stores/useProductStore";

const tabs = [
	{ id: "create", label: "Create Product", icon: PlusCircle },
	{ id: "products", label: "Products", icon: ShoppingBasket },
	{ id: "orders", label: "Orders", icon: Truck },
	{ id: "analytics", label: "Analytics", icon: BarChart },
];

const AdminPage = () => {
	const [activeTab, setActiveTab] = useState("create");
	const { fetchAllProducts } = useProductStore();

	useEffect(() => {
		fetchAllProducts();
	}, [fetchAllProducts]);

	return (
		<div className='min-h-[calc(100vh-12rem)]'>
			<motion.div
				initial={{ opacity: 0, y: -14 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4 }}
				className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#141413]/15 mb-8'
			>
				<div>
					<span className='inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-[#D9431F]'>
						<span className='w-1.5 h-1.5 rounded-full bg-[#D9431F]' />
						<span>Control Console // Admin</span>
					</span>
					<h1 className='mt-1 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#141413]'>
						Admin Dashboard
					</h1>
				</div>

				<div className='inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF9F6] border border-[#141413]/20 rounded-sm'>
					{tabs.map((tab) => {
						const Icon = tab.icon;
						const isActive = activeTab === tab.id;
						return (
							<button
								key={tab.id}
								onClick={() => setActiveTab(tab.id)}
								className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-mono font-semibold uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
									isActive
										? "bg-[#141413] text-[#F7F5F0]"
										: "text-[#141413]/70 hover:text-[#141413] hover:bg-[#141413]/[0.06]"
								}`}
							>
								<Icon className='h-4 w-4' />
								<span>{tab.label}</span>
							</button>
						);
					})}
				</div>
			</motion.div>

			<div>
				{activeTab === "create" && <CreateProductForm />}
				{activeTab === "products" && <ProductsList />}
				{activeTab === "orders" && <AdminOrdersTab />}
				{activeTab === "analytics" && <AnalyticsTab />}
			</div>
		</div>
	);
};

export default AdminPage;
