import * as React from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useTranslation } from "react-i18next";
import { Languages } from "../types/general";
import { Box, useTheme } from "@mui/material";

export const LANGS = [
  // { value: Languages.HE, label: "עברית" },
  { value: Languages.EN, label: "English" },
  {
    value: Languages.RO,
    label: "Română",
  },
];

export default function TranslationMenu() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const { i18n } = useTranslation();
  const { t } = useTranslation("navbar");
  const nextGreen = useTheme().palette.nextColors.green;

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuItemClick = (lang: Languages) => {
    i18n.changeLanguage(lang);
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
        {LANGS.map((lang) => (
          <MenuItem
            key={lang.value}
            onClick={() => handleMenuItemClick(lang.value)}
          >
            {lang.label}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}
