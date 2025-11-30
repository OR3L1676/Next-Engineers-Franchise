import { Box } from "@mui/material";
import type { WorkshopImages, WorkshopType } from "../../types/general";
import WorkShopSection from "./WorkShopSection";

type Props = {
  workshops: WorkshopType[];
  workshopImages: WorkshopImages;
};
const WorkShopBody = ({ workshops, workshopImages }: Props) => {
  return (
    <Box
      sx={{
        width: "100%",
      }}
    >
      {workshops &&
        workshops?.length > 0 &&
        workshops.map((item, index) => (
          <WorkShopSection
            key={index}
            workshop={item}
            workshopImages={workshopImages}
            index={index}
          />
        ))}
    </Box>
  );
};

export default WorkShopBody;
