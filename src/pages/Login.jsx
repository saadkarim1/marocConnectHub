import React, { useState } from "react";
import { GrFormViewHide } from "react-icons/gr";
import { BiSolidShow } from "react-icons/bi";
import { MdEmail } from "react-icons/md";
import { Link, Navigate, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/auth/authApi";

const Login = () => {
	const { isLoggedIn } = useSelector((state) => state.auth);
	const [show, setShow] = useState(false);
	const dispatch = useDispatch();
	const {
		handleSubmit,
		register,
		formState: { errors },
	} = useForm({
		defaultValues: {
			email: "",
			password: "",
		},
	});

	const OnSubmitFrom = (data) => {
		dispatch(loginUser(data));
	};

	if (isLoggedIn) {
		return <Navigate to={"/"} />;
	}
	return (
		<div className='w-full flex items-center justify-center h-[91vh] '>
			<div className='w-[40%] rounded-3xl  flex flex-col items-center  shadow-sky-200 shadow-lg border border-sky-500 space-y-4 py-6 justify-center'>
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
					</div>
					<p className='text-center text-[#8C8C8C]'>
						Already a member?{" "}
						<Link
							to={"/signin"}
							className='underline text-[#0082FA] cursor-pointer'
						>
							Signin
						</Link>{" "}
					</p>
					<button
						// onClick={() => dispatch(login())}
						type='submit'
						className='cursor-pointer w-full text-center rounded-full bg-sky-500 text-white py-2 text-xl my-2'
					>
						Login
					</button>
				</form>
			</div>
		</div>
	);
};

export default Login;
