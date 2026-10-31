import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import type { WorkshopImages, WorkshopType } from "../../types/general";
import WorkShopHeader from "./WorkShopHeader";
import WorkShopBody from "./WorkShopBody";
import images from "../../assets/images";
import ContactUsPage from "../home/contact-us/ContactUsPage";
import { useSite } from "../../sites/useSite";

const Workshop = () => {
  const { t } = useTranslation("workshop");
  const workshopTitle = t("workshopTitle");
  const allWorkshops = t("workshops", { returnObjects: true }) as WorkshopType[];
  // A franchise shows only the workshops it offers; country/global show all
  const site = useSite();
  const offered = new Set(site.workshops.map((offering) => offering.itemKey));
  const workshops = Array.isArray(allWorkshops)
    ? allWorkshops.filter(
        (workshop) => site.level !== "franchise" || offered.has(workshop.logo),
      )
    : [];
  const workshopDescription = t("workshopDescription");
  const workshopvideo = t("workshopvideo");
  const workshopImages = images.workshop as WorkshopImages;

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <WorkShopHeader
        workshopTitle={workshopTitle}
        workshopDescription={workshopDescription}
        workshopvideo={workshopvideo}
      />
      <WorkShopBody workshops={workshops} workshopImages={workshopImages} />
      <ContactUsPage />
    </Box>
  );
};

export default Workshop;
