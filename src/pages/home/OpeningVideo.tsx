import { Box, Button, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { usePopup } from "../../hooks/usePopup";
import ContactUsForm from "./contact-us/ContactUsForm";
import { useSite } from "../../sites/useSite";

const DEFAULT_VIDEO =
  "https://video.wixstatic.com/video/03355b_f6bcd12ab7f341878bb0d21b0e0bfbec/1080p/mp4/file.mp4";

const OpeningVideo = () => {
  const { t } = useTranslation("home");
  const { franchise } = useSite();
  const title = t("openingVideo.title");
  // {{city}}: the franchise city, the country name, or empty on the global site
  const city = t("openingVideo.city");
  const subtitle = t("openingVideo.subtitle");
  const contactButton = t("openingVideo.contactButton");
  const video = franchise?.heroVideoUrl ?? DEFAULT_VIDEO;

  const { setComponent, setIsOpen } = usePopup();
  const handleContactClick = () => {
    setComponent(
      <Box>
        <ContactUsForm />
      </Box>,
    );
    setIsOpen(true);
  };
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          bottom: "10%",
          left: "5%",
          width: { md: "auto", sm: "35%", xs: "50%" },
          height: "auto",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          borderRadius: "10px",
          padding: "20px",
          gap: { md: "20px", xs: "10px" },
          color: "white",
          // Add a subtle dark overlay for better text readability
          backgroundColor: "rgba(0, 0, 0, 0.3)",
        }}
      >
        <Typography
          variant="h2"
          component="h1"
          fontWeight="bold"
          sx={{
            fontSize: { md: "30px", xs: "20px" },
          }}
        >
          {title}
        </Typography>
        {city && (
          <Typography
            variant="h4"
            component="h2"
            sx={{
              fontSize: { md: "24px", xs: "13px" },
            }}
          >
            {city}
          </Typography>
        )}
        <Typography
          variant="h5"
          sx={{ fontStyle: "italic", fontSize: { md: "24px", xs: "13px" } }}
        >
          {subtitle}
        </Typography>
        <Button
          onClick={handleContactClick}
          variant="contained"
          color="primary"
          sx={{ fontSize: { md: "24px", xs: "13px" }, mt: { md: 3, xs: 0 } }}
        >
          {contactButton}
        </Button>
      </Box>
      <p
        style={{
          fontSize: "",
        }}
      ></p>
      <video
        src={video}
        title="YouTube video player"
        autoPlay
        muted
        loop
        controls={false}
        style={{ maxWidth: "100%", aspectRatio: "16/9" }}
      />
    </Box>
  );
};

export default OpeningVideo;
