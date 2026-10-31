import { Avatar, Box, Card, CardContent, Rating, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useLocalize } from "../../sites/useLocalize";
import { useSite } from "../../sites/useSite";
import PartContainer from "../PartContainer";
import SectionHeading from "./SectionHeading";

// "What parents say"
const TestimonialsSection = () => {
  const { t } = useTranslation("sections");
  const { sections } = useSite();
  const localize = useLocalize();

  if (sections.testimonials.length === 0) return null;

  return (
    <PartContainer backgroundType="secondary">
      <SectionHeading title={t("testimonials.title")} />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
          gap: 3,
          maxWidth: 1200,
          mx: "auto",
        }}
      >
        {sections.testimonials.map((testimonial) => (
          <Card key={testimonial.id} sx={{ borderRadius: 3 }}>
            <CardContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {testimonial.rating && <Rating value={testimonial.rating} readOnly />}
              <Typography sx={{ fontStyle: "italic", fontSize: "1.05rem" }}>
                “{localize(testimonial.quote)}”
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Avatar src={testimonial.photoUrl ?? undefined} alt={testimonial.authorName}>
                  {testimonial.authorName.charAt(0)}
                </Avatar>
                <Box>
                  <Typography fontWeight={700} fontSize="0.95rem">
                    {testimonial.authorName}
                  </Typography>
                  <Typography color="text.secondary" fontSize="0.85rem">
                    {localize(testimonial.authorDetail)}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </PartContainer>
  );
};

export default TestimonialsSection;
