import Box from "@mui/material/Box";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";

const layout = () => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateAreas: `'header' 
                            'body'`,
        gridTemplateRows: "130px 1fr",
        height: "100vh",
      }}
    >
      <Box
        sx={{
          gridArea: "header",
          borderBottom: "1px solid gray",
          width: "100%",
          height: "130px",
          backgroundColor: "white",
          zIndex: 1000,
        }}
      >
        <Header />
      </Box>
      <Box sx={{ gridArea: "body" }}>
        <Outlet />
      </Box>
    </Box>
  );
};

export default layout;
