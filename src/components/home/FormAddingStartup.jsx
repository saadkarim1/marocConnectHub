import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { createStartUp } from "../../features/startup/startUpsApi";

const FormAddingStartup = () => {
	const dispatch = useDispatch();
	const [uploadingImg, setUploadingImg] = useState({});
	const {
		register,
		formState: { errors },
		handleSubmit,
	} = useForm({
		defaultValues: {
			title: "",
			description: "",
			secteur: "",
			img: "" || {},
		},
	});

	const onSubmitForm = (data) => {
		data = { ...data, img: uploadingImg };
		dispatch(createStartUp(data));

	};
	return (
		<section className='bg-linear-to-b from-[#f3f4f7] from-10% flex items-center justify-center to-[#D6E7FF] to-100% pb-6'>
			<form
				onSubmit={handleSubmit(onSubmitForm)}
				className='w-[35%] p-6 shadow-sky-200 shadow-lg border border-[#0082FA] rounded-xl  flex flex-col space-y-4 '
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
						type='text'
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
						Secteur
					</label>
					<select
						name='secteur'
						className='focus:outline-none border border-slate-300 py-1 rounded-xl px-3 w-full'
						id='secteur'
						{...register("secteur", {
							required: "secteur is required",
						})}
					>
						<option disabled>Select a secteur</option>
						<hr />
						<option value='Tech'>Tech</option>
						<option value='AI'>Ai</option>
						<option value='E-commerce'>E-commerce</option>
						<option value='Tourisme'>Tourisme</option>
					</select>
					<p className='text-red-400'>{errors.secteur?.message}</p>
				</div>
				<div>
					<h4>Image</h4>
					<div className='border-2 border-dashed border-[#0082FA] rounded-xl p-6 text-center '>
						<input
							type='file'
							accept='image/*'
							className='hidden'
							id='fileInput'
							// {...register("img", {
							// 	required: "image is required",
							// })}
							onChange={(e) => setUploadingImg(e.target.files[0])}
						/>
						<label
							htmlFor='fileInput'
							className='inline-block bg-[#0082FA] text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-[#005FB8] transition'
						>
							Choose File
						</label>
						<p className='text-xs text-gray-400 mt-2'>
							PNG, JPG, GIF up to 10MB
						</p>
					</div>
					<p className='text-red-400'>{errors.img?.message}</p>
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

export default FormAddingStartup;
