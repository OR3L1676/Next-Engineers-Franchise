import { Box, Typography } from "@mui/material";
import React from "react";
import PartContainer from "../../components/PartContainer";
import { useTranslation } from "react-i18next";
import type { WorkshopImages, WorkshopType } from "../../types/general";
import WorkShopHeader from "./WorkShopHeader";
import WorkShopBody from "./WorkShopBody";
import images from "../../assets/images";

const Workshop = () => {
  const { t } = useTranslation("workshop");
  const workshopTitle = t("workshopTitle");
  const workshops = t("workshops", { returnObjects: true }) as WorkshopType[];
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
        gap: "30px",
      }}
    >
      <WorkShopHeader
        workshopTitle={workshopTitle}
        workshopDescription={workshopDescription}
        workshopvideo={workshopvideo}
      />
      <WorkShopBody workshops={workshops} workshopImages={workshopImages} />
    </Box>
  );
};

export default Workshop;
