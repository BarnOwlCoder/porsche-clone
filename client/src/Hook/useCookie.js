import { useState } from "react";

export function useCookie(cookieName, initialValue) {
    // function to get the cookie safely
    const getCookie = () => {
        const value = document.cookie.split("; ").find((row) => row.startsWith(`${cookieName}=`));

        return value ? decodeURIComponent(value.split("=")[1]) : initialValue;
    };

    // set up React state using the cookie's current value
    const [cookieValue, setCookieValue] = useState();

    // function to update both the browser cookie and react state
    const updateCookie = (newValue, daysToExpire) => {
        const date = new Date();
        date.setTime(date.getTime() + daysToExpire * 24 * 60 * 60 * 1000);
        const expires = `expires=${date.toUTCString()}`;

        // set the cookie in the browser
        document.cookie = `${cookieName}=${encodeURIComponent(newValue)}; ${expires}; path=/; Secure; SameSite=Lax`;

        // update React state
        setCookieValue(newValue);
    };

    return [cookieValue, updateCookie];
}
