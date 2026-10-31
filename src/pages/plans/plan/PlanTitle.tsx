import { Stack, Typography, type SxProps, type Theme } from "@mui/material";

type Props = {
  header: string;
  line1: string;
  line2: string;
  isLTR: boolean;
  variant: "desktop" | "mobile";
  sx?: SxProps<Theme>;
};

const PlanTitle = ({ header, line1, line2, isLTR, variant, sx }: Props) => {
  const isMobile = variant === "mobile";
  const textAlign = isLTR ? "right" : "left";

  return (
    <Stack alignItems={isLTR ? "flex-end" : "flex-start"} sx={sx}>
      <Typography
        variant={isMobile ? "h5" : "h4"}
        sx={{
          color: "primary.main",
          textAlign,
          width: "100%",
          textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
          ...(isMobile && { fontSize: "1.25rem", fontWeight: 700 }),
        }}
      >
        {header}
      </Typography>

      <Typography
        variant="body2"
        sx={{
          textAlign,
          width: "100%",
          mt: 1,
          ...(isMobile && { fontSize: "1rem" }),
        }}
      >
        {line1}
        <br />
        {line2}
      </Typography>
    </Stack>
  );
};

export default PlanTitle;
