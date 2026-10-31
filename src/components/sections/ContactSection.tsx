import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { Box, Card, CardContent, Link, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import ContactUsForm from "../../pages/home/contact-us/ContactUsForm";
import { phoneLink, whatsappLink } from "../../sites/contactLinks";
import { useSite } from "../../sites/useSite";
import PartContainer from "../PartContainer";
import SectionHeading from "./SectionHeading";

const Row = ({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) => (
  <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
    <Box sx={{ color: "primary.main", mt: 0.3 }}>{icon}</Box>
    <Box>
      <Typography fontSize="0.85rem" color="text.secondary">
        {label}
      </Typography>
      <Typography fontWeight={600} sx={{ wordBreak: "break-word" }}>
        {children}
      </Typography>
    </Box>
  </Box>
);

// Franchise home, last section: the local contact details + the contact form
const ContactSection = () => {
  const { t } = useTranslation("sections");
  const { franchise, country } = useSite();
  const phone = franchise?.phone ?? country?.phone;
  const email = franchise?.contactEmail ?? country?.contactEmail;
  const hasDetails = !!(phone || email || franchise?.whatsapp || franchise?.address);

  return (
    <Box id="contact">
      <PartContainer backgroundType="secondary">
        <SectionHeading title={t("contact.title")} />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: hasDetails ? "1fr 1.4fr" : "1fr" },
            gap: 4,
            alignItems: "start",
            maxWidth: 1100,
            mx: "auto",
          }}
        >
          {hasDetails && (
            <Card sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack spacing={2.5}>
                  {phone && (
                    <Row icon={<PhoneIcon />} label={t("contact.phone")}>
                      <Link href={phoneLink(phone)}>{phone}</Link>
                    </Row>
                  )}
                  {franchise?.whatsapp && (
                    <Row icon={<WhatsAppIcon />} label={t("contact.whatsapp")}>
                      <Link href={whatsappLink(franchise.whatsapp)} target="_blank" rel="noopener noreferrer">
                        {franchise.whatsapp}
                      </Link>
                    </Row>
                  )}
                  {email && (
                    <Row icon={<EmailIcon />} label={t("contact.email")}>
                      <Link href={`mailto:${email}`}>{email}</Link>
                    </Row>
                  )}
                  {franchise?.address && (
                    <Row icon={<LocationOnIcon />} label={t("contact.address")}>
                      {franchise.address}
                    </Row>
                  )}
                </Stack>
              </CardContent>
            </Card>
          )}
          <ContactUsForm />
        </Box>
      </PartContainer>
    </Box>
  );
};

export default ContactSection;
