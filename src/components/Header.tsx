import Box from "@mui/material/Box";
import logo from "../assets/header/גרסת RGB לדיגיטיל - לוגו  עגול פרוס באנגלית-01.avif";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router";
import { useMediaQuery, useTheme } from "@mui/material";
import HeaderMenu from "./HeaderMenu";
import SiteBadge from "./SiteBadge";
import TranslationMenu from "./TranslationMenu";
import { useTranslation } from "react-i18next";
import { useSite, useSitePath, useSiteVariables } from "../sites/useSite";
import { useSiteUpLinks } from "../sites/useSiteUpLinks";

const Header = () => {
  const navigate = useNavigate();
  // font-family: poppins-semibold, poppins, sans-serif;
  const theme = useTheme();
  const { t } = useTranslation("navbar");
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("md"));
  const { level } = useSite();
  const sitePath = useSitePath();
  const upLinks = useSiteUpLinks();
  // City on a franchise site, country name on a country site
  const { city: siteName } = useSiteVariables();

  // Paths stay inside the current site (/ro/brasov/progress, /ro/progress, /progress)
  const navigateButtons = [
    { label: t("home"), path: sitePath() },
    { label: t("progress"), path: sitePath("progress") },
    { label: t("workshops"), path: sitePath("workshops") },
    { label: t("about"), path: sitePath("about") },
    // Franchise recruitment exists on the global and country sites only
    ...(level !== "franchise"
      ? [{ label: t("franchise"), path: sitePath("become-a-franchisee") }]
      : []),
    // { label: t("contact"), path: sitePath("contact") },
  ];

  const handleNavigate = (path: string) => {
    window.scrollTo({ top: 0, behavior: "instant" });
    navigate(path);
  };
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: {
          lg: "center",
          md: "center",
          sm: "space-between",
          xs: "space-between",
        },
        alignItems: "center",
        height: "100%",
        width: "100%",
        direction: { lg: "ltr", md: "ltr", sm: "ltr", xs: "ltr" },

        gap: {
          xs: "24px",
          sm: "40px",
          md: "60px",
          lg: "100px",
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Box
          sx={{
            direction: { lg: "ltr", md: "ltr", sm: "ltr", xs: "ltr" },

            display: {
              xs: "blcok",
              sm: "block",
              md: "block",
              cursor: "pointer",
            },
          }}
          onClick={() => handleNavigate(sitePath())}
        >
          <Box
            component="img"
            src={logo}
            alt="Next Engineers logo"
            sx={{
              height: "auto",
              maxWidth: { lg: "344px", md: "344px", sm: "250px", xs: "250px" },
              width: "100%",
            }}
          />
        </Box>
        {/* On small screens the city and these links are in the drawer menu */}
        {isLargeScreen && level !== "global" && (
          <SiteBadge label={siteName} links={upLinks} />
        )}
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: { lg: "20px", md: "15px", sm: "14px", xs: "14px" },
        }}
      >
        {isLargeScreen ? (
          navigateButtons.map((button) => (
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
              onClick={() => handleNavigate(button.path)}
              key={button.label}
            >
              {button.label}
            </Button>
          ))
        ) : (
          <HeaderMenu
            buttonsValue={navigateButtons}
            siteName={level !== "global" ? siteName : undefined}
            upLinks={upLinks}
          />
        )}
        {isLargeScreen && <TranslationMenu />}
      </Box>
    </Box>
  );
};

export default Header;
