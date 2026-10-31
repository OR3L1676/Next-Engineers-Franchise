import { Box } from "@mui/material";
import CitiesSection from "../../components/sections/CitiesSection";
import ContactSection from "../../components/sections/ContactSection";
import EventsSection from "../../components/sections/EventsSection";
import GallerySection from "../../components/sections/GallerySection";
import InstitutionsSection from "../../components/sections/InstitutionsSection";
import LevelHero from "../../components/sections/LevelHero";
import LocationsSection from "../../components/sections/LocationsSection";
import OfferSection from "../../components/sections/OfferSection";
import PartnersSection from "../../components/sections/PartnersSection";
import ProgramsOfferedSection from "../../components/sections/ProgramsOfferedSection";
import StatsSection from "../../components/sections/StatsSection";
import StorySection from "../../components/sections/StorySection";
import TeamSection from "../../components/sections/TeamSection";
import TestimonialsSection from "../../components/sections/TestimonialsSection";
import { FranchiseTeaser, MethodTeaser } from "../../components/sections/Teasers";
import WorldMapSection from "../../components/sections/WorldMapSection";
import { useSite } from "../../sites/useSite";
import ContactUsPage from "./contact-us/ContactUsPage";

// Each level has its own home. Sections without data hide themselves.

// Local parents: register, learn about the franchise, contact it
const FranchiseHome = () => (
  <>
    <LevelHero />
    <ProgramsOfferedSection />
    <StorySection />
    <TeamSection />
    <LocationsSection />
    <EventsSection />
    <TestimonialsSection />
    <GallerySection />
    <PartnersSection />
    <StatsSection />
    <ContactSection />
  </>
);

// Parents choosing a city, institutions, future franchisees
const CountryHome = () => (
  <>
    <LevelHero />
    <CitiesSection />
    <StatsSection />
    <InstitutionsSection />
    <TeamSection />
    <PartnersSection />
    <MethodTeaser />
    <FranchiseTeaser />
    <ContactUsPage />
  </>
);

// Parents finding their city, future franchisees, HQ contact
const GlobalHome = () => (
  <>
    <LevelHero />
    <WorldMapSection />
    <OfferSection />
    <FranchiseTeaser />
    <ContactUsPage />
  </>
);

const HomePage = () => {
  const { level } = useSite();

  return (
    <Box sx={{ height: "100%", width: "100%" }}>
      {level === "franchise" && <FranchiseHome />}
      {level === "country" && <CountryHome />}
      {level === "global" && <GlobalHome />}
    </Box>
  );
};

export default HomePage;
