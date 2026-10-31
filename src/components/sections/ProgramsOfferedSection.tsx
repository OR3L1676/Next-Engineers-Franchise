import { Box, Button, Card, CardContent, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { useCatalog } from "../../catalog/useCatalog";
import { useSite, useSitePath } from "../../sites/useSite";
import PartContainer from "../PartContainer";
import OfferingGroups from "./OfferingGroups";
import RegisterButton from "./RegisterButton";
import SectionHeading from "./SectionHeading";

// Franchise home: the programs offered here, each with its groups and Register
const ProgramsOfferedSection = () => {
  const { t } = useTranslation("sections");
  const { programs } = useSite();
  const catalog = useCatalog();
  const sitePath = useSitePath();

  if (programs.length === 0) return null;

  return (
    <PartContainer backgroundType="secondary">
      <SectionHeading title={t("programs.title")} subtitle={t("programs.subtitle")} />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "1fr 1fr 1fr" },
          gap: 3,
          maxWidth: 1200,
          mx: "auto",
        }}
      >
        {programs.map((offering) => {
          const item = catalog.find(offering.itemKey);
          return (
            <Card key={offering.itemKey} sx={{ display: "flex", flexDirection: "column", borderRadius: 3 }}>
              {item?.logo && (
                <Box
                  component="img"
                  src={item.logo}
                  alt={item.title}
                  sx={{ height: 120, objectFit: "contain", mt: 2 }}
                />
              )}
              <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: 1.5 }}>
                <Box>
                  <Typography variant="h6" color="primary.main" fontWeight={700}>
                    {item?.title ?? offering.itemKey}
                  </Typography>
                  {item?.subtitle && (
                    <Typography color="text.secondary" fontSize="0.95rem">
                      {item.subtitle}
                    </Typography>
                  )}
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                  <OfferingGroups offering={offering} />
                </Box>
                <RegisterButton offering={offering} kind="program" fullWidth />
              </CardContent>
            </Card>
          );
        })}
      </Box>
      <Stack alignItems="center" sx={{ mt: 4 }}>
        <Button component={Link} to={sitePath("progress")} variant="outlined">
          {t("programs.seeAll")}
        </Button>
      </Stack>
    </PartContainer>
  );
};

export default ProgramsOfferedSection;
