import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router";

const ProtectedRoute = ({ children }) => {
	const { currentUser } = useSelector((state) => state.auth);
	if (currentUser && currentUser.role == "admin") {
		return children;
	}

	return <Navigate to={"/login"} replace />;
};

export default ProtectedRoute;
