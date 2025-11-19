import { Box, Typography } from "@mui/material";
import contactImge from "../../../assets/homepage/contact-us-imge.avif";
import ContactUsForm from "./ContactUsForm";
import contactusformimage from "../../../assets/homepage/contact-us-form-image.webp";
import { ContactUsFormInputs } from "./contact-us-form-inputs";

const ContactUsPage = () => {
  // const homePage = useContext(HomePageContext);
  // const ContactUs = homePage?.data;
  // const header = ContactUs?.header;
  // const subHeader = ContactUs?.subHeader;
  // const body = ContactUs?.body;
  const { header, body, subHeader } = ContactUsFormInputs;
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
          display: "block",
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
          p: { xs: 2, md: 4 },
        }}
      >
        <Box>
          <Typography
            color="primary.main"
            fontSize={{ lg: "2.5rem", md: "25px", sm: "20px", xs: "15px" }}
            fontWeight={600}
            variant="h2"
            marginBottom={"20px"}
            textAlign="center"
            marginY={0}
          >
            {header}
          </Typography>
          <Typography
            color="rgb(59, 196, 2)"
            fontSize={{ lg: "2.5rem", md: "25px", sm: "20px", xs: "15px" }}
            fontWeight={600}
            variant="h2"
            marginBottom={"20px"}
            textAlign="center"
          >
            {subHeader}
          </Typography>
          <Typography
            color="primary.main"
            fontSize={{ lg: "1rem", md: "25px", sm: "20px", xs: "15px" }}
            fontWeight={600}
            variant="body1"
            marginBottom={"20px"}
            textAlign="right"
            whiteSpace={"pre-line"}
          >
            {body}
          </Typography>
        </Box>
        <Box
          sx={{
            minWidth: { xs: "100%", md: "50%" },
            width: "100%",
            height: "auto",
          }}
        >
          <ContactUsForm />
        </Box>
      </Box>
    </Box>
  );
};

export default ContactUsPage;
