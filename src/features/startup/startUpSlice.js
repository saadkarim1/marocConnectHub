import { createSlice } from "@reduxjs/toolkit";
import { createStartUp, getAllStartUps } from "./startUpsApi";

const initialState = {
	isLoading: false,
	startUps: [],
};
const startUpsSlice = createSlice({
	name: "startUp",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(getAllStartUps.fulfilled, (state, { payload }) => {
				state.startUps = payload;
			})
			.addCase(createStartUp.fulfilled, (state, { payload }) => {
				state.startUps = [...state.startUps, payload];
			});
	},
});

export const startUpReducer = startUpsSlice.reducer;
