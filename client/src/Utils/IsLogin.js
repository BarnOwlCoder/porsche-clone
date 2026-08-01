import { redirect } from "react-router";

export function IsLogin() {
    const token = localStorage.getItem("token");

    if (!token) {
        return redirect("/u/login");
    }

    return null;
}
