import React from "react";
import CountUp from "react-countup";
import { LuBrainCircuit } from "react-icons/lu";
import { MdOutlineTravelExplore } from "react-icons/md";

const TrandingDomaine = () => {
	return (
		<section className=' w-full px-40'>
			<div className='bg-[#002152] h-full rounded-3xl flex items-center space-x-3 p-2'>
				<div className='rounded-[16px] bg-[#0082FA] h-full w-[25%] flex flex-col items-start justify-center p-4'>
					<div className='bg-white rounded-full text-3xl p-2 text-[#0082FA]'>
						<LuBrainCircuit />
					</div>{" "}
					<h1 className='text-4xl text-white font-bold'>
						<CountUp end={70} duration={5} />
						K+
					</h1>
					<p className='text-[#EBF3FF] text-left font-medium'>
						The future is smart: Investments are surging in Generative AI for
						content creation, healthcare diagnostics, and business automation.
					</p>
				</div>
				<div className='rounded-[16px]  h-full w-[25%] flex flex-col items-start justify-center p-4'>
					<div className='bg-[#0082FA] rounded-full text-3xl p-2 text-[#fff]'>
						<MdOutlineTravelExplore />
					</div>{" "}
					<h1 className='text-5xl text-white font-bold'>
						<CountUp end={70} duration={5} />
						K+
					</h1>
					<p className='text-[#EBF3FF] text-left font-medium'>
						The future is smart: Investments are surging in Generative AI for
						content creation, healthcare diagnostics, and business automation.
					</p>
				</div>
				<div className='rounded-[16px]  h-full w-[25%] flex flex-col items-start justify-center p-4'>
					<div className='bg-[#0082FA] rounded-full text-3xl p-2 text-[#fff]'>
						<LuBrainCircuit />
					</div>{" "}
					<h1 className='text-5xl text-white font-bold'>
						<CountUp end={70} duration={5} />
						K+
					</h1>
					<p className='text-[#EBF3FF] text-left font-medium'>
						The future is smart: Investments are surging in Generative AI for
						content creation, healthcare diagnostics, and business automation.
					</p>
				</div>
				<div className='rounded-[16px]  h-full w-[25%] flex flex-col items-start justify-center p-4'>
					<div className='bg-[#0082FA] rounded-full text-3xl p-2 text-[#fff]'>
						<LuBrainCircuit />
					</div>{" "}
					<h1 className='text-5xl text-white font-bold'>
						<CountUp end={70} duration={5} />
						K+
					</h1>
					<p className='text-[#EBF3FF] text-left font-medium'>
						The future is smart: Investments are surging in Generative AI for
						content creation, healthcare diagnostics, and business automation.
					</p>
				</div>
			</div>
		</section>
	);
};

export default TrandingDomaine;
