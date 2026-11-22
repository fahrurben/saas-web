import { createBrowserRouter } from "react-router";
import App from "../App";
import Login from "../views/login/login.view";

const routeConfig = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: App,
  },
]);

export default routeConfig;
