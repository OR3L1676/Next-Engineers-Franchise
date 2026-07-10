import { Box, Typography } from "@mui/material";
import ContactUsPage from "../home/contact-us/ContactUsPage";
import { useTranslation } from "react-i18next";
import { useIsLTR } from "../../hooks/useIsLTR";
import images from "../../assets/images";

const AboutUs = () => {
  const { t } = useTranslation("about-us");
  const header = t("header");
  const body = t("body");
  const aboutUsImage = images.contactUs.contactUsImage;

  const { isLTR } = useIsLTR();

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          lg: "1fr 1fr",
          md: "1fr 1fr",
          sm: "1fr",
          xs: "1fr",
        },
        gridTemplateRows: "auto auto",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgb(254, 219, 3)",
          padding: "50px 50px",
        }}
      >
        <Typography
          variant="h1"
          fontSize={{ lg: "4rem", md: "3.8rem", sm: "3.5rem", xs: "3rem" }}
          fontWeight={600}
          mb={4}
        >
          {header}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            direction: isLTR ? "ltr" : "rtl",
            whiteSpace: "break-spaces",
            textAlign: "justify",
            fontSize: "1.25rem",
          }}
        >
          {body}
        </Typography>
      </Box>
      <Box
        component={"img"}
        src={aboutUsImage}
        alt="About Us"
        sx={{
          order: {
            xs: -1,
            sm: -1,
            md: 0,
            lg: 0,
          },
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      <Box sx={{ gridColumn: "-1 / 1" }}>
        <ContactUsPage />
      </Box>
    </Box>
  );
};

export default AboutUs;
