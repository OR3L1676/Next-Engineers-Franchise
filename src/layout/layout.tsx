import Box from "@mui/material/Box";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";

const Layout = () => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateAreas: `'body'`,
        gridTemplateRows: "1fr",
        height: "100vh",
      }}
    >
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "130px",
          borderBottom: "1px solid gray",
          backgroundColor: "white",
          zIndex: 1000,
        }}
      >
        <Header />
      </Box>
      <Box sx={{ gridArea: "body", paddingTop: "130px" }}>
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;
