import { Box, Button, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { useSite, useSitePath } from "../../sites/useSite";
import PartContainer from "../PartContainer";

type TeaserProps = {
  title: string;
  text: string;
  cta: string;
  to: string;
  light?: boolean;
};

const Teaser = ({ title, text, cta, to, light = false }: TeaserProps) => (
  <PartContainer backgroundType={light ? "primary" : "secondary"}>
    <Box sx={{ maxWidth: 800, mx: "auto", textAlign: "center" }}>
      <Typography
        variant="h4"
        component="h2"
        sx={{ color: light ? "white" : "primary.main", mb: 2, textShadow: "1px 1px 3px rgba(0,0,0,0.25)" }}
      >
        {title}
      </Typography>
      <Typography sx={{ color: light ? "white" : "text.primary", fontSize: "1.1rem", mb: 3 }}>
        {text}
      </Typography>
      <Button component={Link} to={to} variant="contained" color="secondary" size="large">
        {cta}
      </Button>
    </Box>
  </PartContainer>
);

// Country home: a short methodology teaser, linking to the global About page
export const MethodTeaser = () => {
  const { t } = useTranslation("sections");
  return (
    <Teaser title={t("method.title")} text={t("method.text")} cta={t("method.link")} to="/about" />
  );
};

// Global and country homes: "Become a franchisee"
export const FranchiseTeaser = () => {
  const { t } = useTranslation("sections");
  const { level } = useSite();
  const sitePath = useSitePath();
  return (
    <Teaser
      light
      title={t(level === "country" ? "franchiseTeaser.countryTitle" : "franchiseTeaser.title")}
      text={t("franchiseTeaser.text")}
      cta={t("franchiseTeaser.cta")}
      to={sitePath("become-a-franchisee")}
    />
  );
};
