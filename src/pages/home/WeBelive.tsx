import { Box, Typography } from "@mui/material";
import PartContainer from "../../components/PartContainer";
import webeliveImage from "../../assets/homepage/we-belive/kids_with_models.avif";
import { useTranslation } from "react-i18next";

const WeBelive = () => {
  const { t } = useTranslation("home");
  const header = t("WeBelive.header");
  const body = t("WeBelive.body");
  const image = t("WeBelive.image");
  const video = t("WeBelive.video");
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
          width={{ lg: "1000px", md: "800px", sm: "100%", xs: "100%" }}
          margin={"0 auto"}
        >
          <Box
            display={"flex"}
            flexDirection={"column"}
            justifyContent={"space-between"}
            alignItems={"start"}
            gap={"20px"}
            width={"50%"}
          >
            <Typography
              color="primary.main"
              fontSize={{ lg: "36px", md: "30px", sm: "25px", xs: "20px" }}
              fontWeight={600}
              textAlign={"left"}
            >
              Credem într-o învățare <br />
              experimentală, plăcută și <br />
              provocatoare
            </Typography>
            <Typography
              color="text.primary"
              fontSize={{ lg: "16px", md: "15px", sm: "13px", xs: "11px" }}
              fontWeight={500}
              textAlign={"left"}
            >
              Credem în învățarea prin experimentare – un proces care dezvoltă
              în copii pasiunea pentru cunoaștere, îmbogățește experiența de
              învățare și le stimulează creativitatea, gândirea critică și
              capacitatea de a învăța autonom. Particularitatea programului
              nostru constă în faptul că reușește să „atingă” fiecare elev,
              valorificând dorința naturală a copiilor de a se juca, construi și
              crea, transformând acest impuls într-un instrument de integrare a
              conținuturilor educaționale și a abilităților de gândire.
            </Typography>
          </Box>
          <Box>
            <img
              style={{
                width: "400px",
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
            width: "94%",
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
        <iframe
          width="94%"
          height="530"
          src="https://www.youtube.com/embed/Z-CiJWCAUP8"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          style={{ marginTop: "70px" }}
        />
      </Box>
    </PartContainer>
  );
};

export default WeBelive;
