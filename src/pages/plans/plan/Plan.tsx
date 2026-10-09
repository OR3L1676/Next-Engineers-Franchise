import { Box, useMediaQuery, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import type { PlanType } from "../../../types/general";
import { useIsLTR } from "../../../hooks/useIsLTR";
import { useInView } from "../../../hooks/useInView";
import { useElementHeight } from "../../../hooks/useElementHeight";
import { OVERLAY_Z_INDEX, PLAN_CONFIG } from "./planConfig";
import { getPlanAssets } from "./planAssets";
import PlanTitle from "./PlanTitle";
import PlanDescription from "./PlanDescription";
import PlanMobileDescription from "./PlanMobileDescription";

const Plan = ({
  programHeader,
  progrmHeaderDes1,
  progrmHeaderDes2,
  programImage,
  programLogo,
  programDes,
  colorPDes,
}: PlanType) => {
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("md"));
  const { i18n } = useTranslation("plans");
  const { isLTR } = useIsLTR();

  const [titleCardRef, titleCardInView] = useInView<HTMLDivElement>({
    threshold: 0.1,
    once: true,
  });
  const [descriptionRef, descriptionHeight] =
    useElementHeight<HTMLDivElement>();

  const config = PLAN_CONFIG[programLogo];
  const {
    backgroundImage,
    logo,
    model: { modelSrc, modelName },
  } = getPlanAssets(i18n.language, programImage, programLogo);
  const modelWidth = modelName === "carouselModel" ? "400px" : "520px";

  // On desktop the section fades in once the title card scrolls into view
  const isVisible = titleCardInView || !isLargeScreen;

  // Plans with shiftTitle push the title card sideways by `px`
  const titleOffset = (px: number) =>
    config.shiftTitle ? `${isLTR ? "-" : ""}${px}px` : 0;

  return (
    <Box>
      <Box
        sx={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundRepeat: "no-repeat",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          position: "relative",
          // Leave room for the description box hanging below the image
          marginBottom: isLargeScreen ? `${descriptionHeight}px` : 0,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(50px)",
          transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
          willChange: "opacity, transform",
          ...config.background,
        }}
      >
        <Box
          sx={{
            pt: { xs: "10px", md: "50px" },
            px: { xs: 1.3, md: 3 },
            width: { xs: "54%", md: config.shiftTitle ? "600px" : "750px" },
            maxWidth: "100%",
            marginRight: { md: titleOffset(700), xs: titleOffset(200) },
          }}
        >
          {isLargeScreen ? (
            // Glass title card with the logo overlapping its edge
            <Box
              ref={titleCardRef}
              sx={{
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                background: "rgba(255,255,255,0.3)",
                p: isLTR ? "10px 20px 10px 0px" : "10px 0px 10px 20px",
                borderRadius: "20px",
                boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.35)",
                position: "relative",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box
                  component="img"
                  src={logo}
                  alt={programHeader}
                  sx={{
                    position: "absolute",
                    right: isLTR ? -60 : "auto",
                    left: isLTR ? "auto" : -60,
                    objectFit: "fill",
                    width: "100%",
                    maxWidth: "250px",
                    height: "auto",
                    zIndex: OVERLAY_Z_INDEX,
                  }}
                />
                <PlanTitle
                  variant="desktop"
                  header={programHeader}
                  line1={progrmHeaderDes1}
                  line2={progrmHeaderDes2}
                  isLTR={isLTR}
                  sx={{ width: "100%", pl: isLTR ? 0 : 20, pr: isLTR ? 20 : 0 }}
                />
              </Box>
            </Box>
          ) : (
            // Mobile: logo only; it's positioned per plan over the image
            <Box
              component="img"
              src={logo}
              alt={programHeader}
              sx={{
                position: "absolute",
                ...config.logo,
                objectFit: "fill",
                width: "100%",
                height: "auto",
                zIndex: OVERLAY_Z_INDEX,
              }}
            />
          )}
        </Box>

        {isLargeScreen && (
          <PlanDescription
            ref={descriptionRef}
            text={programDes}
            color={colorPDes}
            height={descriptionHeight}
          />
        )}
        {isLargeScreen && modelSrc && (
          <Box
            component="img"
            src={modelSrc}
            alt={modelName}
            sx={{
              position: "absolute",
              left: "5%",
              bottom: "2%",
              objectFit: "fill",
              width: "100%",
              maxWidth: modelWidth,
              height: "auto",
              zIndex: OVERLAY_Z_INDEX,
            }}
          />
        )}
      </Box>

      {!isLargeScreen && (
        <>
          <PlanTitle
            variant="mobile"
            header={programHeader}
            line1={progrmHeaderDes1}
            line2={progrmHeaderDes2}
            isLTR={isLTR}
            sx={{ bgcolor: "white", width: "100%", px: 3, pt: 2, pb: 1 }}
          />
          <PlanMobileDescription
            text={programDes}
            color={colorPDes}
            isLTR={isLTR}
          />
        </>
      )}
    </Box>
  );
};

export default Plan;
