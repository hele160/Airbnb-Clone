import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import {
  StyledEngineProvider,
  ThemeProvider as MuiThemeProvider,
  createTheme,
} from "@mui/material/styles";
import { Provider  } from "react-redux";
import { ThemeProvider as StyledThemeProvider } from "styled-components";

import "normalize.css";
import "./assets/css/index.less";
import App from "@/App.jsx";
import store from "@/store";
import theme from "./assets/theme";

const muiTheme = createTheme();

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <StyledEngineProvider injectFirst>
      <MuiThemeProvider theme={muiTheme}>
        <StyledThemeProvider theme={theme}>
          <HashRouter>
            <App />
          </HashRouter>
        </StyledThemeProvider>
      </MuiThemeProvider>
    </StyledEngineProvider>
  </Provider>,
);
