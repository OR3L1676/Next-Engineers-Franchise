import { Box, Typography } from "@mui/material";
import type { WorkshopImages, WorkshopType } from "../../types/general";
import PartContainer from "../../components/PartContainer";

type Props = {
  workshopImages: WorkshopImages;
  workshop: WorkshopType;
  index: number;
};

const WorkShopSection = ({ workshop, workshopImages, index }: Props) => {
  const isEven = index % 2 === 0;
  const logoSizer = (workshop: WorkshopType) => {
    switch (workshop.logo) {
      case "steamWorkshopLogo":
        return {
          maxWidth: {
            lg: "257px",
            md: "calc(257px * 0.8)",
            sm: "calc(257px * 0.8)",
            xs: "calc(257px * 0.8)",
          },
          height: "auto",
        };
      case "summerCampWorkshopImg":
        return {
          maxWidth: {
            lg: "257px",
            md: "calc(257px * 0.8)",
            sm: "calc(257px * 0.8)",
            xs: "calc(257px * 0.8)",
          },
          height: "auto",
        };
      case "birthdayWorkshopImg":
        return {
          maxWidth: {
            lg: "307px",
            md: "calc(307px * 0.8)",
            sm: "calc(307px * 0.8)",
            xs: "calc(307px * 0.8)",
          },
          height: "auto",
        };
      case "goldenAgeWorkshopImg":
        return {
          maxWidth: {
            lg: "317px",
            md: "calc(317px * 0.8)",
            sm: "calc(317px * 0.8)",
            xs: "calc(317px * 0.8)",
          },
          height: "auto",
        };
      case "dreamBuildersWorkshopImg":
        return {
          maxWidth: {
            lg: "257px",
            md: "calc(257px * 0.8)",
            sm: "calc(257px * 0.8)",
            xs: "calc(257px * 0.8 )",
          },
          height: "auto",
        };
      case "teamworkWorkshopImg":
        return {
          maxWidth: {
            lg: "317px",
            md: "calc(317px * 0.8)",
            sm: "calc(317px * 0.8)",
            xs: "calc(317px * 0.8)",
          },
          height: "auto",
        };
      default:
        return {
          maxWidth: {
            lg: "257px",
            md: "calc(257px * 0.8)",
            sm: "calc(257px * 0.8)",
            xs: "calc(257px * 0.8)",
          },
          height: "auto",
        };
    }
  };

  const logoStyles = logoSizer(workshop);

  return (
    <PartContainer backgroundType="secondary" padding="0">
      <Box
        sx={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: {
            lg: "1fr 1fr",
            md: "1fr 1fr",
            sm: "1fr",
            xs: "1fr",
          },
          alignItems: "center",
        }}
      >
        {/* TEXT BLOCK */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginX: "auto",
            order: {
              xs: 1,
              sm: 1,
              md: isEven ? 2 : 1,
              lg: isEven ? 2 : 1,
            },
          }}
        >
          <Box
            component="img"
            sx={{
              ...logoStyles,
              margin: "0 auto",
            }}
            src={workshopImages.logos[workshop.logo]}
            alt="next engineers workshop logo"
          />
          <Typography
            variant="h1"
            fontSize="37px"
            fontWeight={600}
            color="primary.main"
          >
            {workshop.title}
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            fontWeight={600}
            paddingX="10px"
            sx={{
              maxWidth: { lg: "601px", md: "501px", sm: "471px", xs: "100%" },
              fontSize: {
                lg: "18px",
                md: "15px",
              },
              marginTop: "10px",
              textAlign: "justify",
            }}
          >
            {workshop.description}
          </Typography>
        </Box>

        {/* IMAGE BLOCK */}
        <Box
          sx={{
            backgroundColor:
              workshop.image === "workshop_steamtheme"
                ? "nextColors.yellow"
                : workshop.image === "workshop_goldenageimage"
                  ? "nextColors.blue"
                  : "transparent",
            order: {
              xs: 2,
              sm: 2,
              md: isEven ? 1 : 2,
              lg: isEven ? 1 : 2,
            },
          }}
        >
          <img
            style={{
              width: "100%",
              height: "90%",
              objectFit: "contain",
            }}
            src={workshopImages.images[workshop.image]}
          />
        </Box>
      </Box>
    </PartContainer>
  );
};

export default WorkShopSection;
