import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const checkLoginUser = createAsyncThunk(
	"auth/checkloginUser",
	async () => {
		try {
			const authToken = localStorage.getItem("auth");
			const { data } = await axios.get(
				`http://localhost:5001/users?email=${authToken}`
			);
			return data[0] || undefined;
		} catch (error) {
			console.log(error);
		}
	}
);


export const signIn = createAsyncThunk("auth/singin", async (payload) => {
	try {
		payload = { ...payload, role: "user" };
		const { data } = await axios.post("http://localhost:5001/users", payload);
		if (data) {
			localStorage.setItem("auth", data.email);
		}
		return data || undefined;
	} catch (error) {
		console.log(error);
	}
});

export const loginUser = createAsyncThunk("auth/login", async (payload) => {
	try {
		const { data } = await axios.get(
			`http://localhost:5001/users?email=${payload.email}`
		);

		if (data[0]) {
			localStorage.setItem("auth", data[0].email);
		}
		return data[0] || undefined;
	} catch (error) {
		console.log(error);
	}
});
