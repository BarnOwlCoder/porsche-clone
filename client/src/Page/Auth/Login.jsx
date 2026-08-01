import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router";
import { setEmail, setErrorMsg, setPassword } from "../../App/Features/authSlice";
// import { correctDomain } from "../../../constant";
import api from "../../Config/axios";
import { setUserInfo } from "../../App/Features/userSlice";

export default function Login() {
    const email = useSelector((state) => state.auth.email);
    const emailMsg = useSelector((state) => state.auth.emailMsg);
    const emailValid = useSelector((state) => state.auth.emailValid);
    // const emailSuccess = useSelector((state) => state.auth.emailSuccess);

    const pwd = useSelector((state) => state.auth.pwd);
    const pwdValid = useSelector((state) => state.auth.pwdValid);
    // const pwdSuccess = useSelector((state) => state.auth.pwdSuccess);
    const pwdMsg = useSelector((state) => state.auth.pwdMsg);

    const errMsg = useSelector((state) => state.auth.errMsg);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const res = await api.post("auth/login", { email, password: pwd });
            const data = res.data.data;

            dispatch(
                setUserInfo({
                    email: data.email,
                    firstName: data.firstName,
                    lastName: data.lastName,
                    wishlist: data.wishlist,
                    theme: data.theme,
                    status: data.status,
                }),
            );

            if (res.data.success) {
                localStorage.setItem("token", data.token);
                return navigate("/", { replace: true });
            }
        } catch (err) {
            // 1. Protect against network errors where there is no response
            if (err.response && err.response.data) {
                let errorData = err.response.data;

                // 2. Safely check if it's a string, and parse it if necessary
                if (typeof errorData === "string") {
                    try {
                        errorData = JSON.parse(errorData);
                    } catch (err) {
                        console.error("Failed to parse backend error string:", errorData);
                        // Provide a fallback so the UI can still show something
                        errorData = { success: false, message: "An unexpected error occurred." };
                    }
                }

                // 3. Now safely use `errorData` (which is guaranteed to be an object now)
                // Inside your catch block:
                if (!errorData.success) {
                    dispatch(setPassword({ info: pwd, valid: false, success: false })); // Keep the pwd
                    dispatch(setEmail({ info: email, valid: false, success: false })); // Keep the email
                    dispatch(setErrorMsg(errorData.message || "Login failed. Please check your credentials."));
                }

                console.log("Parsed User Login error :", errorData);
            } else {
                // 4. Handle the scenario where the server didn't respond at all
                console.error("Network or Server error :", err.message);
                dispatch(setErrorMsg("Network error. Please check your connection and try again."));
            }
        }
    }
    return (
        <div className="w-full">
            <h1 className="text-2xl md:text-3xl lg:text-4xl mb-12">Login</h1>
            <form action="" className={`flex justify-center items-start flex-col`} onSubmit={(e) => handleSubmit(e)}>
                <label htmlFor="email">
                    E-mai Address <sup>*</sup>
                </label>
                <input
                    type="email"
                    name="email"
                    id="email"
                    value={email}
                    required
                    onChange={(e) => dispatch(setEmail({ info: e.target.value, valid: true }))}
                    onBlur={(e) => {
                        if (e.target.value.length == 0) {
                            dispatch(setEmail({ message: "Please enter your e-mail address.", valid: false }));
                            return;
                        }
                    }}
                    className={`${emailValid ? "inp-fix" : "inp-failed"} focus:shadow-xl`}
                />
                {!emailValid && <span className="text-red-500 mb-3">{emailMsg}</span>}

                <label htmlFor="password">
                    Password <sup>*</sup>
                </label>
                <input
                    type="password"
                    name="password"
                    id="password"
                    className={`${pwdValid ? "inp-fix" : "inp-failed"} focus:shadow-xl`}
                    onChange={(e) => dispatch(setPassword({ info: e.target.value, valid: true }))}
                    value={pwd}
                    onBlur={(e) => {
                        if (e.target.value.trim().length == 0) {
                            dispatch(setPassword({ message: "Please enter your password.", valid: false }));
                            return;
                        }
                    }}
                    required
                />
                {!pwdValid && <span className="text-red-500 mb-3">{pwdMsg}</span>}

                <span>{errMsg}</span>
                <button className="btn-fix">Submit</button>
            </form>
            <div className="flex justify-center items-center gap-5 mt-4 mb-2">
                <span className="w-full h-[1px] bg-gray-300"></span>
                <span>OR</span>
                <span className="w-full h-[1px] bg-gray-300"></span>
            </div>
            {/* Need Icon */}
            <button className="btn-gray-fix">Continue With Passkey</button>
            <p className="text-center text-stone-400 text-[13px] mt-3 px-6">
                If you have already set up a passkey for your Porsche ID account you can use it to log in.
            </p>
            <p className="text-center mt-6">
                Don't have a Porsche ID?{" "}
                <NavLink to={"/u/register"} className="cursor-pointer underline hover:text-gray-800">
                    Sign up
                </NavLink>
            </p>
        </div>
    );
}
