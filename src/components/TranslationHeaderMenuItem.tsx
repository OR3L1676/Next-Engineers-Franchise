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
import { LANGS } from "./TranslationMenu";
interface Props {
  toggleDrawer: () => void;
}
const TranslationHeaderMenuItem = ({ toggleDrawer }: Props) => {
  const { i18n, t } = useTranslation("navbar");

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
          {LANGS.map((lang) => (
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #ccc",
              }}
            >
              <Button
                key={lang.value}
                variant="text"
                sx={{
                  fontSize: "1.2rem",
                  // color: "primary.main",
                  borderRadius: 0,
                  justifyContent: "flex-start",
                }}
                onClick={() => {
                  i18n.changeLanguage(lang.value);
                  toggleDrawer();
                }}
              >
                {lang.label}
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
