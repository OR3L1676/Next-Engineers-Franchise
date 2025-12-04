import {
  Box,
  Typography,
  useMediaQuery,
  useTheme,
  Stack,
  Button,
} from "@mui/material";
import images from "../../assets/images";
import type { PlanType } from "../../types/general";
import { useState } from "react";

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

  const programSource = images.plans;
  console.log(programImage, programLogo, programSource);

  const backgroundImage =
    programSource.backgrounds[
      programImage as keyof typeof programSource.backgrounds
    ];
  const logo =
    programSource.logos[programLogo as keyof typeof programSource.logos];
  console.log({ backgroundImage });
  console.log({ logo });

  const [textOverflow, setTextOverflow] = useState(true);

  return (
    <>
      <Box
        sx={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          width: "100%",
          minHeight: { xs: "300px", sm: "400px", md: "90vh" },
          maxHeight: "1000px",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          position: "relative",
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
            sx={{
              background: "rgba(255,255,255,0.8)",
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
              bottom: 0,
              width: "100%",
              zIndex: 1,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                bgcolor: colorPDes,
                p: { md: 2, lg: 3 },
                width: { sm: "70%", md: "60%" },
                color: colorPDes === "#FEDB03" ? "black" : "white",
                fontSize: "17px",
                borderRadius: "8px 8px 0 0",
                whiteSpace: "pre-line",
                direction: "rtl",
                textAlign: "justify",
                lineHeight: 1.2,
              }}
            >
              {programDes}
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
            direction: "rtl",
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
            }}
          >
            {programDes}
          </Typography>
          <Button
            onClick={() => setTextOverflow((prev) => !prev)}
            variant="contained"
            sx={{ zIndex: 770, mt: 2, backgroundColor: "gray" }}
          >
            {textOverflow ? "הצג יותר" : "הצג פחות"}
          </Button>
        </Box>
      )}
    </>
  );
};

export default Plan;
