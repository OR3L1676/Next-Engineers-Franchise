import { Box, Button, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useOpenForms } from "../../forms/useOpenForms";
import { useLocalize } from "../../sites/useLocalize";
import { useSite } from "../../sites/useSite";
import PartContainer from "../PartContainer";
import SectionHeading from "./SectionHeading";

// Country home: programs for schools, kindergartens and municipalities.
// Always shown on country sites (the form is useful even before HQ writes a text).
const InstitutionsSection = () => {
  const { t } = useTranslation("sections");
  const { sections } = useSite();
  const localize = useLocalize();
  const { openInstitutionForm } = useOpenForms();
  const text = localize(sections.texts.institutions);

  return (
    <Box id="institutions">
      <PartContainer backgroundType="primary">
        <SectionHeading light title={t("institutions.title")} />
        <Box sx={{ maxWidth: 800, mx: "auto", textAlign: "center" }}>
          {text && (
            <Typography sx={{ color: "white", fontSize: "1.15rem", whiteSpace: "pre-line", mb: 3 }}>
              {text}
            </Typography>
          )}
          <Button variant="contained" color="secondary" size="large" onClick={openInstitutionForm}>
            {t("institutions.cta")}
          </Button>
        </Box>
      </PartContainer>
    </Box>
  );
};

export default InstitutionsSection;
