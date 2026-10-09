import {
  Box,
  Typography,
  useMediaQuery,
  useTheme,
  Stack,
  Button,
  type Breakpoint,
  type CSSProperties,
} from "@mui/material";
import images from "../../assets/images";
import { Languages, type PlanType } from "../../types/general";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useIsLTR } from "../../hooks/useIsLTR";

// A value, or a per-breakpoint map of values (MUI sx responsive syntax)
type Responsive<T> = T | Partial<Record<Breakpoint, T>>;

// Every MUI CSS property, each one accepting a responsive value
type ResponsiveCSS = {
  [K in keyof CSSProperties]?: Responsive<CSSProperties[K]>;
};

type PlanStyles = {
  background: ResponsiveCSS;
  logo: ResponsiveCSS;
};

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
  const logoContainerMargin =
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

  const getPlanStyles = (): PlanStyles => {
    const baseStyles: Record<PlanType["programLogo"], PlanStyles> = {
      mamageniusLogo: {
        background: {
          backgroundPosition: { lg: "center", md: "-900px", xs: "-120px" },
          minHeight: { xs: "250px", sm: "400px", md: "80vh" },
          backgroundSize: { lg: "cover", md: "cover", xs: "cover" },
        },
        logo: { top: "15%", left: "4%", maxWidth: "200px" },
      },
      crazyInventorsLogo: {
        background: {
          backgroundPosition: { lg: "center", md: "-400px", xs: "center" },
          backgroundSize: { lg: "cover", md: "bottom", xs: "600px" },
          backgroundPositionY: { lg: "bottom", md: "center", xs: "bottom" },
          minHeight: { xs: "250px", sm: "400px", md: "95vh" },
        },
        logo: {
          top: "1%",
          left: "50%",
          maxWidth: "100px",
          transform: "translateX(-50%)",
        },
      },
      inventorsSquaredLogo: {
        background: {
          backgroundSize: { lg: "cover", md: "cover", xs: "cover" },
          backgroundPosition: { lg: "center", md: "-400px", xs: "right" },
          minHeight: { xs: "250px", sm: "400px", md: "107vh" },
        },
        logo: {
          top: "15%",
          left: "35%",
          maxWidth: "200px",
          transform: "translateX(-50%)",
        },
      },
      robologieLogo: {
        background: {
          backgroundPosition: { lg: "center", md: "-500px", xs: "-50px" },
          backgroundPositionY: { lg: "top", md: "top", xs: "center" },
          backgroundSize: { lg: "cover", md: "cover", xs: "cover" },
          minHeight: { xs: "250px", sm: "400px", md: "95vh" },
        },
        logo: {
          top: "2%",
          left: "30%",
          maxWidth: "200px",
          transform: "translateX(-50%)",
        },
      },
      firstGradesLogo: {
        background: {
          backgroundPosition: { lg: "center", md: "-300px", xs: "right" },
          backgroundPositionY: { lg: "bottom", md: "bottom", xs: "center" },
          backgroundSize: { lg: "cover", md: "cover", xs: "130%" },
          minHeight: { xs: "220px", sm: "400px", md: "90vh" },
        },
        logo: {
          top: "15%",
          left: "15%",
          maxWidth: "120px",
          transform: "translateX(-50%)",
        },
      },
      secondGradesLogo: {
        background: {
          backgroundPosition: { lg: "center", md: "-400px", xs: "center" },
          backgroundSize: { lg: "cover", md: "cover", xs: "cover" },
          minHeight: { xs: "350px", sm: "400px", md: "107vh" },
          backgroundPositionY: { lg: "center", md: "center", xs: "bottom" },
        },
        logo: {
          top: "1%",
          left: "46%",
          maxWidth: "150px",
          transform: "translateX(-50%)",
        },
      },
    };

    return baseStyles[programLogo];
  };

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
    <Box>
      <Box
        sx={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          width: "100%",
          minHeight: { xs: "250px", sm: "400px", md: "107vh" },
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          position: "relative",
          marginBottom: isLargeScreen ? `${boxRect?.height}px` : 0,
          opacity: inView || !isLargeScreen ? 1 : 0,
          transform:
            inView || !isLargeScreen ? "translateY(0)" : "translateY(50px)",
          transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
          willChange: "opacity, transform",
          ...getPlanStyles().background,
        }}
      >
        <Box
          sx={{
            pt: { xs: "10px", md: "50px" },
            px: { xs: 1.3, md: 3 },
            width: { xs: "54%", md: logoContainerMargin ? "600px" : "750px" },
            maxWidth: "100%",
            marginRight: {
              md: isLTR
                ? logoContainerMargin
                  ? "-700px"
                  : 0
                : logoContainerMargin
                  ? "700px"
                  : 0,
              xs: isLTR
                ? logoContainerMargin
                  ? "-200px"
                  : 0
                : logoContainerMargin
                  ? "200px"
                  : 0,
            },
          }}
        >
          {/* White container with program name */}
          {isLargeScreen && (
            <Box
              ref={planRef}
              sx={{
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                background: "rgba(255,255,255,0.3)",
                p: isLTR
                  ? { md: "10px 20px 10px 0px", xs: "10px 0px 10px 20px" }
                  : { md: "10px 0px 10px 20px", xs: "10px 0px 10px 0px" },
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
                  alt="לוגו התוכנית"
                  sx={{
                    position: "absolute",
                    right: isLTR ? { md: -60, sm: -10, xs: -10 } : "auto",
                    left: isLTR ? "auto" : { md: -60, sm: -10, xs: -10 },
                    objectFit: "fill",
                    width: "100%",
                    maxWidth: isLargeScreen ? "250px" : "80px",
                    height: "auto",
                    zIndex: 770,
                  }}
                />
                {/* Stack for large screens */}
                {isLargeScreen && (
                  <Stack
                    alignItems={isLTR ? "flex-end" : "flex-start"}
                    sx={{
                      width: "100%",
                      pl: !isLTR ? (isLargeScreen ? 20 : 20) : 0,
                      pr: isLTR ? (isLargeScreen ? 20 : 20) : 0,
                    }}
                  >
                    <Typography
                      variant="h4"
                      sx={{
                        color: "#3AB9FF",
                        textAlign: isLTR ? "right" : "left",
                        width: "100%",
                        textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
                      }}
                    >
                      {programHeader}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        textAlign: isLTR ? "right" : "left",
                        width: "100%",
                        mt: 1,
                      }}
                    >
                      {progrmHeaderDes1}
                      <br />
                      {progrmHeaderDes2}
                    </Typography>
                  </Stack>
                )}
              </Box>
            </Box>
          )}
          {!isLargeScreen && (
            <Box
              component="img"
              src={logo}
              alt="לוגו התוכנית"
              sx={{
                position: "absolute",
                ...getPlanStyles().logo,
                objectFit: "fill",
                width: "100%",
                height: "auto",
                zIndex: 770,
              }}
            />
          )}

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
        <>
          {/* Moved Stack for mobile */}
          <Stack
            alignItems={isLTR ? "flex-end" : "flex-start"}
            sx={{
              bgcolor: "white",
              width: "100%",
              px: 3, // Align with mobile description box padding
              pt: 2, // Add some top padding
              pb: 1, // Add some bottom padding
            }}
          >
            <Typography
              variant="h5" // Use h5 for small screen
              sx={{
                fontSize: "1.25rem", // Specific override for mobile
                fontWeight: 700, // Override h5's 600 to 700 (bold)
                color: "#3AB9FF", // Specific color
                textAlign: isLTR ? "right" : "left",
                width: "100%",
                textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
              }}
            >
              {programHeader}
            </Typography>

            <Typography
              variant="body2" // Use body2
              sx={{
                textAlign: isLTR ? "right" : "left",
                width: "100%",
                fontSize: "1rem", // Specific override for mobile
                mt: 1,
              }}
            >
              {progrmHeaderDes1}
              <br />
              {progrmHeaderDes2}
            </Typography>
          </Stack>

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
                fontSize: "1rem",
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
        </>
      )}
    </Box>
  );
};

export default Plan;
