import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getAllEvents = createAsyncThunk("event/getAll", async () => {
	try {
		const { data } = await axios.get("http://localhost:5001/Events");
		return data;
	} catch (error) {
		console.log(error);
	}
});

export const joinEvent = createAsyncThunk(
	"event/joinEvent",
	async ({ userId, eventId }) => {
		console.log(eventId);
		console.log(userId);
		try {
			const { data } = await axios.get(
				`http://localhost:5001/Events/${eventId}`
			);
			data.members = [...data.members, userId];
			const res = await axios.patch(`http://localhost:5001/Events/${eventId}`, {
				members: data.members,
			});

			return res.data;
		} catch (error) {}
	}
);

export const addEvent = createAsyncThunk("events/addEvent", async (payload) => {
	try {
		payload = { ...payload, members: [] };
		const { data } = await axios.post("http://localhost:5001/Events", payload);
		return data || undefined;
	} catch (error) {
		console.log(error);
	}
});
