import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getAllCities = createAsyncThunk("cities/getAll", async () => {
	try {
		const { data } = await axios.get("http://localhost:5001/cities");
		return data || undefined;
	} catch (error) {
		console.log(error);
	}
});
