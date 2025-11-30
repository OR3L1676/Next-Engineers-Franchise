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
  console.log(workshopImages.logos);
  console.log(workshop.logo);
  console.log(workshopImages.logos[workshop.logo]);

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
            order: {
              xs: 1,
              sm: 1,
              md: isEven ? 1 : 2,
              lg: isEven ? 1 : 2,
            },
          }}
        >
          <img
            style={{
              maxWidth: "200px",
              height: "auto",
            }}
            src={workshopImages.logos[workshop.logo]}
            alt="next engineers workshop logo"
          />
          <Typography variant="h2" color="primary.main" textAlign="center">
            {workshop.title}
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ marginTop: "10px" }}
          >
            {workshop.description}
          </Typography>
        </Box>

        {/* IMAGE BLOCK */}
        <Box
          sx={{
            order: {
              xs: 2,
              sm: 2,
              md: isEven ? 2 : 1,
              lg: isEven ? 2 : 1,
            },
          }}
        >
          <img
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
            src={workshopImages.images[workshop.image]}
          />
        </Box>
      </Box>
    </PartContainer>
  );
};

export default WorkShopSection;
