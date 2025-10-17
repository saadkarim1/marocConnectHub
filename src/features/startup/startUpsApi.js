import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getAllStartUps = createAsyncThunk("startUp/getAll", async () => {
	try {
		const { data } = await axios.get("http://localhost:5001/startUps");
		return data || undefined;
	} catch (error) {
		console.log(error);
	}
});

export const createStartUp = createAsyncThunk(
	"startUp/addStartUp",
	async (payload) => {
		try {
			if (!payload.img) return;

			const data = new FormData();
			data.append("file", payload.img);
			data.append("upload_preset", "marocHub_unsigned");
			data.append("cloud_name", "dw16bproa");
			// console.log(data);
			const res = await axios.post(
				`https://api.cloudinary.com/v1_1/dw16bproa/image/upload`,
				data
			);
			payload = { ...payload, img: res.data.secure_url };

			const response = await axios.post(
				"http://localhost:5001/startUps",
				payload
			);
			return response.data;
		} catch (error) {
			console.log(error);
		}
	}
);
