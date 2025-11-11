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
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          gap: {
            xs: "24px", // small screens
            sm: "40px", // >=600px
            md: "60px", // >=900px
            lg: "100px", // >=1200px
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
            style={{ height: "auto", width: "344px" }}
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "20px",
            width: "100%",
          }}
        >
          {navigateButtons.map((button) => (
            <Button
              variant="text"
              sx={{
                color: "primary.main",
                cursor: "pointer",
                fontSize: "17px",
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
    </Box>
  );
};

export default Header;
