import { Box, Typography } from "@mui/material";
import PartContainer from "../../components/PartContainer";
import { useTranslation } from "react-i18next";
import images from "../../assets/images";

const Interview = () => {
  const { t } = useTranslation("home");
  // const homePage = useContext(HomePageContext);
  const body = t("Interview.body", { returnObjects: true }) as string[];
  const header = t("Interview.header");

  const {
    homePage: {
      Interview: { movingModel },
    },
  } = images;

  return (
    <PartContainer backgroundType="secondary">
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            lg: "minmax(400px, 1fr) 700px",
            md: "minmax(400px, 1fr) 400px",
            sm: "1fr",
            xs: "1fr",
          },
        }}
      >
        <Box
          sx={{
            width: { lg: "650px", md: "500px", sm: "100%", xs: "100%" },
            display: "flex",
            justifyContent: "center",
          }}
        >
          <img
            style={{
              width: "100%",
              height: "auto",
              objectFit: "cover",
            }}
            src={movingModel}
          />
        </Box>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "40px",
          }}
        >
          <Typography
            color="primary.main"
            fontSize={{ lg: "29px", md: "25px", sm: "20px", xs: "15px" }}
            fontWeight={600}
            marginLeft={"10px"}
            maxWidth={{ lg: "460px", md: "400px", sm: "350px", xs: "400px" }}
          >
            {header}
          </Typography>
          <Box>
            {Array.isArray(body) &&
              body?.map((text, index) => (
                <Typography
                  key={index}
                  color="textPrimary"
                  fontSize={{ lg: "16px", md: "15px", sm: "13px", xs: "11px" }}
                  fontWeight={300}
                  fontFamily={"Arial, Helvetica, sans-serif"}
                  maxWidth={{
                    lg: "510px",
                    md: "460px",
                    sm: "410px",
                    xs: "360px",
                  }}
                  margin={0}
                >
                  {text}
                </Typography>
              ))}
          </Box>
        </Box>
      </Box>
    </PartContainer>
  );
};

export default Interview;
