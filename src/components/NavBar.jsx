import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { checkLoginUser } from "../features/auth/authApi";
import { logout } from "../features/auth/authSlice";

const links = [
	{ path: "/", name: "home" },
	{ path: "/events", name: "Events" },
	{ path: "/descussion", name: "descussion" },
	{ path: "/dashboard", name: "dashboard" },
];

const NavBar = () => {
	const { pathname } = useLocation();
	const { currentUser, isLoggedIn } = useSelector((state) => state.auth);
	const navigate = useNavigate();
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(checkLoginUser());
	}, []);

	return (
		<div className='w-full  shadow-sm sticky inset-0 py-3.5 z-50 bg-white'>
			<nav className='px-40 w-full flex items-center justify-between'>
				<Link
					to={"/"}
					className='text-2xl font-bold flex items-center space-x-2'
				>
					<img src='src/assets/logo.png' className='w-10 h-10' alt='' />
					<span>Maroc Digital Hub</span>
				</Link>
				<ul className='flex items-center space-x-4.5 text-[16.5px]'>
					{links?.map((link, index) => {
						if (!(link.name == "dashboard")) {
							return (
								<Link to={link.path} key={index}>
									<li className='group flex flex-col capitalize font-medium items-center space-y-0.5'>
										<span>{link.name}</span>

										<div
											className={`h-1 ${
												pathname == link.path
													? "w-full"
													: " w-0 group-hover:w-full"
											} bg-[#0082FA] rounded-full transition-all duration-300 ease-in-out`}
										></div>
									</li>
								</Link>
							);
						} else if (currentUser?.role == "admin") {
							return (
								<Link key={"dashboard"} to={"/dashboard"}>
									<li className='group flex flex-col capitalize font-medium items-center space-y-0.5'>
										<span>Dashboard</span>

										<div
											className={`h-1 ${
												pathname == "/dashboard"
													? "w-full"
													: " w-0 group-hover:w-full"
											} bg-[#0082FA] rounded-full transition-all duration-300 ease-in-out`}
										></div>
									</li>
								</Link>
							);
						}
					})}
				</ul>
				<div className='flex items-center space-x-2'>
					{isLoggedIn ? (
						<button
							onClick={() => {
								dispatch(logout());
								navigate("/login");
							}}
							className='py-1 px-2 bg-red-500 text-md text-white font-medium border-2 border-red-500 cursor-pointer rounded-full'
						>
							Deconnexion
						</button>
					) : (
						<>
							<Link
								to='/login'
								className='cursor-pointer py-1 px-4 rounded-full hover:bg-[#f0f2f5] text-[17px] font-medium'
							>
								{/* <LuLogIn className='text-lg' /> */}
								<span>Log in</span>
							</Link>
							<Link
								to='/signin'
								className='cursor-pointer py-1 px-4 rounded-full bg-[#0082FA] text-white text-[17px] font-medium'
							>
								{/* <FaUser className='text-lg ' /> */}

								<span>Sign in</span>
							</Link>
						</>
					)}
				</div>
			</nav>
		</div>
	);
};

export default NavBar;

//   <script type='text/javascript'>document.addEventListener('DOMContentLoaded', function () {window.setTimeout(document.querySelector('svg').classList.add('animated'),1000);})</script>
