import { Box, Button, Typography } from "@mui/material";
import PartContainer from "../../components/PartContainer";
import { useTranslation } from "react-i18next";

const Summery = () => {
  // const homePage = useContext(HomePageContext);
  // const Summery = homePage?.data.Summery;
  const { t } = useTranslation("home");
  const header = t("Summery.header");
  const body = t("Summery.body");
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
          <Box
            sx={{
              width: { lg: "90px", md: "70px", sm: "60px", xs: "50px" },
              height: { lg: "14px", md: "12px", sm: "10px", xs: "8px" },
              backgroundColor: "nextColors.green",
              borderRadius: "40px",
              transform: "rotate(90deg)",
              marginRight: "-20px",
              boxShadow: "1px 1px 3px rgba(0,0,0,0.4)",
            }}
          />
          <Typography
            fontSize={{ lg: "58px", md: "50px", sm: "40px", xs: "32px" }}
            color="nextColors.green"
            textAlign="left"
            fontWeight={600}
            sx={{
              marginLeft: { md: "0", xs: "10px" },
              textShadow: "1px 1px 3px rgba(0, 0, 0, 0.4)",
            }}
            maxWidth={{ lg: "800px", md: "700px", sm: "500px", xs: "450px" }}
          >
            {header}
          </Typography>
        </Box>
        <Typography
          fontSize={{ lg: "23px", md: "20px", sm: "18px", xs: "18px" }}
          color="primary.contrastText"
          textAlign="justify"
          fontWeight={500}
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
