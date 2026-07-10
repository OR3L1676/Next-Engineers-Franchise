import { Box, Typography } from "@mui/material";
import PartContainer from "../../components/PartContainer";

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
          padding: { lg: "40px 0", md: "35px 0", sm: "30px 0", xs: "25px 0" },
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
          textAlign: "justify",
          padding: {
            lg: "0 0 20px 0",
            md: "0 0 18px 0",
            sm: "0 15px 16px 15px",
            xs: "0 10px 14px 10px",
          },
          margin: "0 auto",
        }}
      >
        {workshopDescription}
      </Typography>
      <Box
        sx={{
          aspectRatio: "16/9",
          width: { md: "60%", xs: "100%" },
          margin: "0 auto",
        }}
      >
        <iframe
          src={workshopvideo}
          style={{
            width: "100%",
            height: "auto",
            aspectRatio: "16/9",
            border: 0,
          }}
        />
      </Box>
      {/* <VideoCustom videoUrl={workshopvideo} /> */}
    </PartContainer>
  );
};

export default WorkShopHeader;
