import { ShoppingBag, UserPlus, LogIn, LogOut, Lock, Package, User, Search } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";

const CATEGORIES = [
	{ name: "Shoes", slug: "shoes" },
	{ name: "T-Shirts", slug: "t-shirts" },
	{ name: "Jeans", slug: "jeans" },
	{ name: "Jackets", slug: "jackets" },
	{ name: "Suits", slug: "suits" },
	{ name: "Glasses", slug: "glasses" },
	{ name: "Bags", slug: "bags" },
];

const Navbar = () => {
	const { user, logout } = useUserStore();
	const isAdmin = user?.role === "admin";
	const { cart } = useCartStore();
	const location = useLocation();
	const navigate = useNavigate();
	const [searchQuery, setSearchQuery] = useState("");

	const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

	const handleSearch = (e) => {
		e.preventDefault();
		const q = searchQuery.trim().toLowerCase();
		if (!q) return;
		const matchedCat = CATEGORIES.find(
			(c) => c.name.toLowerCase().includes(q) || c.slug.includes(q)
		);
		if (matchedCat) {
			navigate(`/category/${matchedCat.slug}`);
		} else {
			navigate(`/category/shoes?search=${encodeURIComponent(searchQuery.trim())}`);
		}
	};

	return (
		<header className='fixed top-0 left-0 right-0 z-50 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#141413]/15'>
			{/* Tier 1: Brand, Search & Account Controls */}
			<div className='max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4'>
				{/* Brand Logo */}
				<Link to='/' className='flex items-center gap-3 group shrink-0'>
					<div className='w-8 h-8 rounded-sm bg-[#141413] text-[#F7F5F0] flex items-center justify-center group-hover:bg-[#D9431F] transition-colors'>
						<svg
							width='18'
							height='18'
							viewBox='0 0 24 24'
							fill='none'
							stroke='currentColor'
							strokeWidth='2.4'
						>
							<path d='M5 6l7 13 7-13' strokeLinecap='square' />
							<circle
								cx='12'
								cy='6'
								r='2'
								fill='#D9431F'
								stroke='none'
								className='group-hover:fill-[#F7F5F0]'
							/>
						</svg>
					</div>
					<div className='leading-none'>
						<span className='block text-lg font-extrabold tracking-[0.18em] uppercase text-[#141413]'>
							Vastra
						</span>
						<span className='hidden sm:block text-[9px] font-mono uppercase tracking-[0.24em] text-[#141413]/55 mt-0.5'>
							Apparel • Footwear • Lab
						</span>
					</div>
				</Link>

				{/* Live Search Bar */}
				<form onSubmit={handleSearch} className='hidden md:flex flex-1 max-w-md'>
					<div className='relative w-full'>
						<input
							type='text'
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							placeholder='Search sneakers, jackets, suits, bags...'
							className='w-full pl-3.5 pr-9 py-1.5 bg-[#F2EFE9] border border-[#141413]/20 rounded-sm text-xs font-mono text-[#141413] placeholder-[#141413]/45 focus:outline-none focus:border-[#141413] focus:bg-white transition-colors'
						/>
						<button
							type='submit'
							aria-label='Search'
							className='absolute inset-y-0 right-0 pr-2.5 flex items-center text-[#141413]/60 hover:text-[#D9431F] cursor-pointer'
						>
							<Search size={14} />
						</button>
					</div>
				</form>

				{/* Right Actions */}
				<div className='flex items-center gap-2 sm:gap-2.5'>
					{isAdmin && (
						<Link
							to='/secret-dashboard'
							className='flex items-center gap-1.5 bg-[#F2EFE9] hover:bg-[#141413] text-[#141413] hover:text-[#F7F5F0] border border-[#141413]/20 px-3 py-1.5 rounded-sm text-[11px] font-mono font-semibold uppercase tracking-wider transition-colors'
						>
							<Lock size={13} />
							<span className='hidden lg:inline'>Dashboard</span>
						</Link>
					)}

					{user && (
						<>
							<Link
								to='/orders'
								className='flex items-center gap-1.5 border border-[#141413]/20 hover:border-[#141413] bg-white px-3 py-1.5 rounded-sm text-[11px] font-mono font-semibold uppercase tracking-wider text-[#141413] transition-colors'
							>
								<Package size={14} />
								<span className='hidden sm:inline'>Orders</span>
							</Link>

							<Link
								to='/profile'
								className='flex items-center gap-1.5 border border-[#141413]/20 hover:border-[#141413] bg-white px-3 py-1.5 rounded-sm text-[11px] font-mono font-semibold uppercase tracking-wider text-[#141413] transition-colors'
							>
								<User size={14} />
								<span className='hidden sm:inline'>Profile</span>
							</Link>

							<Link
								to='/cart'
								className='flex items-center gap-2 border border-[#141413]/20 hover:border-[#141413] bg-white px-3 py-1.5 rounded-sm text-[11px] font-mono font-semibold uppercase tracking-wider text-[#141413] transition-colors'
							>
								<ShoppingBag size={14} />
								<span className='hidden sm:inline'>Bag</span>
								{totalItems > 0 && (
									<span className='bg-[#D9431F] text-white px-1.5 py-0.2 rounded-sm text-[10px] font-bold'>
										{totalItems}
									</span>
								)}
							</Link>
						</>
					)}

					{user ? (
						<button
							onClick={logout}
							className='flex items-center gap-1.5 border border-[#141413]/20 hover:bg-[#141413] hover:text-[#F7F5F0] px-3 py-1.5 rounded-sm text-[11px] font-mono font-semibold uppercase tracking-wider text-[#141413] transition-colors cursor-pointer'
						>
							<LogOut size={14} />
							<span className='hidden sm:inline'>Log Out</span>
						</button>
					) : (
						<>
							<Link
								to='/login'
								className='flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#141413] hover:text-[#D9431F] px-2.5 py-1.5 transition-colors'
							>
								<LogIn size={14} />
								<span>Sign In</span>
							</Link>
							<Link
								to='/signup'
								className='flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider bg-[#141413] hover:bg-[#D9431F] text-[#F7F5F0] px-3.5 py-1.5 rounded-sm transition-colors'
							>
								<UserPlus size={14} />
								<span>Join</span>
							</Link>
						</>
					)}
				</div>
			</div>

			{/* Tier 2: Category Strip */}
			<div className='border-t border-[#141413]/10 bg-[#F2EFE9]/80'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 h-10 flex items-center justify-between overflow-x-auto no-scrollbar'>
					<nav className='flex items-center gap-1 sm:gap-2'>
						<Link
							to='/'
							className={`px-2.5 py-1 rounded-sm text-[11px] font-mono uppercase tracking-wider transition-colors whitespace-nowrap ${
								location.pathname === "/"
									? "bg-[#141413] text-[#F7F5F0] font-semibold"
									: "text-[#141413]/70 hover:text-[#141413]"
							}`}
						>
							All Drops
						</Link>
						{CATEGORIES.map((cat) => {
							const active = location.pathname === `/category/${cat.slug}`;
							return (
								<Link
									key={cat.slug}
									to={`/category/${cat.slug}`}
									className={`px-2.5 py-1 rounded-sm text-[11px] font-mono uppercase tracking-wider transition-colors whitespace-nowrap ${
										active
											? "bg-[#141413] text-[#F7F5F0] font-semibold"
											: "text-[#141413]/70 hover:text-[#141413]"
									}`}
								>
									{cat.name}
								</Link>
							);
						})}
					</nav>

					<span className='hidden lg:flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#141413]/55 shrink-0'>
						<span className='w-1.5 h-1.5 rounded-full bg-[#D9431F]' />
						Free Shipping • Easy Exchanges
					</span>
				</div>
			</div>
		</header>
	);
};

export default Navbar;
