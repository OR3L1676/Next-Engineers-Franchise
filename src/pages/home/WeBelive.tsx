import { Box, Typography } from "@mui/material";
import PartContainer from "../../components/PartContainer";
import { useTranslation } from "react-i18next";
import images from "../../assets/images";

const WeBelive = () => {
  const { t } = useTranslation("home");
  const header = t("WeBelive.header");
  const body = t("WeBelive.body");
  const image = t("WeBelive.image") as keyof typeof images.homePage.weBelive;
  const video = t("WeBelive.video");
  const webeliveImage = images.homePage.weBelive[image];

  return (
    <PartContainer backgroundType="secondary">
      <Box
        display={"flex"}
        flexDirection={"column"}
        width={{ lg: "1000px", md: "800px", sm: "100%", xs: "100%" }}
        alignItems={"center"}
        justifyContent={"center"}
        margin={"0 auto"}
      >
        <Box
          display={"flex"}
          flexDirection={{ lg: "row", md: "row", sm: "column", xs: "column" }}
          alignItems={"center"}
          justifyContent={"center"}
          gap={"40px"}
          maxWidth={{ lg: "1000px", md: "800px", sm: "100%", xs: "100%" }}
          width="100%"
          margin={"0 auto"}
        >
          <Box
            display={"flex"}
            flexDirection={"column"}
            justifyContent={"space-between"}
            alignItems={"start"}
            gap={"20px"}
            width="100%"
          >
            <Typography
              variant="h4"
              color="primary.main"
              fontWeight={600}
              textAlign={"left"}
              sx={{
                fontSize: { lg: "36px", md: "30px", sm: "25px", xs: "30px" },
                textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
              }}
            >
              {header}
            </Typography>
            <Typography
              variant="body1"
              color="text.primary"
              fontWeight={500}
              textAlign={"justify"}
              sx={{ fontSize: "16px" }}
            >
              {body}
            </Typography>
          </Box>
          <Box>
            <img
              style={{
                maxWidth: "400px",
                width: "100%",
                height: "auto",
                objectFit: "cover",
              }}
              src={webeliveImage}
            />
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            marginTop: "20px",
          }}
        >
          <Box
            sx={{
              borderTop: "6px solid #fedb03",
              borderBottom: "1px solid #fedb03",
              margin: "auto",
              width: "100%",
              height: "12px",
            }}
          />
        </Box>
        <Box
          sx={{
            width: "100%",
            height: "100%",
            aspectRatio: "16/9",
            marginBottom: "50px",
          }}
        >
          <iframe
            width="100%"
            height="100%"
            src={video}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            style={{ marginTop: "70px" }}
          />
        </Box>
      </Box>
    </PartContainer>
  );
};

export default WeBelive;
