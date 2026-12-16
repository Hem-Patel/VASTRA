const LoadingSpinner = () => {
	return (
		<div className='flex flex-col items-center justify-center min-h-screen bg-[#F7F5F0] text-[#141413] gap-4'>
			<div className='relative w-14 h-14'>
				<div className='w-14 h-14 border-2 border-[#141413]/15 rounded-full' />
				<div className='w-14 h-14 border-2 border-t-[#D9431F] border-r-[#141413] border-b-transparent border-l-transparent animate-spin rounded-full absolute inset-0' />
				<span className='sr-only'>Loading</span>
			</div>
			<div className='flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.24em] text-[#141413]/65'>
				<span className='w-1.5 h-1.5 rounded-full bg-[#D9431F] animate-pulse' />
				<span>Vastra // Loading</span>
			</div>
		</div>
	);
};

export default LoadingSpinner;
