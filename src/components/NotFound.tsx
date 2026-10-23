import { Box, Button, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import logo from "../assets/header/גרסת RGB לדיגיטיל - לוגו  עגול פרוס באנגלית-01.avif";

type Props = { reason: "notFound" | "error" };

// Shown for unknown countries/cities and when the site data can't be loaded
const NotFound = ({ reason }: Props) => {
  const { t } = useTranslation("navbar");

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
        px: 2,
        textAlign: "center",
      }}
    >
      <Box
        component="img"
        src={logo}
        alt="Next Engineers logo"
        sx={{ width: "100%", maxWidth: "300px" }}
      />
      <Typography variant="h4" color="primary.main">
        {t(reason === "notFound" ? "notFoundTitle" : "errorTitle")}
      </Typography>
      {reason === "notFound" && (
        <Typography color="text.secondary">{t("notFoundBody")}</Typography>
      )}
      <Button component={Link} to="/" variant="contained">
        {t("backHome")}
      </Button>
    </Box>
  );
};

export default NotFound;
