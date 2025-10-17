import React from "react";

const StartUpOfTheMonth = () => {
	return (
		<>
			<style>{`
				@keyframes jump {
					0% {
						transform: translateY(0);
					}
					50% {
						transform: translateY(-40px);
					}
					100% {
						transform: translateY(0);
					}
				}
				.jumper {
					animation: jump 2.4s ease-in-out infinite;
				}
			`}</style>
			<section className=' flex items-center justify-center pt-10'>
				<div className='jumper rounded-4xl p-1.5 bg-[#99C3FF] w-[30%] shadow-3xl'>
					<div className='h-[20vh] w-full rounded-t-[26px] rounded-b-[26px] bg-white p-4 flex flex-col justify-between space-y-4'>
						<div className='flex items-center space-x-2'>
							{/* {s.img ? ( */}
							{/* <img src={s.img} alt='' className='w-7 h-7' /> */}
							{/* ) : ( */}
							<div className=' text-center capitalize text-[#0082FA] font-bold text-2xl bg-[#D6E7FF] px-[10px] rounded-full'>
								{/* {s.title[0]} */}G
							</div>
							{/* )} */}
							<h1 className='font-medium text-xl'>google</h1>
						</div>
						<p className='text-slate-600'>Tools for search and innovation.</p>
						<div className='border border-[#0082FA] px-2 py-0.5 font-medium text-[12px]  text-[#0082FA] w-fit rounded-lg'>
							Tech
						</div>
					</div>
					<p className='text-center text-[#0044A3] font-medium'>
						Created at 1996
					</p>
				</div>
			</section>
		</>
	);
};

export default StartUpOfTheMonth;
