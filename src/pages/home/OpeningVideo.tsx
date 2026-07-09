import { Box, Button, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { usePopup } from "../../hooks/usePopup";

const OpeningVideo = () => {
  const { t } = useTranslation("home");
  const title = t("openingVideo.title");
  const city = t("openingVideo.city");
  const subtitle = t("openingVideo.subtitle");
  const contactButton = t("openingVideo.contactButton");
  const video =
    "https://video.wixstatic.com/video/03355b_f6bcd12ab7f341878bb0d21b0e0bfbec/1080p/mp4/file.mp4";

  const { setComponent, setIsOpen } = usePopup();
  const handleContactClick = () => {
    setComponent(
      <Box
        sx={{
          height: "80vh",
          width: "80vw",
          bgcolor: "red",
        }}
      >
        <Typography variant="h6">Contact information goes here</Typography>,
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
          maxWidth: "min(max(100%, 100vw), 100%)",
          height: "auto",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          borderRadius: "10px",
          padding: "20px",
          gap: 2,
          color: "white",
          // Add a subtle dark overlay for better text readability
          backgroundColor: "rgba(0, 0, 0, 0.3)",
        }}
      >
        <Typography variant="h2" component="h1" fontWeight="bold">
          {title}
        </Typography>
        <Typography variant="h4" component="h2">
          {city}
        </Typography>
        <Typography variant="h5" sx={{ fontStyle: "italic" }}>
          {subtitle}
        </Typography>
        <Button
          onClick={handleContactClick}
          variant="contained"
          color="primary"
          sx={{ mt: 3 }}
        >
          {contactButton}
        </Button>
      </Box>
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
