import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",
    initialState: {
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
        },
        setTheme: (state, action) => {
            state.theme = action.payload;
        },
        setStatus: (state, action) => {
            state.status = action.payload;
        },
        setToken : (state, action) => {
            state.token = action.payload
        }
    },
});

export const { setUserInfo, setTheme, setStatus, setToken } = userSlice.actions;
export default userSlice.reducer;
