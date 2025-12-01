import { Typography } from "@mui/material";
import PartContainer from "../../components/PartContainer";
import VideoCustom from "../../components/VideoCustom";

type Props = {
  workshopTitle: string;
  workshopDescription: string;
  workshopvideo: string;
};

const WorkShopHeader = ({
  workshopTitle,
  workshopDescription,
  workshopvideo,
}: Props) => {
  return (
    <PartContainer
      width="100%"
      backgroundType="primary"
      padding="0"
      paddingBottom="30px"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
    >
      <Typography
        variant="h1"
        sx={{
          textAlign: "center",
          color: "white",
          fontSize: { lg: "58px", md: "58px", sm: "48px", xs: "40px" },
          padding: "40px 0",
          fontWeight: 700,
        }}
      >
        {workshopTitle}
      </Typography>
      <Typography
        sx={{
          maxWidth: "1000px",
          fontSize: { lg: "16px", md: "15px", sm: "14px", xs: "13px" },
          color: "white",
          textAlign: "center",
          padding: "0 0 20px 0",
          margin: "0 auto",
        }}
      >
        {workshopDescription}
      </Typography>
      <VideoCustom videoUrl={workshopvideo} />
    </PartContainer>
  );
};

export default WorkShopHeader;
