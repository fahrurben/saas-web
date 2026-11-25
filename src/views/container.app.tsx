import { RouterProvider } from "react-router";
import { Theme } from "@astryxdesign/core";
import { neutralTheme } from "@astryxdesign/theme-neutral";

import routeConfig from "./route.config.tsx";
import { AuthProvider } from "../services/auth/auth-context.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

const ContainerApp = () => {
  return (
    <>
      <Theme theme={neutralTheme} mode="light">
        <AuthProvider>
          <QueryClientProvider client={queryClient}>
            <RouterProvider router={routeConfig}></RouterProvider>
          </QueryClientProvider>
        </AuthProvider>
      </Theme>
    </>
  );
};

export default ContainerApp;
