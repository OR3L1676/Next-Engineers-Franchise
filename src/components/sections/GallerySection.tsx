import { Box, Paper, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { usePopup } from "../../hooks/usePopup";
import { useLocalize } from "../../sites/useLocalize";
import { useSite } from "../../sites/useSite";
import PartContainer from "../PartContainer";
import SectionHeading from "./SectionHeading";

// Photos of local classes; a click opens the photo large in the popup
const GallerySection = () => {
  const { t } = useTranslation("sections");
  const { sections } = useSite();
  const localize = useLocalize();
  const { setComponent, setIsOpen } = usePopup();

  console.log("sections", sections.gallery);
  if (sections.gallery.length === 0) return null;

  const open = (imageUrl: string, caption: string) => {
    setComponent(
      <Paper sx={{ maxWidth: "92vw", p: 1, borderRadius: 2 }}>
        <Box
          component="img"
          src={imageUrl}
          alt={caption}
          sx={{ maxWidth: "100%", maxHeight: "80vh", display: "block" }}
        />
        {caption && <Typography sx={{ p: 1 }}>{caption}</Typography>}
      </Paper>,
    );
    setIsOpen(true);
  };

  return (
    <PartContainer backgroundType="primary">
      <SectionHeading light title={t("gallery.title")} />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr 1fr", md: "1fr 1fr 1fr" },
          gap: 2,
          maxWidth: 1200,
          mx: "auto",
        }}
      >
        {sections.gallery.map((item) => {
          const caption = localize(item.caption);
          return (
            <Box
              key={item.id}
              component="button"
              type="button"
              onClick={() => open(item.imageUrl, caption)}
              sx={{
                position: "relative",
                p: 0,
                border: 0,
                cursor: "pointer",
                borderRadius: 2,
                overflow: "hidden",
                aspectRatio: "4 / 3",
                "&:hover img": { transform: "scale(1.05)" },
              }}
            >
              <Box
                component="img"
                src={item.imageUrl}
                alt={caption}
                loading="lazy"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.3s",
                }}
              />
              {caption && (
                <Typography
                  sx={{
                    position: "absolute",
                    insetInline: 0,
                    bottom: 0,
                    p: 1,
                    color: "white",
                    fontSize: "0.9rem",
                    background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
                    textAlign: "start",
                  }}
                >
                  {caption}
                </Typography>
              )}
            </Box>
          );
        })}
      </Box>
    </PartContainer>
  );
};

export default GallerySection;
