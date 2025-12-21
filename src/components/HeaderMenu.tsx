import * as React from "react";
import Drawer from "@mui/material/Drawer";
import MenuIcon from "@mui/icons-material/Menu";
import IconButton from "@mui/material/IconButton";
import { useNavigate } from "react-router-dom";
import { Box, Button } from "@mui/material";
import TranslationMenu from "./TranslationMenu";
import TranslationHeaderMenuItem from "./TranslationHeaderMenuItem";

interface Props {
  buttonsValue: { label: string; path: string }[];
}

export default function HeaderMenu({ buttonsValue }: Props) {
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate();

  const toggleDrawer = () => setOpen((prev) => !prev);

  return (
    <>
      <IconButton
        onClick={toggleDrawer}
        sx={{
          color: "primary.main",
          padding: "8px",
          "&:hover": { backgroundColor: "rgba(0,0,0,0.05)" },
        }}
      >
        <MenuIcon sx={{ fontSize: 34 }} />
      </IconButton>

      <Drawer
        anchor="right"
        open={open}
        onClose={toggleDrawer}
        PaperProps={{
          sx: {
            // height: "100%", // או 100vh אם אתה רוצה מלא
            borderRadius: "16px 16px 0 0",
            padding: "20px",
            width: "70vw",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            width: "100%",
          }}
        >
          {buttonsValue.map((button) => (
            <Button
              key={button.label}
              sx={{
                fontSize: "1.2rem",
                color: "primary.main",
                borderBottom: "1px solid #ccc",
                paddingBottom: "12px",
                justifyContent: "flex-start",
              }}
              onClick={() => {
                window.scroll({ top: 0 });
                navigate(button.path);
                toggleDrawer();
              }}
            >
              {button.label}
            </Button>
          ))}
          <TranslationHeaderMenuItem toggleDrawer={toggleDrawer} />
        </Box>
      </Drawer>
    </>
  );
}
