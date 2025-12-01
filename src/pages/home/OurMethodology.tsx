import PartContainer from "../../components/PartContainer";
import { Box, Typography } from "@mui/material";
import Card from "../../components/Card";
import { useTranslation } from "react-i18next";
import images from "../../assets/images";

const OurMethodology = () => {
  // const { data: cardContent, isLoading } = useOurMethodologyQuery();
  const { t } = useTranslation("home");
  // const homePage = useContext(HomePageContext);
  // const OurMethodology = homePage?.data.OurMethodology;
  const header = t("OurMethodology.header");
  const body = t("OurMethodology.body");
  const cardImages = images.homePage.ourMethodology;
  type CardImageKey = keyof typeof cardImages;
  const cards = t("OurMethodology.cards", { returnObjects: true }) as {
    title: string;
    description: string;
    img: CardImageKey;
    color: string;
  }[];
  // if (isLoading) {
  //   return <div>Loading...</div>;
  // }
  return (
    <PartContainer backgroundType="primary">
      <Box
        sx={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          gap: "20px",
        }}
      >
        <Typography
          color="primary.contrastText"
          fontSize={{ lg: "58px", md: "50px", sm: "40px", xs: "32px" }}
          fontWeight={600}
          maxWidth={{ lg: "800px", md: "600px", sm: "400px", xs: "300px" }}
        >
          {header}
        </Typography>
        <Typography
          color="primary.contrastText"
          fontSize={{ lg: "24px", md: "22px", sm: "20px", xs: "18px" }}
          fontWeight={600}
          maxWidth={{ lg: "800px", md: "600px", sm: "400px", xs: "300px" }}
          whiteSpace={"pre-line"}
          lineHeight={1}
        >
          {/* The common ground for all our programs is the teaching methods.
          <br /> our teaching method is based on four principals: */}
          {body}
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              lg: "1fr 1fr",
              md: "1fr 1fr",
              sm: "1fr",
              xs: "1fr",
            },
            justifyContent: "center",
            alignItems: "center",
            gap: "40px",
            marginTop: "20px",
          }}
        >
          {Array.isArray(cards) &&
            cards?.map((content, index) => (
              <Card
                key={index}
                img={cardImages[content.img]}
                content={content}
                color={content.color}
              />
            ))}
        </Box>
      </Box>
    </PartContainer>
  );
};

export default OurMethodology;
