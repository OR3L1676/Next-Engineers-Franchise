import { Box, Button, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { useOpenForms } from "../../forms/useOpenForms";
import { useSite, useSitePath } from "../../sites/useSite";
import CityFinder from "./CityFinder";

const DEFAULT_VIDEO =
  "https://video.wixstatic.com/video/03355b_f6bcd12ab7f341878bb0d21b0e0bfbec/1080p/mp4/file.mp4";

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// Top of each home page, different per level:
//  franchise → the city, big, with Register + Contact
//  country   → the country, with "Find your city" + "For schools"
//  global    → "Find Next Engineers near you" with a country/city finder
const LevelHero = () => {
  const { t } = useTranslation("sections");
  const { t: tHome } = useTranslation("home");
  const { level, franchise, country } = useSite();
  const sitePath = useSitePath();
  const { openRegistration } = useOpenForms();

  // The nearest site (franchise, then country) with its own hero media: its
  // video (its photo shows while it loads), else its photo; none → brand video
  const media = [franchise, country].find(
    (site) => site?.heroVideoUrl || site?.heroImageUrl,
  );
  const image = media?.heroImageUrl ?? null;
  const video = media ? media.heroVideoUrl : DEFAULT_VIDEO;

  const title =
    level === "franchise"
      ? t("hero.franchiseTitle")
      : level === "country"
        ? t("hero.countryTitle")
        : t("hero.globalTitle");
  const subtitle =
    level === "franchise"
      ? t("hero.franchiseSubtitle")
      : level === "country"
        ? t("hero.countrySubtitle")
        : t("hero.globalSubtitle");

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        minHeight: { xs: 460, md: "78vh" },
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
        bgcolor: "primary.main",
      }}
    >
      {video ? (
        <Box
          component="video"
          src={video}
          poster={image ?? undefined}
          autoPlay
          muted
          loop
          playsInline
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <Box
          component="img"
          src={image ?? undefined}
          alt=""
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
      )}
      {/* Darkens the bottom so the text stays readable on any photo */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,0.65) 100%)",
        }}
      />

      <Stack
        spacing={2}
        sx={{
          position: "relative",
          color: "white",
          p: { xs: 3, md: 6 },
          maxWidth: 900,
        }}
      >
        {level !== "global" && (
          <Typography sx={{ fontStyle: "italic", fontSize: { xs: "1rem", md: "1.3rem" } }}>
            {tHome("openingVideo.title")}
          </Typography>
        )}
        <Typography
          component="h1"
          sx={{
            fontWeight: 800,
            lineHeight: 1.1,
            fontSize: { xs: "2.2rem", md: level === "global" ? "3.4rem" : "4rem" },
            textShadow: "2px 2px 8px rgba(0,0,0,0.5)",
          }}
        >
          {title}
        </Typography>
        <Typography sx={{ fontSize: { xs: "1.05rem", md: "1.4rem" }, maxWidth: 700 }}>
          {subtitle}
        </Typography>

        {level === "franchise" && (
          <Stack direction="row" spacing={2} sx={{ pt: 1 }}>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              onClick={() => openRegistration()}
            >
              {t("hero.register")}
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => scrollTo("contact")}
              sx={{ color: "white", borderColor: "white" }}
            >
              {t("hero.contact")}
            </Button>
          </Stack>
        )}

        {level === "country" && (
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ pt: 1 }}>
            <Button variant="contained" color="secondary" size="large" onClick={() => scrollTo("cities")}>
              {t("hero.findCity")}
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => scrollTo("institutions")}
              sx={{ color: "white", borderColor: "white" }}
            >
              {t("hero.forInstitutions")}
            </Button>
          </Stack>
        )}

        {level === "global" && (
          <>
            <CityFinder />
            <Button
              component={Link}
              to={sitePath("become-a-franchisee")}
              sx={{ color: "white", alignSelf: "flex-start", textDecoration: "underline" }}
            >
              {t("hero.becomeFranchisee")}
            </Button>
          </>
        )}
      </Stack>
    </Box>
  );
};

export default LevelHero;
