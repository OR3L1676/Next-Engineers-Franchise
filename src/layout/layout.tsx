import Box from "@mui/material/Box";
import { Outlet } from "react-router";
import FloatingContact from "../components/FloatingContact";
import Footer from "../components/Footer";
import Header from "../components/Header";

const Layout = () => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateAreas: `'header' 'body'`,
        gridTemplateRows: "auto 1fr",
        height: "100vh",
        width: "100%",
        bgcolor: "white",
      }}
    >
      <Box
        sx={{
          gridArea: "header",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "100px",
          borderBottom: "1px solid gray",
          backgroundColor: "white",
          zIndex: 1000,
          paddingTop: "calc( env(safe-area-inset-top) )",
          paddingLeft: "max(env(safe-area-inset-left), 0px)",
          paddingRight: "max(env(safe-area-inset-right), 0px)",
          boxSizing: "border-box",
        }}
      >
        <Header />
      </Box>

      <Box
        sx={{
          gridArea: "body",
          paddingTop: "calc(100px + env(safe-area-inset-top))",
          width: "100%",
        }}
      >
        <Outlet />
        <Footer />
      </Box>
      <FloatingContact />
    </Box>
  );
};

export default Layout;
