import Box from "@mui/material/Box";
import React from "react";
import logo from "../assets/header/גרסת RGB לדיגיטיל - לוגו  עגול פרוס באנגלית-01.avif";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  // font-family: poppins-semibold, poppins, sans-serif;

  const navigateButtons = [
    { label: "HOME", path: "/" },
    { label: "PROGRESS", path: "/progress" },
    { label: "WORKSHOPS", path: "/workshops" },
    { label: "CONTACT", path: "/contact" },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        width: "100%",
        direction: "rtl",

        gap: {
          xs: "24px",
          sm: "40px",
          md: "60px",
          lg: "100px",
        },
      }}
    >
      <Box
        sx={{
          display: { xs: "none", sm: "none", md: "block", cursor: "pointer" },
        }}
        onClick={() => navigate("/")}
      >
        <img
          src={logo}
          alt="Next Engineers logo"
          style={{ height: "auto", maxWidth: "344px", width: "100%" }}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: { lg: "20px", md: "15px", sm: "14px", xs: "14px" },
        }}
      >
        {navigateButtons.map((button) => (
          <Button
            variant="text"
            sx={{
              width: "fit-content",
              color: "primary.main",
              cursor: "pointer",
              fontSize: { lg: "17px", md: "17px", sm: "14px", xs: "14px" },
              marginTop: "25px",
              transition:
                "letter-spacing 0.2s ease-out, transform 0.2s ease-out",
              ":hover": {
                color: "text.primary",
                textDecoration: "underline",
                letterSpacing: "2px",
              },
            }}
            onClick={() => navigate(button.path)}
            key={button.label}
          >
            {button.label}
          </Button>
        ))}
      </Box>
    </Box>
  );
};

export default Header;
