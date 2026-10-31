import { Box, IconButton, Link, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router";
import { useSitePath, useSiteSocials } from "../sites/useSite";

// Bottom of every site page: socials, privacy policy, copyright
const Footer = () => {
  const { t } = useTranslation("sections");
  const sitePath = useSitePath();
  const socials = useSiteSocials();

  return (
    <Box component="footer" sx={{ bgcolor: "#1f2a37", color: "white", py: 4, px: 2 }}>
      <Stack alignItems="center" spacing={1.5}>
        <Stack direction="row" spacing={0.5}>
          {socials.map(({ href, Icon }) => (
            <IconButton key={href} href={href} target="_blank" rel="noopener noreferrer" sx={{ color: "white" }}>
              <Icon size={20} />
            </IconButton>
          ))}
        </Stack>
        <Link component={RouterLink} to={sitePath("privacy")} sx={{ color: "white" }}>
          {t("footer.privacy")}
        </Link>
        <Typography fontSize="0.85rem" sx={{ opacity: 0.8 }}>
          {t("footer.rights", { year: new Date().getFullYear() })}
        </Typography>
      </Stack>
    </Box>
  );
};

export default Footer;
