import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { IoArrowBack } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { getAllCities } from "../features/cities/citiesApi";
import { addEvent } from "../features/events/eventsApi";

const AddEvents = () => {
	const { cities } = useSelector((state) => state.cities);
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(getAllCities());
	}, []);
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		defaultValues: {
			title: "",
			description: "",
			city: "",
			date: "",
		},
	});
	const onSubmitForm = (data) => {
		dispatch(addEvent(data));
	};
	return (
		<section className='w-full px-40 '>
			<Link to='/events'>
				<button className='p-4 my-10 cursor-pointer bg-white rounded-xl border border-slate-300 text-2xl'>
					<IoArrowBack />
				</button>
			</Link>

			<form
				onSubmit={handleSubmit(onSubmitForm)}
				className='w-[60%] mx-auto p-6 shadow-sky-200 shadow-lg border border-[#0082FA] rounded-xl  flex flex-col space-y-3 '
			>
				<div>
					<label htmlFor='title' className='block'>
						Title
					</label>
					<input
						type='text'
						name='title'
						id='title'
						className='focus:outline-none border border-slate-300 rounded-full px-3 w-full py-1'
						{...register("title", { required: "title is required" })}
					/>
					<p className='text-red-400'>{errors.title?.message}</p>
				</div>
				<div>
					<label htmlFor='description' className='block'>
						Description
					</label>
					<textarea
						className='focus:outline-none border border-slate-300 py-1 rounded-xl px-3 w-full'
						name='description'
						id='description'
						{...register("description", {
							required: "description is required",
						})}
					/>
					<p className='text-red-400'>{errors.description?.message}</p>
				</div>
				<div>
					<label htmlFor='secteur' className='block'>
						City
					</label>
					<select
						name='city'
						className='focus:outline-none border border-slate-300 py-1 rounded-xl px-3 w-full'
						id='city'
						{...register("city", {
							required: "city is required",
						})}
					>
						<option disabled>Select a city</option>
						<hr />
						{cities?.map((c) => (
							<option key={c.id} value={c.city}>
								{c.city}
							</option>
						))}
					</select>
					<p className='text-red-400'>{errors.city?.message}</p>
				</div>
				<div>
					<label htmlFor='date' className='block'>
						Date
					</label>
					<input
						className='focus:outline-none border border-slate-300 py-1 rounded-xl px-3 w-full'
						type='date'
						name='date'
						id='date'
						{...register("date", {
							required: "description is required",
						})}
					/>
					<p className='text-red-400'>{errors.date?.message}</p>
				</div>
				<button
					type='submit'
					className='rounded-full py-1 text-white w-full bg-[#0082FA] cursor-pointer'
				>
					Add
				</button>
			</form>
		</section>
	);
};

export default AddEvents;
