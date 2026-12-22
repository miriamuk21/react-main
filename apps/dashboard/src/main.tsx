import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Dashboard from "../../../docs/stories/pages/dashboard/Dashboard";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Dashboard />
  </StrictMode>,
);
