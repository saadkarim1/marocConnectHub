import React from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { Outlet, useLocation } from "react-router";
import { useSelector } from "react-redux";




const Layout = () => {
	const { pathname } = useLocation();
	return (
		<div className='flex flex-col min-h-screen bg-[#f3f4f7]'>
			<NavBar />
			<main className='flex-grow'>
				<Outlet />
			</main>
			{!(pathname == "/login") &&
				!(pathname == "/signin") &&
				!(pathname == "/add-event") && <Footer />}
		</div>
	);
};

export default Layout;
