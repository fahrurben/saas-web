import { createBrowserRouter } from "react-router";
import App from "../App";
import Login from "../views/login/login.view";
import MainLayout from "./layout/main-layout";
import HomeView from "./home/home-view";

const routeConfig = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        path: "/",
        Component: HomeView,
      },
    ],
  },
]);

export default routeConfig;
