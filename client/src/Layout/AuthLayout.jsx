import { Outlet } from "react-router";

export default function AuthLayout() {
    return (
        <div className="md:bg-image-1 w-full min-h-screen h-screen md flex justify-center lg:justify-end md:justify-center items-center ">
            <div className=" md:w-140 lg:w-180 w-full lg:h-full md:h-auto md:min-h-2/4 flex justify-center items-center md:rounded-2xl lg:rounded-none p-8 lg:px-38 md:p-16 md:bg-white md:shadow-2xl">
                <Outlet />
            </div>
        </div>
    );
}
