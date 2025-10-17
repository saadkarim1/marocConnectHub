import React, { useEffect } from "react";
import { HiUsers } from "react-icons/hi";
import { IoLocationOutline } from "react-icons/io5";
import { FaCalendarAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { getAllEvents, joinEvent } from "../../features/events/eventsApi";
import { useNavigate } from "react-router";

const Events = () => {
	const { events } = useSelector((state) => state.events);
	const { currentUser } = useSelector((state) => state.auth);
	const dispatch = useDispatch();
	const navigate = useNavigate();

	useEffect(() => {
		dispatch(getAllEvents());
	}, []);

	const checkIfJoin = (members) => {
		for (let i = 0; i < members.length; i++) {
			if (members[i] == currentUser.id) {
				return true;
			}
		}
		return false;
	};

	const latestFourEvents = () => {
		let latestEvents = [];
		for (let i = events?.length - 1; i > 0; i--) {
			// latestEvents.push(events[i]);
			latestEvents = [...latestEvents, events[i]];
			if (latestEvents.length == 4) {
				break;
			}
		}
		return latestEvents;
	};

	latestFourEvents();
	return (
		<section className='px-40'>
			<div className='flex w-full items-center justify-start space-x-3'>
				{latestFourEvents().map((e) => (
					<div
						key={e.id}
						className='rounded-2xl h-[32vh] flex flex-col justify-between space-y-2 bg-white border border-slate-200 w-[25%] p-3'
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
								<FaCalendarAlt className='text-[14px]' /> <span>{e.date}</span>
							</div>
						</div>
						<hr className='rounded-full text-slate-300' />

						{e.members.indexOf(currentUser.id) == -1 ? (
							<button
								onClick={() => {
									if (currentUser.id) {
										dispatch(
											joinEvent({ userId: currentUser.id, eventId: e.id })
										);
									}
									// else navigate("/login");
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
				))}
			</div>
		</section>
	);
};

export default Events;
