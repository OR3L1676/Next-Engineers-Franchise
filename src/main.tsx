import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme";
import "./index.css";
import "react-toastify/dist/ReactToastify.css";
import App from "./App.tsx";
import CustomToast from "./components/CustomToast.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CustomToast />
      <App />
    </ThemeProvider>
  </StrictMode>
);
