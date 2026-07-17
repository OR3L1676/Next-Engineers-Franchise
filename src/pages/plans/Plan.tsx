import {
  Box,
  Typography,
  useMediaQuery,
  useTheme,
  Stack,
  Button,
} from "@mui/material";
import images from "../../assets/images";
import { Languages, type PlanType } from "../../types/general";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useIsLTR } from "../../hooks/useIsLTR";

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
  const { t, i18n } = useTranslation("plans");

  const lang = i18n.language as Languages;
  const robologieMargin =
    programLogo === "robologieLogo" || programLogo === "firstGradesLogo";

  const programSource = images.plans;

  const { isLTR } = useIsLTR();

  const backgroundImage =
    programSource.backgrounds[
      programImage as keyof typeof programSource.backgrounds
    ];

  const logoLang: keyof typeof programSource.logos =
    lang in programSource.logos
      ? (lang as keyof typeof programSource.logos)
      : "en";

  const LangCamelEndOfText =
    programLogo + logoLang.charAt(0).toUpperCase() + logoLang.slice(1);

  const logo =
    programSource.logos[logoLang][
      LangCamelEndOfText as keyof (typeof programSource.logos)[typeof logoLang]
    ];

  const [textOverflow, setTextOverflow] = useState(true);
  const boxSizeRef = useRef<HTMLDivElement | null>(null);

  const [boxRect, setBoxRect] = useState<DOMRect | null>(null);
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      if (boxSizeRef.current) {
        const newBoxSize = boxSizeRef.current.getBoundingClientRect();
        setBoxRect(newBoxSize);
      }
    });

    if (boxSizeRef.current) {
      observer.observe(boxSizeRef.current);
    }

    return () => {
      if (boxSizeRef.current) {
        observer.unobserve(boxSizeRef.current);
      }
    };
  }, []);

  const planRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 },
    );

    const currentRef = planRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      currentRef && observer.unobserve(currentRef);
    };
  }, []);

  return (
    <>
      <Box
        sx={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          width: "100%",
          minHeight: { xs: "300px", sm: "400px", md: "90vh" },
          maxHeight: "1000px",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          position: "relative",
          marginBottom: isLargeScreen ? `${boxRect?.height}px` : 0,
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(50px)",
          transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
          willChange: "opacity, transform",
        }}
      >
        <Box
          sx={{
            pt: { xs: "10px", md: "50px" },
            px: { xs: 1.3, md: 3 },
            width: { xs: "60%", md: robologieMargin ? "500px" : "750px" },
            maxWidth: "100%",
            marginRight: isLTR
              ? robologieMargin
                ? "-200px"
                : 0
              : robologieMargin
                ? "200px"
                : 0,
          }}
        >
          {/* White container with program name */}

          <Box
            ref={planRef}
            sx={{
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              background: "rgba(255,255,255,0.3)",
              p: "10px 20px 10px 0px",
              borderRadius: "20px",
              boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.35)",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              {/* Logo - absolutely positioned like in Chakra */}
              <Box
                component="img"
                src={logo}
                alt="לוגו התוכנית"
                sx={{
                  objectFit: "fill",
                  width: "100%",
                  maxWidth: isLargeScreen ? "250px" : "80px",
                  height: "auto",
                  zIndex: 770,
                }}
              />

              <Stack
                alignItems="flex-end"
                sx={{
                  width: "100%",
                  // pl: isLargeScreen ? 8 : 6
                }}
              >
                <Typography
                  variant={isLargeScreen ? "h3" : "h5"}
                  sx={{
                    fontSize: isLargeScreen ? "41px" : "1rem",
                    fontWeight: 700,
                    color: "#3AB9FF",
                    textAlign: "right",
                    width: { xs: "100%", md: "75%" },
                    direction: "rtl",
                    textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
                  }}
                >
                  {programHeader}
                </Typography>

                <Typography
                  sx={{
                    textAlign: "right",
                    width: { xs: "100%", md: "60%" },
                    fontSize: { xs: "0.775rem", md: "1.125rem" },
                    direction: "rtl",
                    mt: 1,
                  }}
                >
                  {progrmHeaderDes1}
                  <br />
                  {progrmHeaderDes2}
                </Typography>
              </Stack>
            </Box>
          </Box>
          {/* End white container */}
        </Box>

        {/* Description box - only on large screens, at bottom */}
        {isLargeScreen && (
          <Box
            sx={{
              position: "absolute",
              bottom: isLargeScreen ? `-${boxRect?.height}px` : 0,
              width: "100%",
              zIndex: 1,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              ref={boxSizeRef}
              sx={{
                background: `${colorPDes}`,
                border: "1px solid rgba(255, 255, 255, 0.25)",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
                p: { md: 2, lg: 3 },
                width: { sm: "70%", md: "60%" },
                color: colorPDes === "#FEDB03" ? "black" : "white",
                fontSize: "17px",
                borderRadius: "0 0 12px 12px",
                whiteSpace: "pre-line",
                textAlign: "justify",
                lineHeight: 1.2,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.25), rgba(255,255,255,0))",
                  pointerEvents: "none",
                }}
              />

              <Box
                sx={{
                  position: "relative",
                  textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
                }}
              >
                {programDes}
              </Box>
            </Box>
          </Box>
        )}
      </Box>

      {/* Mobile-only description box */}
      {!isLargeScreen && (
        <Box
          sx={{
            width: "100%",
            bgcolor: colorPDes,
            p: 3,
            color: colorPDes === "#FEDB03" ? "black" : "white",
            whiteSpace: "pre-line",
            direction: isLTR ? "ltr" : "rtl",
            textAlign: "justify",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              maxHeight: textOverflow ? "200px" : "1000px",
              overflow: textOverflow ? "hidden" : "visible",
              textOverflow: "ellipsis",
              transition: "max-height 0.3s ease",
              // direction: isLTR ? "ltr" : "rtl",
              textAlign: "left",
              fontSize: { xs: "13px", md: "16px" },
            }}
          >
            {programDes}
          </Typography>
          <Button
            onClick={() => setTextOverflow((prev) => !prev)}
            variant="contained"
            sx={{ zIndex: 770, mt: 2, backgroundColor: "gray" }}
          >
            {textOverflow ? t("readMore") : t("readLess")}
          </Button>
        </Box>
      )}
    </>
  );
};

export default Plan;
