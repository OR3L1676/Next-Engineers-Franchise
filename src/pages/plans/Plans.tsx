import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
import Plan from "./Plan";

import PartContainer from "../../components/PartContainer";
import { usePlansPageQuery } from "../../api/plans";
import { Languages } from "../../types/general";
import ContactUsPage from "../home/contact-us/ContactUsPage";

const PlansPage = () => {
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("md"));
  const { data: PlansPage } = usePlansPageQuery({ lang: Languages.RO });
  if (!PlansPage) {
    return <div>Loading...</div>;
  }
  console.log({ PlansPage });

  const plans = PlansPage.plans;
  const header = PlansPage.header;
  const body = PlansPage.body;
  return (
    <>
      <PartContainer backgroundType="primary" padding="0">
        <Box dir="rtl" sx={{ width: "100%", padding: "20px 270px" }}>
          <Typography
            sx={{
              fontSize: isLargeScreen ? "50px" : "40px",
              color: "white",
              mb: "20px",
              textAlign: "center",
              fontWeight: 700,
            }}
          >
            {header}
          </Typography>

          <Typography
            sx={{
              maxWidth: "1000px",
              fontSize: isLargeScreen ? "1.25rem" : "1rem",
              color: "white",
              textAlign: "justify",
            }}
          >
            {body}
          </Typography>
        </Box>

        {plans.map((plan, index) => (
          <Plan key={index} {...plan} />
        ))}

        <ContactUsPage />
      </PartContainer>
    </>
  );
};

export default PlansPage;
