import { useState } from "react";
import { Link } from "react-router-dom";
import {
	UserPlus,
	Mail,
	Lock,
	User,
	ArrowRight,
	Loader,
	Eye,
	EyeOff,
	Truck,
	RotateCcw,
	ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { useUserStore } from "../stores/useUserStore";

const SignUpPage = () => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		password: "",
		confirmPassword: "",
	});
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	const { signup, loading } = useUserStore();

	const passwordsMismatch =
		formData.confirmPassword.length > 0 && formData.password !== formData.confirmPassword;

	const handleSubmit = (e) => {
		e.preventDefault();
		signup(formData);
	};

	return (
		<div className='min-h-[calc(100vh-12rem)] flex items-center justify-center py-4'>
			<motion.div
				initial={{ opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: "easeOut" }}
				className='w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 bg-white border border-[#141413]/20 rounded-sm shadow-[0_20px_50px_rgba(20,20,19,0.07)] overflow-hidden'
			>
				{/* Brand Perks Column: Left on Desktop, Beneath Form on Mobile */}
				<div className='order-2 md:order-1 md:col-span-5 bg-[#141413] text-[#F7F5F0] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden'>
					<div className='absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#D9431F]/15 blur-2xl pointer-events-none' />

					<div>
						<div className='flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-[#F7F5F0]/55 pb-4 border-b border-[#F7F5F0]/10'>
							<span>Member Access</span>
							<span className='text-[#D9431F]'>SS26 // 02</span>
						</div>

						<h3 className='mt-6 font-serif text-2xl sm:text-3xl font-bold leading-tight tracking-tight'>
							Curated Apparel &amp; Footwear, Built To Move.
						</h3>
						<p className='mt-3 text-xs text-[#F7F5F0]/70 leading-relaxed'>
							Register for seasonal drops, order tracking, and faster checkout.
						</p>
					</div>

					<div className='mt-8 space-y-3.5 pt-6 border-t border-[#F7F5F0]/10 text-xs'>
						<div className='flex items-center gap-3 text-[#F7F5F0]/90'>
							<Truck size={16} className='text-[#D9431F] shrink-0' />
							<span>Express dispatch on every footwear &amp; apparel order</span>
						</div>
						<div className='flex items-center gap-3 text-[#F7F5F0]/90'>
							<RotateCcw size={16} className='text-[#D9431F] shrink-0' />
							<span>14-day hassle-free size exchanges</span>
						</div>
						<div className='flex items-center gap-3 text-[#F7F5F0]/90'>
							<ShieldCheck size={16} className='text-[#D9431F] shrink-0' />
							<span>Encrypted checkout &amp; live order tracking</span>
						</div>
					</div>
				</div>

				{/* Form Column: First on Mobile */}
				<div className='order-1 md:order-2 md:col-span-7 p-6 sm:p-9 bg-[#FAF9F6]'>
					<div className='mb-6'>
						<span className='text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-[#D9431F]'>
							Create Account
						</span>
						<h2 className='mt-1 text-2xl font-extrabold tracking-tight text-[#141413]'>
							Join Vastra
						</h2>
					</div>

					<form onSubmit={handleSubmit} className='space-y-4'>
						<div>
							<label
								htmlFor='name'
								className='block text-[11px] font-mono font-semibold uppercase tracking-widest text-[#141413]/75 mb-1.5'
							>
								Full Name
							</label>
							<div className='relative'>
								<User className='h-4 w-4 text-[#141413]/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none' />
								<input
									id='name'
									type='text'
									required
									autoComplete='name'
									value={formData.name}
									onChange={(e) => setFormData({ ...formData, name: e.target.value })}
									className='w-full h-11 pl-10 pr-3.5 bg-white border border-[#141413]/20 rounded-sm text-sm text-[#141413] placeholder-[#141413]/35 focus:outline-none focus:border-[#141413] focus:ring-1 focus:ring-[#141413] transition-colors'
									placeholder='John Doe'
								/>
							</div>
						</div>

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
									value={formData.email}
									onChange={(e) => setFormData({ ...formData, email: e.target.value })}
									className='w-full h-11 pl-10 pr-3.5 bg-white border border-[#141413]/20 rounded-sm text-sm text-[#141413] placeholder-[#141413]/35 focus:outline-none focus:border-[#141413] focus:ring-1 focus:ring-[#141413] transition-colors'
									placeholder='you@example.com'
								/>
							</div>
						</div>

						<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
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
										autoComplete='new-password'
										value={formData.password}
										onChange={(e) => setFormData({ ...formData, password: e.target.value })}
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

							<div>
								<label
									htmlFor='confirmPassword'
									className='block text-[11px] font-mono font-semibold uppercase tracking-widest text-[#141413]/75 mb-1.5'
								>
									Confirm Password
								</label>
								<div className='relative'>
									<Lock className='h-4 w-4 text-[#141413]/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none' />
									<input
										id='confirmPassword'
										type={showConfirmPassword ? "text" : "password"}
										required
										autoComplete='new-password'
										value={formData.confirmPassword}
										onChange={(e) =>
											setFormData({ ...formData, confirmPassword: e.target.value })
										}
										className={`w-full h-11 pl-10 pr-10 bg-white border rounded-sm text-sm text-[#141413] placeholder-[#141413]/35 focus:outline-none focus:ring-1 transition-colors ${
											passwordsMismatch
												? "border-[#D9431F] focus:border-[#D9431F] focus:ring-[#D9431F]"
												: "border-[#141413]/20 focus:border-[#141413] focus:ring-[#141413]"
										}`}
										placeholder='••••••••'
									/>
									<button
										type='button'
										onClick={() => setShowConfirmPassword((prev) => !prev)}
										aria-label={
											showConfirmPassword ? "Hide confirm password" : "Show confirm password"
										}
										className='absolute right-3 top-1/2 -translate-y-1/2 text-[#141413]/45 hover:text-[#141413] cursor-pointer'
									>
										{showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
									</button>
								</div>
							</div>
						</div>

						{passwordsMismatch && (
							<p className='text-[11px] font-mono text-[#D9431F]'>Passwords do not match.</p>
						)}

						<button
							type='submit'
							disabled={loading}
							className='w-full h-11 mt-1 flex items-center justify-center gap-2 bg-[#141413] hover:bg-[#D9431F] text-[#F7F5F0] text-xs font-mono font-semibold uppercase tracking-[0.18em] rounded-sm transition-colors duration-200 disabled:opacity-50 cursor-pointer'
						>
							{loading ? (
								<>
									<Loader className='h-4 w-4 animate-spin' />
									<span>Creating Account...</span>
								</>
							) : (
								<>
									<UserPlus className='h-4 w-4' />
									<span>Create Account</span>
								</>
							)}
						</button>
					</form>

					<div className='mt-6 pt-5 border-t border-[#141413]/10 flex items-center justify-between text-xs font-mono'>
						<span className='text-[#141413]/60'>Already a member?</span>
						<Link
							to='/login'
							className='inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[#141413] hover:text-[#D9431F] transition-colors'
						>
							<span>Sign In</span>
							<ArrowRight size={14} />
						</Link>
					</div>
				</div>
			</motion.div>
		</div>
	);
};

export default SignUpPage;
