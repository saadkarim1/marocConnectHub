import React from "react";
import { IoSearch } from "react-icons/io5";
import { IoMdArrowRoundForward } from "react-icons/io";
import CountUp from "react-countup";

const HeroSection = () => {
	const handleScroll = () => {
		window.scrollBy({
			top: 1050,
			left: 0,
			behavior: "smooth",
		});
	};
	return (
		<section className='relative w-full  bg-linear-to-t from-[#f3f4f7] from-10% to-[#EBF3FF] to-100% px-40 h-[91vh] flex items-center '>
			<div className='w-[50%] h-full flex flex-col space-y-4 justify-center'>
				<h1 className=' text-6xl w-full font-medium '>
					Empowering Startups, Connecting{" "}
					<span className='text-[#0082FA]'>Investors</span>
				</h1>
				<p className='text-xl w-full text-slate-500 max-w-[80%] leading-8 '>
					We connect startups with investors through curated events and
					opportunities, helping ideas grow into successful businesses.
				</p>
				<div className='bg-white max-w-[80%] flex border border-slate-300 rounded-full px-2 py-3'>
					<div className='w-[10%] rounded-l-full flex items-center justify-center text-2xl'>
						<IoSearch className='text-slate-500' />
					</div>
					<input
						type='text'
						placeholder='type somthing...'
						className='w-[80%] focus:outline-none rounded-l-full px-1 text-[16px] placeholder-[16px]'
					/>
					<div className='rounded-full cursor-pointer bg-[#0082FA] text-white  py-1.5 px-5'>
						Search
					</div>
				</div>
				<button
					onClick={handleScroll}
					className='group cursor-pointer max-w-[22%] font-medium text-lg flex items-center justify-center space-x-2 rounded-full bg-[#0082FA] py-1.5 text-white px-2'
				>
					<span>Discover</span>
					<span className='bg-white rounded-full flex items-center justify-center p-1 text-xl text-[#0082FA]'>
						<IoMdArrowRoundForward className='group-hover:rotate-90 transition-transform duration-400 ease-in-out' />
					</span>
				</button>
			</div>
			<div className='relative w-[50%] h-full flex items-center'>
				<img src='/src/assets/ww.svg' alt='' />
			</div>

			{/* <div className=' w-full flex items-center justify-center'>
				<div className='w-[60%] bg-[#F5F5F5] rounded-lg flex flex-col items-center justify-center space-y-3 p-4 shadow-lg'>
					<h1 className='text-center font-medium tracking-wide text-lg'>
						Trending sectors
					</h1>
					<div className='flex items-center justify-evenly w-full'>
						<div className=' rounded-lg py-3 px-10 bg-[#5CB0FF] text-center text-3xl font-bold text-white'>
							{" "}
							<h1>
								<CountUp end={100} duration={5} />+
							</h1>
							<p>Tech</p>
						</div>
						<div className=' rounded-lg py-3 px-10 bg-[#5CB0FF] text-center text-3xl font-bold text-white'>
							<h1>
								<CountUp end={90} duration={5} />+
							</h1>
							<p>Tech</p>
						</div>
						<div className=' rounded-lg py-3 px-10 bg-[#5CB0FF] text-center text-3xl font-bold text-white'>
							<h1>
								<CountUp end={120} duration={5} />+
							</h1>
							<p>Tech</p>
						</div>
						<div className=' rounded-lg py-3 px-10 bg-[#5CB0FF] text-center text-3xl font-bold text-white'>
							<h1>
								<CountUp end={30} duration={5} />+
							</h1>
							<p>Tech</p>
						</div>
					</div>
				</div>
			</div> */}
		</section>
	);
};

export default HeroSection;
