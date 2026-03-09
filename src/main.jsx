import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { Provider } from "react-redux";

import "normalize.css";
import "./assets/css/index.less";
import App from "@/App.jsx";
import store from "@/store"

createRoot(document.getElementById("root")).render(
    <HashRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </HashRouter>
);
