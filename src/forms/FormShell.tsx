import CloseIcon from "@mui/icons-material/Close";
import { Box, IconButton, Paper, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

type Props = {
  title: string;
  subtitle?: string;
  // Shows a close button (forms opened in the popup)
  onClose?: () => void;
  children: ReactNode;
};

// White card around a form, used inline and in the popup (scrolls when tall)
const FormShell = ({ title, subtitle, onClose, children }: Props) => {
  const { t } = useTranslation("sections");

  return (
    <Paper
      elevation={6}
      sx={{
        // The popup needs a set width; inline, fit the section's padding
        width: { xs: onClose ? "94vw" : "100%", sm: 600 },
        maxWidth: "100%",
        maxHeight: onClose ? "92vh" : "none",
        overflowY: "auto",
        p: { xs: 2.5, sm: 4 },
        borderRadius: 3,
        position: "relative",
      }}
    >
      {onClose && (
        <IconButton
          aria-label={t("forms.close")}
          onClick={onClose}
          sx={{ position: "absolute", top: 8, insetInlineEnd: 8 }}
        >
          <CloseIcon />
        </IconButton>
      )}
      <Typography variant="h5" color="primary.main" sx={{ pr: 5, mb: 1 }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography color="text.secondary" sx={{ mb: 2, fontSize: "1rem" }}>
          {subtitle}
        </Typography>
      )}
      <Box sx={{ mt: 2 }}>{children}</Box>
    </Paper>
  );
};

export default FormShell;
