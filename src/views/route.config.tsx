import { createBrowserRouter } from "react-router";
import App from "../App";
import Login from "../views/login/login.view";
import MainLayout from "./layout/main-layout";
import HomeView from "./home/home-view";
import UserListView from "./users/user-list-view";
import RegisterView from "./register/register-view";
import UpdateProfileView from "./profile/update-profile-view";
import SubscriptionView from "./subscription/subscription-view";

const routeConfig = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/register",
    Component: RegisterView,
  },
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        path: "/",
        Component: HomeView,
      },
      {
        path: "/users",
        Component: UserListView,
      },
      {
        path: "/update-profile",
        Component: UpdateProfileView,
      },
      {
        path: "/subscription",
        Component: SubscriptionView,
      },
    ],
  },
]);

export default routeConfig;
