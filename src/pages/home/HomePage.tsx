import { Box } from "@mui/material";
import Summery from "./Summery";
import background from "../../assets/header/Next-Engineers-Background.avif";

const HomePage = () => {
  console.log("backgroundNext called with color:", background);

  return (
    <Box
      sx={{
        height: "100%",
        width: "100%",
      }}
    >
      <Summery backgroundType="primary" />
    </Box>
  );
};

export default HomePage;
