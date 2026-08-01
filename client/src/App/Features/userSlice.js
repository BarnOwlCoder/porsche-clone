import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",
    initialState: {
        email: "",
        role: "user",
        firstName: "",
        lastName: "",
        status: "active",
        wishlist: [],
        theme: "light",
    },
    reducers: {
        setUserInfo: (state, action) => {
            state.role = action.payload.role || state.role;
            state.firstName = action.payload.firstName || state.firstName;
            state.lastName = action.payload.lastName || state.lastName;
            state.wishlist = action.payload.wishlist || state.wishlist;
            state.theme = action.payload.theme || state.theme;
            state.status = action.payload.status || state.status;
        },
        setTheme: (state, action) => {
            state.theme = action.payload;
        },
        setStatus: (state, action) => {
            state.status = action.payload;
        },
    },
});

export const { setUserInfo, setTheme, setStatus, setToken } = userSlice.actions;
export default userSlice.reducer;
