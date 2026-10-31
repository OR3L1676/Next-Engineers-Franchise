import { Box, Typography } from "@mui/material";

type Props = {
  title: string;
  subtitle?: string;
  // White text, for sections on the blue background
  light?: boolean;
};

// Title + optional subtitle + accent bar, shared by the level sections
const SectionHeading = ({ title, subtitle, light = false }: Props) => (
  <Box sx={{ textAlign: "center", mb: { xs: 3, md: 5 } }}>
    <Typography
      variant="h3"
      component="h2"
      sx={{
        color: light ? "white" : "primary.main",
        fontSize: { xs: "1.9rem", md: "2.6rem" },
        textShadow: "1px 1px 3px rgba(0,0,0,0.25)",
      }}
    >
      {title}
    </Typography>
    <Box
      sx={{
        height: "6px",
        width: "120px",
        bgcolor: light ? "nextColors.yellow" : "nextColors.green",
        borderRadius: "40px",
        mx: "auto",
        my: 1.5,
      }}
    />
    {subtitle && (
      <Typography
        sx={{
          color: light ? "white" : "text.secondary",
          maxWidth: 720,
          mx: "auto",
          fontSize: { xs: "1rem", md: "1.15rem" },
        }}
      >
        {subtitle}
      </Typography>
    )}
  </Box>
);

export default SectionHeading;
