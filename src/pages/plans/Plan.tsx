import {
  Box,
  Typography,
  useMediaQuery,
  useTheme,
  Stack,
  Button,
} from "@mui/material";
import images from "../../assets/images";
import { type PlanType } from "../../types/general";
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
  const { t } = useTranslation("plans");

  const programSource = images.plans;

  const { isLTR } = useIsLTR();

  const backgroundImage =
    programSource.backgrounds[
      programImage as keyof typeof programSource.backgrounds
    ];
  const logo =
    programSource.logos[programLogo as keyof typeof programSource.logos];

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
            pt: "50px",
            px: { xs: 1.5, md: 3 },
            width: { xs: "90%", md: "750px" },
            maxWidth: "100%",
          }}
        >
          {/* White container with program name */}

          <Box
            ref={planRef}
            sx={{
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              background: "rgba(255,255,255,0.3)",
              p: "30px 30px 30px 0px",
              borderRadius: "20px",
              boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.35)",
            }}
          >
            <Stack
              direction="row"
              justifyContent="flex-end"
              sx={{ pr: isLargeScreen ? 5 : 0, position: "relative" }}
            >
              {/* Logo - absolutely positioned like in Chakra */}
              <Box
                component="img"
                src={logo}
                alt="לוגו התוכנית"
                sx={{
                  position: "absolute",
                  left: isLargeScreen ? "20px" : "10px",
                  top: isLargeScreen ? "-40px" : "-20px",
                  height: isLargeScreen ? "250px" : "100px",
                  width: "auto",
                  zIndex: 770,
                }}
              />

              <Stack
                alignItems="flex-end"
                sx={{ width: "100%", pl: isLargeScreen ? 8 : 6 }}
              >
                <Typography
                  variant={isLargeScreen ? "h3" : "h5"}
                  sx={{
                    fontSize: isLargeScreen ? "41px" : "1.5rem",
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
                    fontSize: { xs: "0.875rem", md: "1.125rem" },
                    direction: "rtl",
                    mt: 1,
                  }}
                >
                  {progrmHeaderDes1}
                  <br />
                  {progrmHeaderDes2}
                </Typography>
              </Stack>
            </Stack>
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
                direction: isLTR ? "ltr" : "rtl",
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
            fontSize: "12px",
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
              direction: isLTR ? "ltr" : "rtl",
              textAlign: isLTR ? "left" : "right",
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
