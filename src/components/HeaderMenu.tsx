import * as React from "react";
import Drawer from "@mui/material/Drawer";
import MenuIcon from "@mui/icons-material/Menu";
import IconButton from "@mui/material/IconButton";
import { useNavigate } from "react-router";
import { Box, Button, Chip } from "@mui/material";
import TranslationHeaderMenuItem from "./TranslationHeaderMenuItem";
import type { SiteLink } from "../sites/useSiteUpLinks";

interface Props {
  buttonsValue: SiteLink[];
  // City or country shown at the top of the drawer (not on the global site)
  siteName?: string;
  // Links to the other cities / the global site
  upLinks: SiteLink[];
}

export default function HeaderMenu({ buttonsValue, siteName, upLinks }: Props) {
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate();

  const toggleDrawer = () => setOpen((prev) => !prev);

  const goTo = (path: string) => {
    window.scroll({ top: 0 });
    navigate(path);
    toggleDrawer();
  };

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
          {siteName && (
            <Chip
              label={siteName}
              sx={{
                alignSelf: "flex-start",
                fontWeight: 700,
                fontSize: "1rem",
                color: "white",
                bgcolor: "nextColors.green",
              }}
            />
          )}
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
              onClick={() => goTo(button.path)}
            >
              {button.label}
            </Button>
          ))}
          <TranslationHeaderMenuItem toggleDrawer={toggleDrawer} />
          {upLinks.map((link) => (
            <Button
              key={link.path}
              variant="text"
              sx={{
                fontSize: "1rem",
                color: "text.secondary",
                justifyContent: "flex-start",
              }}
              onClick={() => goTo(link.path)}
            >
              {link.label}
            </Button>
          ))}
        </Box>
      </Drawer>
    </>
  );
}
