import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { Fab, Tooltip } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useSite } from "../sites/useSite";
import { phoneLink, whatsappLink } from "../sites/contactLinks";

// Franchise pages: a floating WhatsApp button (or phone, if no WhatsApp)
const FloatingContact = () => {
  const { t } = useTranslation("sections");
  const { level, franchise } = useSite();

  if (level !== "franchise" || !franchise) return null;

  const whatsapp = franchise.whatsapp;
  const phone = franchise.phone;
  if (!whatsapp && !phone) return null;

  const label = whatsapp ? t("contact.floating") : t("contact.call");
  return (
    <Tooltip title={label} placement="left">
      <Fab
        aria-label={label}
        href={whatsapp ? whatsappLink(whatsapp) : phoneLink(phone!)}
        target={whatsapp ? "_blank" : undefined}
        rel="noopener noreferrer"
        sx={{
          position: "fixed",
          bottom: 24,
          insetInlineEnd: 24,
          zIndex: 1200,
          bgcolor: whatsapp ? "#25D366" : "primary.main",
          color: "white",
          "&:hover": { bgcolor: whatsapp ? "#1ebe5a" : "primary.dark" },
        }}
      >
        {whatsapp ? <WhatsAppIcon /> : <PhoneIcon />}
      </Fab>
    </Tooltip>
  );
};

export default FloatingContact;
