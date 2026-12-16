import { Navigate, Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";

import HomePage from "./pages/HomePage.jsx";
import SignUpPage from "./pages/SignUpPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import CategoryPage from "./pages/CategoryPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import PurchaseSuccessPage from "./pages/PurchaseSuccessPage.jsx";
import PurchaseCancelPage from "./pages/PurchaseCancelPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";

import Navbar from "./components/Navbar.jsx";
import LoadingSpinner from "./components/LoadingSpinner.jsx";
import { useUserStore } from "./stores/useUserStore";
import { useCartStore } from "./stores/useCartStore";

function App() {
	const { user, checkAuth, checkingAuth } = useUserStore();
	const { getCartItems } = useCartStore();

	useEffect(() => {
		checkAuth();
	}, [checkAuth]);

	useEffect(() => {
		if (!user) return;
		getCartItems();
	}, [getCartItems, user]);

	if (checkingAuth) return <LoadingSpinner />;

	return (
		<div className='min-h-screen bg-[#F7F5F0] text-[#141413] relative overflow-x-hidden selection:bg-[#D9431F] selection:text-[#F7F5F0]'>
			{/* Subtle Architectural Gallery Backdrop */}
			<div className='fixed inset-0 pointer-events-none overflow-hidden'>
				<div className='absolute -top-32 left-1/2 -translate-x-1/2 w-[960px] h-[420px] bg-[#E8E2D5]/70 rounded-full blur-3xl' />
				<div className='max-w-7xl mx-auto h-full border-x border-[#141413]/[0.05] grid grid-cols-4'>
					<div className='border-r border-[#141413]/[0.035]' />
					<div className='border-r border-[#141413]/[0.035]' />
					<div className='border-r border-[#141413]/[0.035]' />
				</div>
			</div>

			<Navbar />

			<main className='relative z-10 pt-32 pb-16 max-w-7xl mx-auto px-4 sm:px-6'>
				<Routes>
					<Route path='/' element={<HomePage />} />
					<Route path='/signup' element={!user ? <SignUpPage /> : <Navigate to='/' />} />
					<Route path='/login' element={!user ? <LoginPage /> : <Navigate to='/' />} />
					<Route
						path='/secret-dashboard'
						element={user?.role === "admin" ? <AdminPage /> : <Navigate to='/login' />}
					/>
					<Route path='/category/:category' element={<CategoryPage />} />
					<Route path='/product/:id' element={<ProductDetailPage />} />
					<Route path='/cart' element={user ? <CartPage /> : <Navigate to='/login' />} />
					<Route path='/orders' element={user ? <OrdersPage /> : <Navigate to='/login' />} />
					<Route path='/profile' element={user ? <ProfilePage /> : <Navigate to='/login' />} />
					<Route
						path='/purchase-success'
						element={user ? <PurchaseSuccessPage /> : <Navigate to='/login' />}
					/>
					<Route
						path='/purchase-cancel'
						element={user ? <PurchaseCancelPage /> : <Navigate to='/login' />}
					/>
				</Routes>
			</main>

			<Toaster
				toastOptions={{
					style: {
						background: "#141413",
						color: "#F7F5F0",
						border: "1px solid rgba(247, 245, 240, 0.14)",
						borderRadius: "4px",
						fontSize: "13px",
					},
				}}
			/>
		</div>
	);
}

export default App;
