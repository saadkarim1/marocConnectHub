import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "../features/auth/authSlice";
import { eventReducer } from "../features/events/eventsSlice";
import { startUpReducer } from "../features/startup/startUpSlice";
import { citiesReducer } from "../features/cities/citiesSlice";

export const store = configureStore({
	reducer: {
		auth: authReducer,
		events: eventReducer,
		startUps: startUpReducer,
		cities: citiesReducer,
	},
});
