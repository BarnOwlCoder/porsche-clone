import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router";

import { correctDomain } from "../../../constant";
import { setEmail, setFirstName, setLastName, setPassword, setSalutation } from "../../App/Features/authSlice";
import { useState } from "react";
import api from "../../Config/axios";

export default function Register() {
    const [isContinue, setIsContinue] = useState(false);

    const email = useSelector((state) => state.auth.email);
    const emailMsg = useSelector((state) => state.auth.emailMsg);
    const emailValid = useSelector((state) => state.auth.emailValid);
    const emailSuccess = useSelector((state) => state.auth.emailSuccess);

    const salutation = useSelector((state) => state.auth.salutation);
    const salutationMsg = useSelector((state) => state.auth.salutationMsg);
    const salutationValid = useSelector((state) => state.auth.salutationValid);
    const salutationSuccess = useSelector((state) => state.auth.salutationSuccess);

    const firstName = useSelector((state) => state.auth.firstName);
    const firstNameMsg = useSelector((state) => state.auth.firstNameMsg);
    const firstNameValid = useSelector((state) => state.auth.firstNameValid);
    const firstNameSuccess = useSelector((state) => state.auth.firstNameSuccess);

    const lastName = useSelector((state) => state.auth.lastName);
    const lastNameMsg = useSelector((state) => state.auth.lastNameMsg);
    const lastNameValid = useSelector((state) => state.auth.lastNameValid);
    const lastNameSuccess = useSelector((state) => state.auth.lastNameSuccess);

    const pwd = useSelector((state) => state.auth.pwd);
    const pwdValid = useSelector((state) => state.auth.pwdValid);
    const pwdSuccess = useSelector((state) => state.auth.pwdSuccess);
    const pwdMsg = useSelector((state) => state.auth.pwdMsg);
    const pwdLengthValid = useSelector((state) => state.auth.pwdLengthValid);
    const pwdIncludesNum = useSelector((state) => state.auth.pwdIncludesNum);
    const pwdUppercaseChar = useSelector((state) => state.auth.pwdUppercaseChar);
    const pwdLowercaseChar = useSelector((state) => state.auth.pwdLowercaseChar);
    const pwdSpecialChar = useSelector((state) => state.auth.pwdSpecialChar);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    // -------------------------------------------------------- check email
    function emailHandler(value) {
        const email = value.trim();

        if (!email.includes("@")) {
            dispatch(setEmail({ message: "Please enter a valid e-mail.", valid: false }));
            return;
        }

        const domain = email.slice(email.indexOf("@") + 1);
        if (!correctDomain.includes(domain)) {
            dispatch(setEmail({ message: "Your e-mail domain incorrect.", valid: false }));
            return;
        }

        dispatch(setEmail({ message: "", valid: true, success: true, info: email }));
    }

    // -------------------------------------------------------- check salutation
    function salutationHandler(value) {
        // 1. Define the exact values allowed by your HTML options
        const allowedOptions = ["miss", "mr", "mrs", "ms"];
        const salutation = value.trim().toLowerCase();

        // 2. Check if it's empty or an invalid option
        if (!salutation || !allowedOptions.includes(salutation)) {
            dispatch(
                setSalutation({
                    message: "Please select a valid salutation.",
                    valid: false,
                    success: false, // Make sure to reset success to false on error
                }),
            );
            return;
        }

        // 3. If everything is good, clear the error and set to success!
        dispatch(
            setSalutation({
                message: "",
                valid: true,
                success: true,
            }),
        );
    }

    // -------------------------------------------------------- check first name
    function firstNameHandler(value) {
        const firstName = value.trim();
        if (firstName.length < 3) {
            dispatch(setFirstName({ message: "Please Enter a correct name", valid: false }));
            return;
        }
        dispatch(setFirstName({ message: "", valid: true, success: true, info: firstName }));
    }

    // -------------------------------------------------------- check last name
    function lastNameHandler(value) {
        const lastName = value.trim();
        if (lastName.length < 3) {
            dispatch(setLastName({ message: "Please Enter a correct last name", valid: false }));
            return;
        }
        dispatch(setLastName({ message: "", valid: true, success: true, info: lastName }));
    }

    // -------------------------------------------------------- check password
    function passwordHandler(value) {
        const pwd = value;

        const hasNumber = /[0-9]/.test(pwd);
        const hasUpper = /[A-Z]/.test(pwd);
        const hasLower = /[a-z]/.test(pwd);
        const hasSymbol = /[@!#$%&]/.test(pwd);
        const isValidLength = pwd.length >= 8;

        dispatch(
            setPassword({
                num: hasNumber,
                upper: hasUpper,
                lower: hasLower,
                special: hasSymbol,
                length: isValidLength,
                valid: hasLower && hasUpper && hasNumber && hasSymbol && isValidLength ? true : false,
                success: hasLower && hasUpper && hasNumber && hasSymbol && isValidLength ? true : false,

                info: pwd,
            }),
        );
    }

    // -------------------------------------------------------- handle submit
    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const res = await api.post("auth/register", {
                email: email,
                password: pwd,
                salutation: salutation,
                firstName: firstName,
                lastName: lastName,
            });

            console.log(res);
            if (res.data.success) {
                return navigate("/u/login");
            }

            return null;
        } catch (err) {
            console.log("register user error :", err.response);
        }
    }

    return !isContinue ? (
        <div className={`w-full`}>
            <h1 className="text-2xl md:text-3xl lg:text-4xl mb-12">Create Your Porsche ID</h1>
            <form
                action=""
                className={`flex justify-center items-start flex-col`}
                onSubmit={(e) => {
                    e.preventDefault();
                    if (!emailSuccess || !salutationSuccess || !firstNameSuccess || !lastNameSuccess) {
                        setIsContinue(false);
                        dispatch(setEmail({ valid: false }));
                        dispatch(setSalutation({ valid: false }));
                        dispatch(setFirstName({ valid: false }));
                        dispatch(setLastName({ valid: false }));

                        return;
                    }
                    setIsContinue(true);
                }}
            >
                <label htmlFor="email">
                    Email address <sup>*</sup>
                </label>
                <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    onChange={(e) => emailHandler(e.target.value)}
                    onBlur={(e) => {
                        if (e.target.value.length == 0) {
                            dispatch(setEmail({ message: "Please enter your e-mail address.", valid: false }));
                            return;
                        }
                    }}
                    className={`${!emailSuccess && emailValid ? "inp-fix" : !emailValid ? "inp-failed" : emailSuccess && emailValid && "inp-success"} focus:shadow-xl`}
                />
                {!emailValid && <span className="text-red-500 mb-3">{emailMsg}</span>}

                <label htmlFor="salutation">
                    Salutation <sup>*</sup>
                </label>
                <select
                    name="salutation"
                    id="salutation"
                    required
                    // Apply your dynamic styling just like the inputs!
                    className={`${!salutationSuccess && salutationValid ? "inp-fix" : !salutationValid ? "inp-failed" : salutationSuccess && salutationValid && "inp-success"} focus:shadow-xl`}
                    onChange={(e) => salutationHandler(e.target.value)}
                    onBlur={(e) => salutationHandler(e.target.value)} // Validate if they click away\
                    defaultValue={""}
                >
                    {/* Add this default unselectable option */}
                    <option value="" disabled hidden>
                        Choose one...
                    </option>

                    <option value="miss">Miss</option>
                    <option value="mr">Mr.</option>
                    <option value="mrs">Mrs.</option>
                    <option value="ms">Ms.</option>
                </select>
                {/* Display the error message just like the other fields */}
                {!salutationValid && <span className="text-red-500 mb-3">{salutationMsg}</span>}

                <label htmlFor="firstName">
                    First name <sup>*</sup>
                </label>
                <input
                    type="text"
                    name="firstName"
                    id="firstName"
                    className={`${!firstNameSuccess && firstNameValid ? "inp-fix" : !firstNameValid ? "inp-failed" : firstNameSuccess && firstNameValid && "inp-success"} focus:shadow-xl`}
                    onChange={(e) => firstNameHandler(e.target.value)}
                    onBlur={(e) => {
                        if (e.target.value.length == 0) {
                            dispatch(setFirstName({ message: "Please enter your first name.", valid: false }));
                            return;
                        }
                    }}
                    required
                />
                {!firstNameValid && <span className="text-red-500 mb-3">{firstNameMsg}</span>}
                <label htmlFor="lastName">
                    Last name <sup>*</sup>
                </label>
                <input
                    type="text"
                    name="lastName"
                    id="lastName"
                    className={`${!lastNameSuccess && lastNameValid ? "inp-fix" : !lastNameValid ? "inp-failed" : lastNameSuccess && lastNameValid && "inp-success"} focus:shadow-xl`}
                    onChange={(e) => lastNameHandler(e.target.value)}
                    onBlur={(e) => {
                        if (e.target.value.length == 0) {
                            dispatch(setLastName({ message: "Please enter your last name.", valid: false }));
                            return;
                        }
                    }}
                    required
                />
                {!lastNameValid && <span className="text-red-500 mb-3">{lastNameMsg}</span>}

                {/* Need Style */}
                <label className="mb-4">
                    <input type="checkbox" name="" id="" required />
                    <span>
                        I have read an agree to the{" "}
                        <a href="#" className="cursor-pointer underline hover:text-gray-800">
                            General Terms and Conditions
                        </a>
                        <sup>*</sup>
                    </span>
                </label>
                <p>
                    Information on the processing of your personal data can be found in our{" "}
                    <a href="#" className="cursor-pointer underline hover:text-gray-800">
                        Data Privacy Statement
                    </a>
                    .
                </p>
                <button className="btn-fix">Continue</button>
            </form>
            <div className="flex justify-center items-center gap-5 mt-4 mb-4">
                <span className="w-full h-[1px] bg-gray-300"></span>
                {/* <span>OR</span>
                <span className="w-full h-[1px] bg-gray-300"></span> */}
            </div>
            <p>Already have a Porsche ID?</p>
            <NavLink to={"/u/login"} className="cursor-pointer underline hover:text-gray-800">
                Log in
            </NavLink>
        </div>
    ) : (
        <div className="w-full">
            <h1 className="text-2xl md:text-3xl lg:text-4xl mb-12">Create a password for your Porsche ID</h1>
            <p className="my-4">Protect your Porsche ID with a secure password.</p>
            <form action="" className={`flex justify-center items-start flex-col`} onSubmit={(e) => handleSubmit(e)}>
                <label htmlFor="firstName">
                    Password <sup>*</sup>
                </label>
                <input
                    type="password"
                    name="password"
                    id="password"
                    className={`${!pwdSuccess && pwdValid ? "inp-fix" : !pwdValid ? "inp-failed" : pwdSuccess && pwdValid && "inp-success"} focus:shadow-xl`}
                    onChange={(e) => passwordHandler(e.target.value)}
                    onBlur={(e) => {
                        if (e.target.value.trim().length == 0) {
                            dispatch(setPassword({ message: "Please enter a strong password.", valid: false }));
                            return;
                        }
                    }}
                    required
                />
                {!pwdValid && <span className="text-red-500 mb-3">{pwdMsg}</span>}

                <p>Set a strong password for your Porsche ID account.</p>
                <div className="flex flex-col justify-start">
                    <p>Your password most have :</p>
                    <ul className="list-disc ml-5">
                        <li>At least 8 characters {pwdLengthValid ? "✅" : "❌"}</li>
                        <li>Numbers {pwdIncludesNum ? "✅" : "❌"}</li>
                        <li>Uppercase and lowercase letters {pwdUppercaseChar && pwdLowercaseChar ? "✅" : "❌"}</li>
                        <li>Special characters {pwdSpecialChar ? "✅" : "❌"}</li>
                    </ul>
                </div>
                <button className="btn-fix">Create Porsche ID</button>
            </form>
            <span
                className="block text-center underline hover:text-gray-500 transition-colors duration-300 mt-12 cursor-pointer"
                onClick={() => setIsContinue(false)}
            >
                Go back
            </span>
        </div>
    );
}
