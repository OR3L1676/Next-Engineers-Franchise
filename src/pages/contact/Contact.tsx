import { Box, Container, Divider, Paper, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import PartContainer from "../../components/PartContainer";
import { useSite } from "../../sites/useSite";

const DEFAULT_CALENDLY =
  "https://calendly.com/nextengineersglobal/15-minute-intro-call?embed_domain=www-nextengineers-com.filesusr.com&embed_type=Inline";

const Contact = () => {
  const { t } = useTranslation("contact");
  const { franchise } = useSite();
  // The franchise's own booking page when it has one
  const calendlyUrl = franchise?.calendlyUrl
    ? `${franchise.calendlyUrl}?embed_type=Inline`
    : DEFAULT_CALENDLY;

  return (
    <PartContainer backgroundType="secondary">
      <Container maxWidth="lg">
        <Box
          sx={{
            textAlign: "center",
            mb: 4,
          }}
        >
          <Typography
            variant="h2"
            sx={{
              fontWeight: "bold",
              color: "nextColors.blue",
              mb: 2,
              fontSize: {
                xs: "2rem",
                md: "3rem",
              },
            }}
          >
            {t("title")}
          </Typography>

          <Typography
            sx={{
              color: "text.secondary",
              maxWidth: 700,
              mx: "auto",
              fontSize: {
                xs: "1rem",
                md: "1.15rem",
              },
              textAlign: "center",
              lineHeight: 1.3,
              whiteSpace: "pre-line",
            }}
          >
            {t("header")}
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            borderRadius: 5,
            overflow: "hidden",
            border: "1px solid",
            borderColor: "grey.200",
            boxShadow: "0 20px 60px rgba(0,0,0,.08)",
            background: "#fff",
          }}
        >
          <Box
            sx={{
              p: 3,
              background: "linear-gradient(135deg, #0F4C81 0%, #2367A2 100%)",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                color: "white",
                fontWeight: 700,
              }}
            >
              {t("bookingTitle")}
            </Typography>

            <Typography
              sx={{
                color: "rgba(255,255,255,.85)",
                mt: 1,
              }}
            >
              {t("bookingDescription")}
            </Typography>
          </Box>

          <Divider />

          <Box
            sx={{
              height: {
                xs: 700,
                md: 850,
              },
            }}
          >
            <iframe
              title={t("iframeTitle")}
              src={calendlyUrl}
              style={{
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          </Box>
        </Paper>
      </Container>
    </PartContainer>
  );
};

export default Contact;
