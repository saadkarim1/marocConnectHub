import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router";

const Footer = () => {
	return (
		<>
			<footer className='px-40 border-t border-slate-400 bg-[#D6E7FF] flex items-start py-10 '>
				<div className='w-[50%] flex flex-col space-y-3'>
					<div
						to={"/"}
						className='text-2xl font-bold flex items-center space-x-2'
					>
						<img src='src/assets/logo.png' className='w-10 h-10' alt='' />
						<span>Maroc Digital Hub</span>
					</div>
					<p className='text-slate-800'>
						Acceleration l'innovation du Maroc, connectez-vous aux startups
						investessurs et opportunities
					</p>
					<div className='flex items-center space-x-4'>
						<div className='p-2 bg-white rounded-full text-xl cursor-pointer text-[#0082FA] hover:text-white hover:bg-[#0082FA] transition-colors duration-300 ease-in-out'>
							<FaXTwitter />
						</div>

						<div className='p-2 bg-white rounded-full text-xl cursor-pointer text-[#0082FA] hover:text-white hover:bg-[#0082FA] transition-colors duration-300 ease-in-out'>
							<FaInstagram />
						</div>
						<div className='p-2 bg-white rounded-full text-xl cursor-pointer text-[#0082FA] hover:text-white hover:bg-[#0082FA] transition-colors duration-300 ease-in-out'>
							<FaLinkedinIn />
						</div>
						<div className='p-2 bg-white rounded-full text-xl cursor-pointer text-[#0082FA] hover:text-white hover:bg-[#0082FA] transition-colors duration-300 ease-in-out'>
							<FaFacebookF />
						</div>
					</div>
				</div>
				<div className='w-[25%] '>
					<h1 className='font-medium text-xl mb-2'>Ressources</h1>
					<div className='flex flex-col space-y-1.5'>
						<Link
							to={"/"}
							className='hover:text-[#0082FA] transition-colors duration-300 ease-in-out'
						>
							Home
						</Link>
						<Link
							to={"/events"}
							className='hover:text-[#0082FA] transition-colors duration-300 ease-in-out'
						>
							Events
						</Link>
						<Link
							to={"/dashboard"}
							className='hover:text-[#0082FA] transition-colors duration-300 ease-in-out'
						>
							Dashboard
						</Link>
					</div>
				</div>
				<div className='w-[25%] '>
					<h1 className='font-medium text-xl mb-2'>Contact & support</h1>
					<div className='flex flex-col space-y-1.5'>
						<h1>+212 78 48 16 461</h1>
						<h1>Contact@MarocHub.com</h1>
					</div>
				</div>
			</footer>
			<div className='w-full border border-slate-400 bg-[#D6E7FF] text-center font-medium py-3'>
				Copyright © {new Date().getFullYear()} Maroc Hub Digital. All Rights
				Reserved.
			</div>
		</>
	);
};

export default Footer;
