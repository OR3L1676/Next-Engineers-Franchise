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
        width: "100%",
      }}
    >
      <Box
        sx={{
          position: "fixed",
          top: 0,
          right: { lg: 0, md: 0, sm: 0, xs: 68 },
          // width: "100vw",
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
