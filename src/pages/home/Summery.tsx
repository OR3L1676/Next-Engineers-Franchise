import { Box, Typography } from "@mui/material";

import PartContainer from "../../components/PartContainer";
import { useContext } from "react";
import { HomePageContext } from "../../context/homePageContext";

const Summery = () => {
  const homePage = useContext(HomePageContext);
  const Summery = homePage?.data.Summery;
  return (
    <PartContainer backgroundType="primary">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography
          fontSize={{ lg: "58px", md: "50px", sm: "40px", xs: "32px" }}
          color="primary.contrastText"
          textAlign="left"
          fontWeight={600}
          marginBottom="20px"
          maxWidth={{ lg: "800px", md: "700px", sm: "500px", xs: "450px" }}
        >
          {Summery?.header}
        </Typography>
        <Typography
          fontSize={{ lg: "16px", md: "16px", sm: "14px", xs: "12px" }}
          color="primary.contrastText"
          textAlign="left"
          fontWeight={500}
          maxWidth={{ lg: "850px", md: "750px", sm: "600px", xs: "500px" }}
        >
          {Summery?.body}
        </Typography>
      </Box>
    </PartContainer>
  );
};

export default Summery;
