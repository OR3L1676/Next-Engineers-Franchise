import { Box } from "@mui/material";
import Summery from "./Summery";
import Interview from "./Interview";
import OurMethodology from "./OurMethodology";
import WeBelive from "./WeBelive";
import ContactUsPage from "./contact-us/ContactUsPage";
import OpeningVideo from "./OpeningVideo";
// import { useHomePageQuery } from "../../api/home-page";
// import { Languages } from "../../types/general";
// import { HomePageProvider } from "../../context/homePageContext";

const HomePage = () => {
  // const {
  //   data: homePageData,
  //   isLoading,
  //   error,
  // } = useHomePageQuery({
  //   lang: Languages.RO,
  // });

  // if (error) {
  //   return <div>Error loading home page data</div>;
  // }

  // if (isLoading || !homePageData) {
  //   return <div>Loading...</div>;
  // }

  return (
    // <HomePageProvider data={homePageData}>
    <Box
      sx={{
        height: "100%",
        width: "100%",
      }}
    >
      <OpeningVideo />
      <Summery />
      <Interview />
      <OurMethodology />
      <WeBelive />
      <ContactUsPage />
    </Box>
    // </HomePageProvider>
  );
};

export default HomePage;
