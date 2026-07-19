import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import Home from "./Page/Home/Home";
import ModelLayout from "./Layout/ModelLayout";
import Model from "./Page/Model/Model";
import ModelDetails from "./Page/Model/ModelDetails";
import AuthLayout from "./Layout/AuthLayout";
import Register from "./Page/Auth/Register";
import Login from "./Page/Auth/Login";
import { IsLogin } from "./Utils/isLogin";

const route = createBrowserRouter([
    { index: true, Component: Home },
    {
        path: "/models",
        Component: ModelLayout,
        middleware: [IsLogin],
        children: [
            { index: true, Component: Model },
            { path: ":model/:modelSection/:modelName", Component: ModelDetails },
        ],
    },
    {
        path: "/u",
        Component: AuthLayout,
        children: [
            { path: "login", Component: Login },
            { path: "register", Component: Register },
        ],
    },
]);

function App() {
    return <RouterProvider router={route} />;
}

export default App;
