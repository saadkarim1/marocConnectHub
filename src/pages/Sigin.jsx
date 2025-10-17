import React, { useState } from "react";
import { GrFormViewHide } from "react-icons/gr";
import { BiSolidShow } from "react-icons/bi";
import { MdEmail, MdAccountCircle } from "react-icons/md";
import { Link, Navigate, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { signIn } from "../features/auth/authApi";

const Sigin = () => {
	const [show, setShow] = useState(false);
	const { isLoggedIn } = useSelector((state) => state.auth);
	const dispatch = useDispatch();
	const {
		handleSubmit,
		register,
		formState: { errors },
	} = useForm({
		defaultValues: {
			userName: "",
			email: "",
			password: "",
		},
	});
	const OnSubmitFrom = (data) => {
		dispatch(signIn(data));
	};

	if (isLoggedIn) {
		return <Navigate to={"/"} />;
	}

	return (
		<div className='w-full flex items-center h-[91vh] justify-center'>
			<div className='w-[40%] rounded-3xl  flex flex-col items-center  shadow-sky-200 shadow-lg border border-sky-500 space-y-3 py-6 justify-center'>
				<div className='text-center'>
					<h1 className='font-bold text-2xl'>Log In</h1>
					<h4 className='font-medium text-[#8C8C8C]'>Join the community</h4>
				</div>
				<form
					action=''
					onSubmit={handleSubmit(OnSubmitFrom)}
					className='w-[70%] flex flex-col space-y-4'
				>
					<div className='flex flex-col space-y-2'>
						<label htmlFor=''>User name</label>
						<div
							className='flex items-center w-full border-b-2
						border-sky-500'
						>
							<input
								type='text'
								name='name'
								className='w-[90%] focus:outline-none  placeholder-slate-400'
								placeholder='name'
								{...register("userName", {
									required: "Name is required",
									pattern: {
										value: /^[A-Za-z]{3,20}$/,
										message: "Name must be between 3 and 20 letters",
									},
								})}
							/>

							<MdAccountCircle className='text-2xl w-[10%] text-slate-400' />
						</div>
						<p className='text-red-400'>{errors.name?.message}</p>
					</div>
					<div className='flex flex-col space-y-2'>
						<label htmlFor=''>Email</label>
						<div
							className='flex items-center w-full border-b-2
						border-sky-500'
						>
							<input
								type='text'
								name='email'
								className='w-[90%] focus:outline-none  placeholder-slate-400'
								placeholder='example@gmail.com'
								{...register("email", {
									required: "Email is required",
									pattern: {
										value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
										message: "Invalid email",
									},
								})}
							/>

							<MdEmail className='text-2xl w-[10%] text-slate-400' />
						</div>
						<p className='text-red-400'>{errors.email?.message}</p>
					</div>
					<div className='flex flex-col space-y-2'>
						<label htmlFor=''>Password</label>
						<div
							className='flex items-center w-full border-b-2
						border-sky-500'
						>
							<input
								type={`${show ? "text" : "password"}`}
								name='password'
								className='w-[90%] focus:outline-none  placeholder-slate-400'
								placeholder='********'
								{...register("password", { required: "Password is required" })}
							/>
							{show ? (
								<GrFormViewHide
									className='text-2xl w-[10%] cursor-pointer text-slate-400'
									onClick={() => setShow(!show)}
								/>
							) : (
								<BiSolidShow
									className='text-2xl w-[10%] cursor-pointer text-slate-400'
									onClick={() => setShow(!show)}
								/>
							)}
						</div>
						<p className='text-red-400'>{errors.password?.message}</p>
					</div>
					<p className='text-center text-[#8C8C8C]'>
						Already a member?{" "}
						<Link
							to={"/login"}
							className='underline text-[#0082FA] cursor-pointer'
						>
							Login
						</Link>{" "}
					</p>
					<button
						type='submit'
						className='cursor-pointer w-full text-center rounded-full bg-sky-500 text-white py-2 text-xl my-2'
					>
						Sign in
					</button>
				</form>
			</div>
		</div>
	);
};

export default Sigin;
