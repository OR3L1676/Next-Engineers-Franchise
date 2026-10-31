import { Button, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import type { OfferingDto } from "../../api/sites";
import { useOpenForms } from "../../forms/useOpenForms";

type Props = {
  offering: OfferingDto;
  kind: "program" | "workshop";
  fullWidth?: boolean;
};

// "Register" (programs) / "Book" (workshops), or a note when registration is closed
const RegisterButton = ({ offering, kind, fullWidth }: Props) => {
  const { t } = useTranslation("sections");
  const { openRegistration } = useOpenForms();

  if (!offering.registrationOpen) {
    return (
      <Typography sx={{ fontWeight: 700, color: "text.secondary", fontSize: "0.95rem" }}>
        {t("programs.registrationClosed")}
      </Typography>
    );
  }

  return (
    <Button
      variant="contained"
      color="secondary"
      fullWidth={fullWidth}
      onClick={() => openRegistration({ kind, itemKey: offering.itemKey })}
    >
      {t(kind === "program" ? "programs.register" : "programs.book")}
    </Button>
  );
};

export default RegisterButton;
