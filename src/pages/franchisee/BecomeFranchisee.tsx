import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import PartContainer from "../../components/PartContainer";
import SectionHeading from "../../components/sections/SectionHeading";
import FormShell from "../../forms/FormShell";
import FranchiseInquiryForm from "../../forms/FranchiseInquiryForm";

type Step = { title: string; text: string };
type Faq = { q: string; a: string };

const FORM_ID = "franchise-form";

const list = (value: unknown) => (Array.isArray(value) ? value : []);

// Bullet list with check marks (why / what you get)
const CheckList = ({ title, items }: { title: string; items: string[] }) => (
  <Paper elevation={2} sx={{ p: { xs: 3, md: 4 }, borderRadius: 3, height: "100%" }}>
    <Typography variant="h5" component="h3" color="primary.main" sx={{ mb: 2 }}>
      {title}
    </Typography>
    <Stack spacing={1.5}>
      {items.map((item) => (
        <Stack key={item} direction="row" spacing={1.5} alignItems="flex-start">
          <CheckCircleIcon sx={{ color: "nextColors.green", mt: "2px" }} />
          <Typography sx={{ fontSize: "1.05rem" }}>{item}</Typography>
        </Stack>
      ))}
    </Stack>
  </Paper>
);

// /become-a-franchisee (global) and /:country/become-a-franchisee (country).
// No financial figures; the form goes to the country team (or HQ) + HQ.
const BecomeFranchisee = () => {
  const { t } = useTranslation("franchisee");
  const why = list(t("why.items", { returnObjects: true })) as string[];
  const support = list(t("support.items", { returnObjects: true })) as string[];
  const steps = list(t("steps.items", { returnObjects: true })) as Step[];
  const faq = list(t("faq.items", { returnObjects: true })) as Faq[];

  const scrollToForm = () =>
    document.getElementById(FORM_ID)?.scrollIntoView({ behavior: "smooth" });

  return (
    <Box sx={{ width: "100%" }}>
      <PartContainer backgroundType="primary" padding="0">
        <Box
          sx={{
            maxWidth: 900,
            mx: "auto",
            textAlign: "center",
            px: 3,
            py: { xs: 7, md: 10 },
          }}
        >
          <Typography
            variant="h2"
            component="h1"
            sx={{ color: "white", textShadow: "1px 1px 3px rgba(0,0,0,0.4)", mb: 2 }}
          >
            {t("hero.title")}
          </Typography>
          <Typography
            sx={{
              color: "white",
              fontSize: { xs: "1.1rem", md: "1.3rem" },
              textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
              mb: 4,
            }}
          >
            {t("hero.subtitle")}
          </Typography>
          <Button variant="contained" color="secondary" size="large" onClick={scrollToForm}>
            {t("form.title")}
          </Button>
        </Box>
      </PartContainer>

      <Box sx={{ maxWidth: 1100, mx: "auto", px: 2, py: { xs: 5, md: 8 } }}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <CheckList title={t("why.title")} items={why} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <CheckList title={t("support.title")} items={support} />
          </Grid>
        </Grid>
      </Box>

      <PartContainer backgroundType="secondary">
        <Box sx={{ maxWidth: 1100, mx: "auto" }}>
          <SectionHeading title={t("steps.title")} />
          <Grid container spacing={3}>
            {steps.map((step, index) => (
              <Grid key={step.title} size={{ xs: 12, sm: 6, md: 3 }}>
                <Paper sx={{ p: 3, borderRadius: 3, height: "100%", textAlign: "center" }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      bgcolor: "secondary.main",
                      color: "white",
                      fontWeight: 700,
                      fontSize: "1.4rem",
                      display: "grid",
                      placeItems: "center",
                      mx: "auto",
                      mb: 2,
                    }}
                  >
                    {index + 1}
                  </Box>
                  <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
                    {step.title}
                  </Typography>
                  <Typography color="text.secondary">{step.text}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>
      </PartContainer>

      <Box sx={{ maxWidth: 800, mx: "auto", px: 2, py: { xs: 5, md: 8 } }}>
        <SectionHeading title={t("faq.title")} />
        {faq.map((item) => (
          <Accordion key={item.q} disableGutters sx={{ mb: 1, borderRadius: 2, "&:before": { display: "none" } }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography sx={{ fontWeight: 600 }}>{item.q}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography color="text.secondary">{item.a}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>

      <PartContainer backgroundType="primary">
        <Box id={FORM_ID} sx={{ display: "flex", justifyContent: "center", scrollMarginTop: "110px" }}>
          <FormShell title={t("form.title")} subtitle={t("form.subtitle")}>
            <FranchiseInquiryForm />
          </FormShell>
        </Box>
      </PartContainer>
    </Box>
  );
};

export default BecomeFranchisee;
