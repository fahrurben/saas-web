import { RouterProvider } from "react-router";
import { Theme } from "@astryxdesign/core";
import { neutralTheme } from "@astryxdesign/theme-neutral";

import routeConfig from "./route.config.tsx";
import { AuthProvider } from "../services/auth/auth-context.tsx";

const ContainerApp = () => {
  return (
    <>
      <Theme theme={neutralTheme} mode="light">
        <AuthProvider>
          <RouterProvider router={routeConfig}></RouterProvider>
        </AuthProvider>
      </Theme>
    </>
  );
};

export default ContainerApp;
