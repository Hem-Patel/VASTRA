import { useState } from "react";
import { User, MapPin, Phone, Mail, Save, Package } from "lucide-react";
import { Link } from "react-router-dom";
import { useUserStore } from "../stores/useUserStore";
import axios from "../lib/axios";
import toast from "react-hot-toast";

const ProfilePage = () => {
	const { user } = useUserStore();
	const [name, setName] = useState(user?.name || "");
	const [phone, setPhone] = useState(user?.phone || "");
	const [address, setAddress] = useState({
		street: user?.address?.street || "",
		city: user?.address?.city || "",
		state: user?.address?.state || "",
		pincode: user?.address?.pincode || "",
	});
	const [saving, setSaving] = useState(false);

	const handleSave = async (e) => {
		e.preventDefault();
		setSaving(true);
		try {
			await axios.put("/auth/profile", { name, phone, address });
			toast.success("Profile & delivery address saved");
		} catch (error) {
			toast.error(error.response?.data?.message || "Failed to update profile");
		} finally {
			setSaving(false);
		}
	};

	return (
		<div className='max-w-3xl mx-auto space-y-6'>
			<div className='flex flex-wrap items-center justify-between gap-4 border-b border-[#141413]/15 pb-4'>
				<div>
					<p className='text-[11px] font-mono uppercase tracking-[0.22em] text-[#D9431F]'>
						Member Identity // Settings
					</p>
					<h1 className='text-3xl font-serif text-[#141413]'>Account &amp; Address</h1>
				</div>
				<Link
					to='/orders'
					className='inline-flex items-center gap-2 bg-[#141413] hover:bg-[#D9431F] text-[#F7F5F0] px-4 py-2 rounded-sm text-xs font-mono uppercase tracking-wider transition-colors'
				>
					<Package size={14} />
					<span>View My Orders</span>
				</Link>
			</div>

			<form
				onSubmit={handleSave}
				className='bg-[#FAF9F6] border border-[#141413]/20 rounded-sm p-6 sm:p-8 space-y-5 shadow-sm'
			>
				<div className='grid sm:grid-cols-2 gap-4'>
					<div>
						<label className='block text-[11px] font-mono uppercase tracking-wider text-[#141413]/75 mb-1.5'>
							Full Name
						</label>
						<div className='relative'>
							<User className='w-4 h-4 absolute left-3 top-3 text-[#141413]/45' />
							<input
								type='text'
								value={name}
								onChange={(e) => setName(e.target.value)}
								className='w-full pl-9 pr-3 py-2 bg-[#F2EFE9] border border-[#141413]/20 rounded-sm text-sm'
							/>
						</div>
					</div>

					<div>
						<label className='block text-[11px] font-mono uppercase tracking-wider text-[#141413]/75 mb-1.5'>
							Email Address (Read Only)
						</label>
						<div className='relative'>
							<Mail className='w-4 h-4 absolute left-3 top-3 text-[#141413]/45' />
							<input
								type='email'
								value={user?.email || ""}
								disabled
								className='w-full pl-9 pr-3 py-2 bg-[#141413]/5 border border-[#141413]/15 rounded-sm text-sm text-[#141413]/60'
							/>
						</div>
					</div>
				</div>

				<div>
					<label className='block text-[11px] font-mono uppercase tracking-wider text-[#141413]/75 mb-1.5'>
						Mobile Number
					</label>
					<div className='relative'>
						<Phone className='w-4 h-4 absolute left-3 top-3 text-[#141413]/45' />
						<input
							type='tel'
							placeholder='+91 98765 43210'
							value={phone}
							onChange={(e) => setPhone(e.target.value)}
							className='w-full pl-9 pr-3 py-2 bg-[#F2EFE9] border border-[#141413]/20 rounded-sm text-sm'
						/>
					</div>
				</div>

				<div className='pt-2 border-t border-[#141413]/15 space-y-4'>
					<div className='flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#141413]'>
						<MapPin size={14} className='text-[#D9431F]' />
						<span>Default Delivery Address</span>
					</div>

					<input
						type='text'
						placeholder='House / Flat No., Building, Street Area'
						value={address.street}
						onChange={(e) => setAddress({ ...address, street: e.target.value })}
						className='w-full px-3 py-2 bg-[#F2EFE9] border border-[#141413]/20 rounded-sm text-sm'
					/>

					<div className='grid sm:grid-cols-3 gap-4'>
						<input
							type='text'
							placeholder='City (e.g., Mumbai)'
							value={address.city}
							onChange={(e) => setAddress({ ...address, city: e.target.value })}
							className='w-full px-3 py-2 bg-[#F2EFE9] border border-[#141413]/20 rounded-sm text-sm'
						/>
						<input
							type='text'
							placeholder='State (e.g., Maharashtra)'
							value={address.state}
							onChange={(e) => setAddress({ ...address, state: e.target.value })}
							className='w-full px-3 py-2 bg-[#F2EFE9] border border-[#141413]/20 rounded-sm text-sm'
						/>
						<input
							type='text'
							placeholder='PIN Code (e.g., 400071)'
							value={address.pincode}
							onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
							className='w-full px-3 py-2 bg-[#F2EFE9] border border-[#141413]/20 rounded-sm text-sm'
						/>
					</div>
				</div>

				<button
					type='submit'
					disabled={saving}
					className='inline-flex items-center gap-2 bg-[#141413] hover:bg-[#D9431F] text-[#F7F5F0] px-6 py-3 rounded-sm text-xs font-mono font-semibold uppercase tracking-widest transition-colors cursor-pointer'
				>
					<Save size={14} />
					<span>{saving ? "Saving..." : "Save Profile"}</span>
				</button>
			</form>
		</div>
	);
};

export default ProfilePage;
