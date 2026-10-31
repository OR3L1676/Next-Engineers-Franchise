import { Box } from "@mui/material";
import PartnersSection from "../../components/sections/PartnersSection";
import StorySection from "../../components/sections/StorySection";
import TeamSection from "../../components/sections/TeamSection";
import { useLocalize } from "../../sites/useLocalize";
import { useSite } from "../../sites/useSite";
import ContactUsPage from "../home/contact-us/ContactUsPage";
import Interview from "../home/Interview";
import OurMethodology from "../home/OurMethodology";
import WeBelive from "../home/WeBelive";
import BrandAbout from "./BrandAbout";

// About, per level:
//  global    → the brand story + the full methodology
//  country   → the country's story, team and partners
//  franchise → "About Next Engineers" + "About Next Engineers {{city}}"
const AboutUs = () => {
  const { level, sections } = useSite();
  const localize = useLocalize();
  // A country without its own story still gets the brand text
  const countryHasStory = !!localize(sections.texts.story);

  return (
    <Box sx={{ width: "100%" }}>
      {level === "global" && (
        <>
          <BrandAbout />
          <Interview />
          <OurMethodology />
          <WeBelive />
        </>
      )}
      {level === "country" && (
        <>
          {!countryHasStory && <BrandAbout />}
          <StorySection />
          <TeamSection />
          <PartnersSection />
        </>
      )}
      {level === "franchise" && (
        <>
          <BrandAbout />
          <StorySection />
          <TeamSection />
        </>
      )}
      <Box sx={{ bgcolor: "white" }}>
        <ContactUsPage />
      </Box>
    </Box>
  );
};

export default AboutUs;
