import { createSlice } from "@reduxjs/toolkit";
import { addEvent, getAllEvents, joinEvent } from "./eventsApi";

const initialState = {
	isLoading: false,
	events: [],
};

const eventsSlice = createSlice({
	name: "events",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(getAllEvents.fulfilled, (state, { payload }) => {
				// console.log(payload);
				state.events = payload;
			})
			.addCase(joinEvent.fulfilled, (state, { payload }) => {
				// console.log(payload);
				state.events.map((e) => {
					if (e.id == payload.id) {
						e.members = payload.members;
					}
				});
			})
			.addCase(addEvent.fulfilled, (state, { payload }) => {});
	},
});

export const eventReducer = eventsSlice.reducer;
