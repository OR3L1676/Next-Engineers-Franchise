import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme";
import "./index.css";
import "react-toastify/dist/ReactToastify.css";
import App from "./App.tsx";
import CustomToast from "./components/CustomToast.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "i18next";
import "./i18n/i18n.ts";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <QueryClientProvider client={queryClient}>
        <CssBaseline />
        <CustomToast />
        <App />
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>
);
