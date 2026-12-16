import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { LogIn, Mail, Lock, ArrowRight, Loader, Eye, EyeOff, Sparkles } from "lucide-react";
import { useUserStore } from "../stores/useUserStore";

const LoginPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);

	const { login, loading } = useUserStore();

	const handleSubmit = (e) => {
		e.preventDefault();
		login(email, password);
	};

	return (
		<div className='min-h-[calc(100vh-12rem)] flex items-center justify-center py-4'>
			<motion.div
				initial={{ opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: "easeOut" }}
				className='w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 bg-white border border-[#141413]/20 rounded-sm shadow-[0_20px_50px_rgba(20,20,19,0.07)] overflow-hidden'
			>
				{/* Brand Column: Left on Desktop, Beneath Form on Mobile */}
				<div className='order-2 md:order-1 md:col-span-5 bg-[#141413] text-[#F7F5F0] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden'>
					<div className='absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-[#D9431F]/15 blur-2xl pointer-events-none' />

					<div>
						<div className='flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-[#F7F5F0]/55 pb-4 border-b border-[#F7F5F0]/10'>
							<span>Member Access</span>
							<span className='text-[#D9431F]'>SS26 // 01</span>
						</div>

						<h3 className='mt-6 font-serif text-2xl sm:text-3xl font-bold leading-tight tracking-tight'>
							Welcome Back To The Archive.
						</h3>
						<p className='mt-3 text-xs text-[#F7F5F0]/70 leading-relaxed'>
							Sign in to access your synced bag, saved fits, and live order tracking.
						</p>
					</div>

					<div className='mt-8 pt-5 border-t border-[#F7F5F0]/10 flex items-center gap-2.5 text-xs text-[#F7F5F0]/85'>
						<Sparkles size={16} className='text-[#D9431F] shrink-0' />
						<span>New footwear &amp; outerwear arrivals drop weekly.</span>
					</div>
				</div>

				{/* Form Column: First on Mobile */}
				<div className='order-1 md:order-2 md:col-span-7 p-6 sm:p-9 bg-[#FAF9F6]'>
					<div className='mb-6'>
						<span className='text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-[#D9431F]'>
							Sign In
						</span>
						<h2 className='mt-1 text-2xl font-extrabold tracking-tight text-[#141413]'>
							Access Your Account
						</h2>
					</div>

					<form onSubmit={handleSubmit} className='space-y-4'>
						<div>
							<label
								htmlFor='email'
								className='block text-[11px] font-mono font-semibold uppercase tracking-widest text-[#141413]/75 mb-1.5'
							>
								Email Address
							</label>
							<div className='relative'>
								<Mail className='h-4 w-4 text-[#141413]/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none' />
								<input
									id='email'
									type='email'
									required
									autoComplete='email'
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									className='w-full h-11 pl-10 pr-3.5 bg-white border border-[#141413]/20 rounded-sm text-sm text-[#141413] placeholder-[#141413]/35 focus:outline-none focus:border-[#141413] focus:ring-1 focus:ring-[#141413] transition-colors'
									placeholder='you@example.com'
								/>
							</div>
						</div>

						<div>
							<label
								htmlFor='password'
								className='block text-[11px] font-mono font-semibold uppercase tracking-widest text-[#141413]/75 mb-1.5'
							>
								Password
							</label>
							<div className='relative'>
								<Lock className='h-4 w-4 text-[#141413]/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none' />
								<input
									id='password'
									type={showPassword ? "text" : "password"}
									required
									autoComplete='current-password'
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									className='w-full h-11 pl-10 pr-10 bg-white border border-[#141413]/20 rounded-sm text-sm text-[#141413] placeholder-[#141413]/35 focus:outline-none focus:border-[#141413] focus:ring-1 focus:ring-[#141413] transition-colors'
									placeholder='••••••••'
								/>
								<button
									type='button'
									onClick={() => setShowPassword((prev) => !prev)}
									aria-label={showPassword ? "Hide password" : "Show password"}
									className='absolute right-3 top-1/2 -translate-y-1/2 text-[#141413]/45 hover:text-[#141413] cursor-pointer'
								>
									{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
								</button>
							</div>
						</div>

						<button
							type='submit'
							disabled={loading}
							className='w-full h-11 mt-2 flex items-center justify-center gap-2 bg-[#141413] hover:bg-[#D9431F] text-[#F7F5F0] text-xs font-mono font-semibold uppercase tracking-[0.18em] rounded-sm transition-colors duration-200 disabled:opacity-50 cursor-pointer'
						>
							{loading ? (
								<>
									<Loader className='h-4 w-4 animate-spin' />
									<span>Authenticating...</span>
								</>
							) : (
								<>
									<LogIn className='h-4 w-4' />
									<span>Sign In</span>
								</>
							)}
						</button>
					</form>

					<div className='mt-6 pt-5 border-t border-[#141413]/10 flex items-center justify-between text-xs font-mono'>
						<span className='text-[#141413]/60'>New to Vastra?</span>
						<Link
							to='/signup'
							className='inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[#141413] hover:text-[#D9431F] transition-colors'
						>
							<span>Create Account</span>
							<ArrowRight size={14} />
						</Link>
					</div>
				</div>
			</motion.div>
		</div>
	);
};

export default LoginPage;
