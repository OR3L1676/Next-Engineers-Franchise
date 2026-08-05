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
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="h2"
            sx={{
              fontSize: {
                lg: "h1.fontSize",
                md: "h2.fontSize",
                sm: "h4.fontSize",
                xs: "h4.fontSize",
              },
              fontWeight: 700,
              color: "nextColors.yellow",
              mb: 2,
              textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
            }}
          >
            {header}
          </Typography>
          <Box
            sx={{
              height: "8px",
              width: "60%",
              background: (theme) => ` ${theme.palette.nextColors.green}`,
              borderRadius: "40px",
              margin: "0 auto",
              boxShadow: "1px 1px 3px rgba(0,0,0,0.4)",
            }}
          />
        </Box>

        <Typography
          variant="h5"
          sx={{
            fontSize: { md: "h5.fontSize", xs: "h6.fontSize" },
            color: "primary.contrastText",
            fontWeight: 600,
            maxWidth: { lg: "800px", md: "700px", sm: "90%" },
            lineHeight: 1.7,
            textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
          }}
        >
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
              <Box
                key={index}
                sx={{
                  transition:
                    "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: (theme) =>
                      `0 10px 20px ${theme.palette.action.hover}`,
                  },
                }}
              >
                <Card
                  img={cardImages[content.img]}
                  content={content}
                  color={content.color}
                />
              </Box>
            ))}
        </Box>
      </Box>
    </PartContainer>
  );
};

export default OurMethodology;
