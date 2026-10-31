import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
import Plan from "./plan/Plan";
import PartContainer from "../../components/PartContainer";
import { type PlanType } from "../../types/general";
import ContactUsPage from "../home/contact-us/ContactUsPage";
import { useTranslation } from "react-i18next";
import LocalOfferingBar from "../../components/sections/LocalOfferingBar";
import { useSite } from "../../sites/useSite";

const PlansPage = () => {
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("md"));

  // const { data: PlansPage } = usePlansPageQuery();
  // const plans = PlansPage.plans;
  // const header = PlansPage.header;
  // const body = PlansPage.body;
  // if (!PlansPage) {
  //   return <div>Loading...</div>;
  // }

  const { t } = useTranslation("plans");
  const header = t("header");
  const body = t("body");
  const plans = (t("plans", { returnObjects: true }) as PlanType[]) || [];

  // A franchise shows only the programs it offers; country/global show all
  const site = useSite();
  const offered = new Set(site.programs.map((offering) => offering.itemKey));
  const visiblePlans = Array.isArray(plans)
    ? plans.filter(
        (plan) => site.level !== "franchise" || offered.has(plan.programLogo),
      )
    : [];

  return (
    <>
      <PartContainer backgroundType="primary" padding="0" height={"100%"}>
        <Box
          sx={{
            width: "100%",
            padding: {
              lg: "20px 270px",
              md: "20px 30px",
              sm: "20px 30px",
              xs: "20px 30px",
            },
          }}
        >
          <Typography
            sx={{
              fontSize: isLargeScreen ? "50px" : "40px",
              color: "white",
              mb: "20px",
              textAlign: "center",
              fontWeight: 700,
              textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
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
              margin: "0 auto",
              textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
            }}
          >
            {body}
          </Typography>
        </Box>

        {visiblePlans.map((plan) => (
          <Box key={plan.programLogo}>
            <Plan {...plan} />
            <LocalOfferingBar type="program" itemKey={plan.programLogo} />
          </Box>
        ))}

        <ContactUsPage />
      </PartContainer>
    </>
  );
};

export default PlansPage;
