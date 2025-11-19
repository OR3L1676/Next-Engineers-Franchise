import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
import Plan from "./Plan";

import PartContainer from "../../components/PartContainer";
import { usePlansPageQuery } from "../../api/plans";
import { Languages } from "../../types/general";
import ContactUsPage from "../home/contact-us/ContactUsPage";

const PlansPage = () => {
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("md"));
  const { data: PlansPage } = usePlansPageQuery({ lang: Languages.RON });
  if (!PlansPage) {
    return <div>Loading...</div>;
  }
  const plans = PlansPage.plans;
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
            התוכניות שלנו
          </Typography>

          <Typography
            sx={{
              maxWidth: "1000px",
              fontSize: isLargeScreen ? "1.25rem" : "1rem",
              color: "white",
              textAlign: "justify",
            }}
          >
            התכניות החינוכיות שלנו נבנו בהתאם לאוכלוסיות יעד שונות. השיעורים
            שלנו מבוססים על שבוע, במשך 10 חודשים בשנה. התכניות בנויות כך שהן
            מאפשרות לילדים להמשיך לתכנית המשך, לאחר שסיימו את התכנית הבסיסית.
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
