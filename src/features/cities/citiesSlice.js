import { createSlice } from "@reduxjs/toolkit";
import { getAllCities } from "./citiesApi";

const initialState = {
	isLoading: false,
	cities: [],
};
const citiesSlice = createSlice({
	name: "cities",
	initialState,
	extraReducers: (builder) => {
		builder.addCase(getAllCities.fulfilled, (state, { payload }) => {
			state.cities = payload;
		});
	},
});

export const citiesReducer = citiesSlice.reducer;
