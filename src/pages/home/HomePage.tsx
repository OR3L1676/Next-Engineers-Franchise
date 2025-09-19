import { Box } from "@mui/material";
import Summery from "./Summery";
import background from "../../assets/header/Next-Engineers-Background.avif";
import Interview from "./Interview";

const HomePage = () => {
  console.log("backgroundNext called with color:", background);

  return (
    <Box
      sx={{
        height: "100%",
        width: "100%",
      }}
    >
      <Summery />
      <Interview />
    </Box>
  );
};

export default HomePage;
