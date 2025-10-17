import React from "react";
import { FaCalendarAlt } from "react-icons/fa";
import { HiUsers } from "react-icons/hi";
import { IoLocationOutline } from "react-icons/io5";
import { joinEvent } from "../features/events/eventsApi";
import { useDispatch } from "react-redux";

const MyEvents = ({ events, userId }) => {
	// const dispatch = useDispatch();
	return (
		<>
			{events?.map((e) => {
				if (e.members.indexOf(userId) != -1) {
					return (
						// <div
						// 	key={e.id}
						// 	className='rounded-2xl h-fit bg-white w-[24%] flex flex-col space-y-2  border border-slate-200  p-3'
						// >
						// 	<div className='flex items-center justify-between'>
						// 		<div className='rounded-full w-10 h-10 bg-gray-950'></div>
						// 		<div className='flex items-center rounded-full py-1 px-2  bg-[#D6E7FF] text-[#0082FA] space-x-0.5 '>
						// 			<HiUsers />{" "}
						// 			<span className='text-[14px]'>{e.members.length}</span>
						// 		</div>
						// 	</div>
						// 	<h1 className='text-xl font-medium'>{e.title}</h1>
						// 	<p className='text-slate-600 text-[14px]'>{e.description}</p>
						// 	<div className='flex items-center space-x-2'>
						// 		<div className='flex items-center rounded-full py-1 text-[12px] px-3 font-medium bg-[#E8FFF9] text-[#3C8773]'>
						// 			<IoLocationOutline className='text-[14px]' />{" "}
						// 			<span>{e.location}</span>
						// 		</div>
						// 		<div className='flex items-center rounded-full py-1 px-3 text-[12px] font-medium bg-[#F7ECFD] text-[#A020F0]'>
						// 			<FaCalendarAlt className='text-[14px]' />{" "}
						// 			<span>{e.date}</span>
						// 		</div>
						// 	</div>
						// 	<hr className='rounded-full text-slate-300' />
						// 	<button className='cursor-pointer rounded-full py-1 text-lg text-white bg-[#3C8773] w-full '>
						// 		Going
						// 	</button>
						// </div>
						<div
							key={e.id}
							className='rounded-2xl h-[32vh] flex flex-col justify-between space-y-2 bg-white border border-slate-200 w-[24%] p-3'
						>
							<div className='flex items-center justify-between'>
								<div className='flex items-center justify-center capitalize text-[#0082FA] font-bold text-2xl bg-[#D6E7FF] w-12 h-12 rounded-full'>
									{e.title[0]}
								</div>
								<div className='flex items-center rounded-full py-1 px-2  bg-[#D6E7FF] text-[#0082FA] space-x-0.5 '>
									<HiUsers />{" "}
									<span className='text-[14px]'>{e.members.length}</span>
								</div>
							</div>
							<h1 className='text-xl font-medium'>{e.title}</h1>
							<p className='text-slate-600 text-[14px]'>{e.description}</p>
							<div className='flex items-center space-x-2'>
								<div className='flex items-center rounded-full py-1 text-[12px] px-3 font-medium bg-[#E8FFF9] text-[#3C8773]'>
									<IoLocationOutline className='text-[14px]' />{" "}
									<span>{e.location}</span>
								</div>
								<div className='flex items-center rounded-full py-1 px-3 text-[12px] font-medium bg-[#F7ECFD] text-[#A020F0]'>
									<FaCalendarAlt className='text-[14px]' />{" "}
									<span>{e.date}</span>
								</div>
							</div>
							<hr className='rounded-full text-slate-300' />

							{e.members.indexOf(userId) == -1 ? (
								<button
									onClick={() => {
										if (userId) {
											dispatch(joinEvent({ userId: userId, eventId: e.id }));
										}
									}}
									className='cursor-pointer rounded-full py-1 text-lg text-white bg-[#0082FA] w-full '
								>
									Join event
								</button>
							) : (
								<button className='cursor-pointer rounded-full py-1 text-lg text-white bg-[#3C8773] w-full '>
									Going
								</button>
							)}
						</div>
					);
				}
			})}
		</>
	);
};

export default MyEvents;
