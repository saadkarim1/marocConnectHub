import { createSlice } from "@reduxjs/toolkit";
import { checkLoginUser, loginUser, signIn } from "./authApi";
// import { checkLoginUser, loginUser, signIn } from "./authApi";

export const authSlice = createSlice({
	name: "auth",
	initialState: { currentUser: {}, isLoggedIn: false },
	reducers: {
		logout: (state) => {
			localStorage.removeItem("auth");
			state.currentUser = {};
			state.isLoggedIn = false;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(loginUser.fulfilled, (state, { payload }) => {
				if (payload) {
					state.currentUser = payload;
					state.isLoggedIn = true;
				}
			})
			.addCase(checkLoginUser.fulfilled, (state, { payload }) => {
				if (payload) {
					state.currentUser = payload;
					state.isLoggedIn = true;
				}
			})
			.addCase(signIn.fulfilled, (state, { payload }) => {
				if (payload) {
					state.currentUser = payload;
					state.isLoggedIn = true;
				}
			});
	},
});

export const { logout } = authSlice.actions;
export const authReducer = authSlice.reducer;
