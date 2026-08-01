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

        errMsg: "",
    },

    reducers: {
        setEmail: (state, action) => {
            // If action.payload.info is provided, use it. Otherwise, keep state.email as is.
            state.email = action.payload.info ?? state.email;
            state.emailValid = action.payload.valid ?? state.emailValid;
            state.emailMsg = action.payload.message ?? state.emailMsg;
            state.emailSuccess = action.payload.success ?? state.emailSuccess;
        },
        setSalutation: (state, action) => {
            state.salutation = action.payload.info ?? state.salutation;
            state.salutationValid = action.payload.valid ?? state.salutationValid;
            state.salutationMsg = action.payload.message ?? state.salutationMsg;
            state.salutationSuccess = action.payload.success ?? state.salutationSuccess;
        },
        setFirstName: (state, action) => {
            state.firstName = action.payload.info ?? state.firstName;
            state.firstNameValid = action.payload.valid ?? state.firstNameValid;
            state.firstNameMsg = action.payload.message ?? state.firstNameMsg;
            state.firstNameSuccess = action.payload.success ?? state.firstNameSuccess;
        },
        setLastName: (state, action) => {
            state.lastName = action.payload.info ?? state.lastName;
            state.lastNameValid = action.payload.valid ?? state.lastNameValid;
            state.lastNameMsg = action.payload.message ?? state.lastNameMsg;
            state.lastNameSuccess = action.payload.success ?? state.lastNameSuccess;
        },
        setPassword: (state, action) => {
            state.pwd = action.payload.info ?? state.pwd;
            state.pwdValid = action.payload.valid ?? state.pwdValid;
            state.pwdMsg = action.payload.message ?? state.pwdMsg;
            state.pwdSuccess = action.payload.success ?? state.pwdSuccess;
            state.pwdLengthValid = action.payload.length ?? state.pwdLengthValid;
            state.pwdIncludesNum = action.payload.num ?? state.pwdIncludesNum;
            state.pwdUppercaseChar = action.payload.upper ?? state.pwdUppercaseChar;
            state.pwdLowercaseChar = action.payload.lower ?? state.pwdLowercaseChar;
            state.pwdSpecialChar = action.payload.special ?? state.pwdSpecialChar;
        },
        setErrorMsg: (state, action) => {
            // For simple single-value payloads, you can just assign it directly
            // or fallback to an empty string if undefined.
            state.errMsg = action.payload ?? "";
        },
    },
});

export const { setEmail, setFirstName, setLastName, setSalutation, setPassword, setErrorMsg } = authSlice.actions;
export default authSlice.reducer;