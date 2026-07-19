import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",
    initialState: {
        isChange: false,

        email: "",
        emailValid: true,
        emailSuccess: false,
        emailMsg: "",

        salutation: "",
        salutationValid: true,
        salutationSuccess: false,
        salutationMsg: "",

        firstName: "",
        firstNameValid: true,
        firstNameSuccess: false,
        firstNameMsg: "",

        lastName: "",
        lastNameValid: true,
        lastNameSuccess: false,
        lastNameMsg: "",

        pwd: "",
        pwdValid: true,
        pwdSuccess: false,
        pwdMsg: "",
        pwdLengthValid: false,
        pwdIncludesNum: false,
        pwdUppercaseChar: false,
        pwdLowercaseChar: false,
        pwdSpecialChar: false,
    },

    reducers: {
        setEmail: (state, action) => {
            state.email = action.payload.info;
            state.emailValid = action.payload.valid;
            state.emailMsg = action.payload.message;
            state.emailSuccess = action.payload.success || false;
        },
        setSalutation: (state, action) => {
            state.salutation = action.payload.info;
            state.salutationValid = action.payload.valid;
            state.salutationMsg = action.payload.message;
            state.salutationSuccess = action.payload.success || false;
        },
        setFirstName: (state, action) => {
            state.firstName = action.payload.info;
            state.firstNameValid = action.payload.valid;
            state.firstNameMsg = action.payload.message;
            state.firstNameSuccess = action.payload.success || false;
        },
        setLastName: (state, action) => {
            state.lastName = action.payload.info;
            state.lastNameValid = action.payload.valid;
            state.lastNameMsg = action.payload.message;
            state.lastNameSuccess = action.payload.success || false;
        },
        setPassword: (state, action) => {
            state.pwd = action.payload.info;
            state.pwdValid = action.payload.valid;
            state.pwdMsg = action.payload.message || "";
            state.pwdSuccess = action.payload.success || false;
            state.pwdLengthValid = action.payload.length;
            state.pwdIncludesNum = action.payload.num;
            state.pwdUppercaseChar = action.payload.upper;
            state.pwdLowercaseChar = action.payload.lower;
            state.pwdSpecialChar = action.payload.special;
        },
    },
});

export const { setEmail, setFirstName, setLastName, setSalutation, setPassword } = authSlice.actions;
export default authSlice.reducer;
