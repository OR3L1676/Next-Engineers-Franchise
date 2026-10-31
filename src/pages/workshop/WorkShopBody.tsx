import { Box } from "@mui/material";
import LocalOfferingBar from "../../components/sections/LocalOfferingBar";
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
          <Box key={item.logo}>
            <WorkShopSection
              workshop={item}
              workshopImages={workshopImages}
              index={index}
            />
            {/* Local days/dates + Book (franchise) or where it's offered */}
            <LocalOfferingBar type="workshop" itemKey={item.logo} />
          </Box>
        ))}
    </Box>
  );
};

export default WorkShopBody;
