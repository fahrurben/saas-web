import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import ContainerApp from "./views/container.app.tsx";
import "./config/i18n";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ContainerApp />
  </StrictMode>,
);
