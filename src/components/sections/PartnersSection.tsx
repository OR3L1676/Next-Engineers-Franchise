import { Box, Tooltip, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useSite } from "../../sites/useSite";
import PartContainer from "../PartContainer";
import SectionHeading from "./SectionHeading";

// Partner schools, kindergartens, municipalities (logo strip)
const PartnersSection = () => {
  const { t } = useTranslation("sections");
  const { sections } = useSite();

  if (sections.partners.length === 0) return null;

  return (
    <PartContainer backgroundType="secondary">
      <SectionHeading title={t("partners.title")} />
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: { xs: 3, md: 5 },
          maxWidth: 1100,
          mx: "auto",
        }}
      >
        {sections.partners.map((partner) => {
          const content = partner.logoUrl ? (
            <Box
              component="img"
              src={partner.logoUrl}
              alt={partner.name}
              loading="lazy"
              sx={{ height: 70, maxWidth: 200, objectFit: "contain", filter: "grayscale(30%)" }}
            />
          ) : (
            <Typography fontWeight={700}>{partner.name}</Typography>
          );
          return (
            <Tooltip key={partner.id} title={partner.name}>
              {partner.websiteUrl ? (
                <Box component="a" href={partner.websiteUrl} target="_blank" rel="noopener noreferrer">
                  {content}
                </Box>
              ) : (
                <Box>{content}</Box>
              )}
            </Tooltip>
          );
        })}
      </Box>
    </PartContainer>
  );
};

export default PartnersSection;
