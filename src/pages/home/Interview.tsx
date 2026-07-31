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
      Interview: { rima_with_kids },
    },
  } = images;

  return (
    <PartContainer backgroundType="secondary">
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            lg: "1fr 1fr",
            md: "1fr 1fr",
            sm: "1fr",
            xs: "1fr",
          },
          justifyItems: "center",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            maxHeight: { lg: "450px", md: "350px", sm: "100%", xs: "100%" },
            minHeight: "0",
            width: "auto",
            flexShrink: 0,
            aspectRatio: "16/11",
            display: "flex",
            justifyContent: "center",
            marginBottom: { xs: "20px", md: 0 },
          }}
        >
          <img
            style={{
              width: "100%",
              height: "auto",
              objectFit: "cover",
            }}
            src={rima_with_kids}
          />
        </Box>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "40px",
            paddingLeft: { sm: "20px", md: 0 },
          }}
        >
          <Box>
            <Typography
              color="primary.main"
              fontSize={{ lg: "42px", md: "25px", sm: "23px", xs: "22px" }}
              fontWeight={600}
              sx={{
                textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
              }}
            >
              {header}
            </Typography>
            <Box
              sx={{
                borderTop: "6px solid #FFB800",
                borderBottom: "1px solid #FFB800",
                margin: "auto",
                width: "100%",
                borderRadius: "3px",
                maxWidth: { lg: "460px", md: "400px", sm: "90%", xs: "90%" },
                boxShadow: "1px 1px 3px rgba(0,0,0,0.4)",
              }}
            />
          </Box>
          <Box>
            {Array.isArray(body) &&
              body?.map((text, index) => (
                <Typography
                  key={index}
                  color="textPrimary"
                  fontSize={"20px"}
                  fontWeight={300}
                  fontFamily={"Arial, Helvetica, sans-serif"}
                  maxWidth={{
                    lg: "510px",
                    md: "460px",
                    sm: "100%",
                    xs: "100%",
                  }}
                  margin={0}
                  textAlign="justify"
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
