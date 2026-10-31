import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { FaCircle } from "react-icons/fa";
import { LANGUAGE_LABELS } from "../sites/language";
import { useSiteLanguage } from "../sites/useSite";
interface Props {
  toggleDrawer: () => void;
}
const TranslationHeaderMenuItem = ({ toggleDrawer }: Props) => {
  const { t } = useTranslation("navbar");
  // Only the languages this site (global / country / franchise) offers
  const { languages, setLanguage } = useSiteLanguage();

  return (
    <>
      <Accordion
        sx={{
          fontSize: "1.2rem",
          color: "primary.main",
          boxShadow: "none",
          borderRadius: "60px",
          borderBottom: "2px solid #ccc",
          justifyContent: "flex-start",
        }}
      >
        <AccordionSummary
          sx={{
            paddingX: "8px",
          }}
        >
          <Typography
            component="span"
            sx={{
              fontWeight: 600,
              fontSize: "1.3rem",
              color: "primary.main",
            }}
          >
            {t("changeLang")}
          </Typography>
        </AccordionSummary>
        <AccordionDetails
          sx={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          {languages.map((lang) => (
            <Box
              key={lang}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #ccc",
              }}
            >
              <Button
                variant="text"
                sx={{
                  fontSize: "1.2rem",
                  // color: "primary.main",
                  borderRadius: 0,
                  justifyContent: "flex-start",
                }}
                onClick={() => {
                  setLanguage(lang);
                  toggleDrawer();
                }}
              >
                {LANGUAGE_LABELS[lang] ?? lang}
              </Button>
              <FaCircle size={10} />
            </Box>
          ))}
        </AccordionDetails>
      </Accordion>
      {/* <Button
        key={"translation"}
        sx={{
          fontSize: "1.2rem",
          color: "primary.main",
          borderBottom: "1px solid #ccc",
          paddingBottom: "12px",
          justifyContent: "flex-start",
        }}
        onClick={() => {
          window.scroll({ top: 0 });
          toggleDrawer();
        }}
      >
        {i18n.language === "he" ? "שינוי שפה" : "Schimbă limba"}
      </Button> */}
    </>
  );
};

export default TranslationHeaderMenuItem;
