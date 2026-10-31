import { Box, Typography } from "@mui/material";
import contactImge from "../../../assets/homepage/contact-us-imge.avif";
import ContactUsForm from "./ContactUsForm";
import contactusformimage from "../../../assets/homepage/contact-us-form-image.webp";
import { useTranslation } from "react-i18next";
import Rococar from "../../../assets/gifs/Rcocar";
import { useSiteVariables } from "../../../sites/useSite";

const ContactUsPage = () => {
  const { t } = useTranslation("home");
  const { email } = useSiteVariables();
  const header = t("ContactUs.header");
  const subHeader = t("ContactUs.subHeader");
  // "Email: {{email}}" line only when the site has a public email
  const body = email
    ? `${t("ContactUs.body")}\n${t("ContactUs.email")}`
    : t("ContactUs.body");

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        width: "100%",
      }}
    >
      <Box
        component="img"
        src={contactImge}
        alt="contact image"
        sx={{
          width: "100%",
          height: { xs: 220, md: "100%" },
          objectFit: "cover",
        }}
      />
      <Box
        sx={{
          backgroundImage: `url(${contactusformimage})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          pt: 15,
          pb: 5,
        }}
      >
        <Box>
          <Typography
            variant="h3"
            color="primary.main"
            marginBottom={"20px"}
            textAlign="center"
            marginY={0}
            marginTop={{ lg: 15, md: 0 }}
            sx={{
              fontSize: {
                lg: "h3.fontSize",
                md: "h4.fontSize",
                sm: "1.875rem",
              }, // md: 25px, sm: 30px
              textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
            }}
          >
            {header}
          </Typography>
          <Typography
            variant="h3"
            color="nextColors.green"
            marginBottom={"20px"}
            textAlign="center"
            sx={{
              fontSize: {
                lg: "h3.fontSize",
                md: "h4.fontSize",
                sm: "1.875rem",
              }, // md: 25px, sm: 30px
              textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
            }}
          >
            {subHeader}
          </Typography>
        </Box>
        <Box
          sx={{
            minWidth: "50%",
            height: "auto",
            marginTop: "10px",
            position: "relative",
          }}
        >
          <Typography
            variant="body1"
            color="primary.main"
            marginBottom={"20px"}
            textAlign={"left"}
            whiteSpace={"pre-line"}
            sx={{
              fontWeight: 600,
              textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
            }}
          >
            {body}
          </Typography>
          <Box sx={{ width: "100%", position: "relative" }}>
            <Rococar
              sx={{
                height: {
                  md: "120px",
                  sm: "160px",
                  xs: "130px",
                  position: "absolute",
                  top: "-30px",
                  left: 0,
                },
              }}
            />
            <ContactUsForm />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ContactUsPage;
