import { Box, Button, Typography } from "@mui/material";
import PartContainer from "../../components/PartContainer";
import { useTranslation } from "react-i18next";
import { usePopup } from "../../hooks/usePopup";
import ContactUsForm from "./contact-us/ContactUsForm";

const Summery = () => {
  // const homePage = useContext(HomePageContext);
  // const Summery = homePage?.data.Summery;
  const { t } = useTranslation("home");
  const header = t("Summery.header");
  const body = t("Summery.body");

  const { setComponent, setIsOpen } = usePopup();
  const handleContactClick = () => {
    setComponent(
      <Box>
        <ContactUsForm />
      </Box>,
    );
    setIsOpen(true);
  };
  return (
    <PartContainer backgroundType="primary">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <Typography
            variant="h2"
            color="nextColors.green"
            sx={{
              marginLeft: { md: "0", xs: "10px" },
              textShadow: "1px 1px 3px rgba(0, 0, 0, 0.4)",
              textAlign: "left",
            }}
          >
            {header}
          </Typography>
        </Box>
        <Typography
          variant="body2"
          color="primary.contrastText"
          textAlign="justify"
          maxWidth={{ lg: "850px", md: "750px", sm: "600px", xs: "500px" }}
          sx={{
            textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
          }}
        >
          {body}
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          onClick={handleContactClick}
          sx={{
            marginTop: "20px",
            padding: "10px 20px",
            fontSize: "20px",
          }}
        >
          {t("Summery.button")}
        </Button>
      </Box>
    </PartContainer>
  );
};

export default Summery;
