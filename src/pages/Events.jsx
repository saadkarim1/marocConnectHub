import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllEvents } from "../features/events/eventsApi";
import { Link, useNavigate } from "react-router";
import AllEvents from "../components/AllEvents";
import MyEvents from "../components/MyEvents";

const Events = () => {
	const dispatch = useDispatch();
	const { events } = useSelector((state) => state.events);
	const { currentUser } = useSelector((state) => state.auth);
	const [section, setSection] = useState("events");
	const navigate = useNavigate();

	useEffect(() => {
		dispatch(getAllEvents());
	}, []);
	return (
		<section className='px-40 py-15'>
			<div className='bg-white  flex items-center justify-evenly border border-slate-300 rounded-3xl px-2 py-3'>
				<p className='w-[80%] text-xl font-medium'>
					Create and organize event today!
				</p>
				<button
					onClick={() => {
						if (currentUser) {
							navigate("/add-event");
						} else {
							console.log("u should to auuuuth");
						}
					}}
					className='font-medium rounded-full cursor-pointer bg-[#0082FA] text-white  py-3 px-5'
				>
					Create
				</button>
			</div>
			<div className='flex space-x-1.5 my-6'>
				<div
					onClick={() => setSection("events")}
					className={`rounded-full border-2 ${
						section == "events"
							? "border-slate-400 bg-[#e3e5e9]"
							: "border-transparent hover:bg-[#f0f2f5]"
					}  py-2 px-5 cursor-pointer text-[17px] font-medium`}
				>
					All events
				</div>
				<div
					onClick={() => setSection("myEvents")}
					className={`rounded-full border-2 ${
						section == "myEvents"
							? "border-slate-400"
							: "border-transparent hover:bg-[#f0f2f5]"
					}  py-2 px-5 cursor-pointer text-[17px] font-medium`}
				>
					My events
				</div>
			</div>
			<div className='w-full flex flex-wrap justify-start gap-3'>
				{section == "events" && (
					<AllEvents events={events} userId={currentUser.id} />
				)}
				{section == "myEvents" && (
					<MyEvents events={events} userId={currentUser.id} />
				)}
			</div>
		</section>
	);
};

export default Events;
