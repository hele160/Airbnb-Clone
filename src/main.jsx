import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";

import "normalize.css";
import "./assets/css/index.less";
import App from "@/App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
      <HashRouter>
        <App />
      </HashRouter>
  </StrictMode>,
);
