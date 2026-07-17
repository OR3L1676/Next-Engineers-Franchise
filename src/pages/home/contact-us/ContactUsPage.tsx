import { Box, Typography } from "@mui/material";
import contactImge from "../../../assets/homepage/contact-us-imge.avif";
import ContactUsForm from "./ContactUsForm";
import contactusformimage from "../../../assets/homepage/contact-us-form-image.webp";
import { useTranslation } from "react-i18next";
import Rococar from "../../../assets/gifs/Rcocar";

const ContactUsPage = () => {
  const { t } = useTranslation("home");
  const header = t("ContactUs.header");
  const subHeader = t("ContactUs.subHeader");
  const body = t("ContactUs.body");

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
            color="primary.main"
            fontSize={{ lg: "2.5rem", md: "25px", sm: "30px", xs: "30px" }}
            fontWeight={600}
            variant="h2"
            marginBottom={"20px"}
            textAlign="center"
            marginY={0}
            sx={{
              textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
            }}
          >
            {header}
          </Typography>
          <Typography
            color="rgb(59, 196, 2)"
            fontSize={{ lg: "2.5rem", md: "25px", sm: "30px", xs: "30px" }}
            fontWeight={600}
            variant="h2"
            marginBottom={"20px"}
            textAlign="center"
            sx={{
              textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
            }}
          >
            {subHeader}
          </Typography>
          <Typography
            color="primary.main"
            fontSize={{ lg: "1rem", md: "0.9rem", sm: "1rem", xs: "1rem" }}
            fontWeight={600}
            variant="body1"
            marginBottom={"20px"}
            textAlign={"left"}
            whiteSpace={"pre-line"}
            sx={{
              textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
            }}
          >
            {body}
          </Typography>
        </Box>
        <Box
          sx={{
            minWidth: { xs: "100%", md: "50%" },
            height: "auto",
            marginTop: "10px",
            position: "relative",
          }}
        >
          <Box
            sx={{ width: "100%", position: "absolute", top: "-30px", left: 0 }}
          >
            <Rococar
              sx={{ height: { md: "120px", sm: "160px", xs: "130px" } }}
            />
          </Box>
          <ContactUsForm />
        </Box>
      </Box>
    </Box>
  );
};

export default ContactUsPage;
