import * as React from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useTranslation } from "react-i18next";
import { Box, useTheme } from "@mui/material";
import { LANGUAGE_LABELS } from "../sites/language";
import { useSiteLanguage } from "../sites/useSite";

export default function TranslationMenu() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const { t } = useTranslation("navbar");
  const nextGreen = useTheme().palette.nextColors.green;
  // Only the languages this site (global / country / franchise) offers
  const { languages, setLanguage } = useSiteLanguage();

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuItemClick = (lang: string) => {
    setLanguage(lang);
    setAnchorEl(null);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box sx={{ marginTop: "25px" }}>
      <Button
        id="demo-positioned-button"
        aria-controls={open ? "demo-positioned-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        sx={{
          color: "nextColors.green",
          bgcolor: "white",
          borderBottom: `2px solid ${nextGreen}`,
        }}
        variant="text"
      >
        {t("changeLang")}
      </Button>
      <Menu
        id="demo-positioned-menu"
        aria-labelledby="demo-positioned-button"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        {languages.map((lang) => (
          <MenuItem key={lang} onClick={() => handleMenuItemClick(lang)}>
            {LANGUAGE_LABELS[lang] ?? lang}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}
