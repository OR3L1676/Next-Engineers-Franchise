import { Avatar, Box, Card, CardContent, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useLocalize } from "../../sites/useLocalize";
import { useSite } from "../../sites/useSite";
import PartContainer from "../PartContainer";
import SectionHeading from "./SectionHeading";

// "Meet the team": the franchisee / country manager first, then the team
const TeamSection = () => {
  const { t } = useTranslation("sections");
  const { level, sections } = useSite();
  const localize = useLocalize();

  if (sections.team.length === 0) return null;

  return (
    <PartContainer backgroundType="primary">
      <SectionHeading
        light
        title={t(level === "country" ? "team.countryTitle" : "team.title")}
      />
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 3,
          maxWidth: 1200,
          mx: "auto",
        }}
      >
        {sections.team.map((member) => (
          <Card
            key={member.id}
            sx={{
              width: { xs: "100%", sm: 300 },
              borderRadius: 3,
              textAlign: "center",
              border: member.isLead ? 3 : 0,
              borderColor: "nextColors.yellow",
            }}
          >
            <CardContent sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
              <Avatar
                src={member.photoUrl ?? undefined}
                alt={member.name}
                sx={{ width: 120, height: 120, mb: 1, fontSize: "2.5rem" }}
              >
                {member.name.charAt(0)}
              </Avatar>
              <Typography variant="h6" fontWeight={700}>
                {member.name}
              </Typography>
              <Typography color="primary.main" fontWeight={600} fontSize="0.95rem">
                {localize(member.role)}
              </Typography>
              <Typography color="text.secondary" fontSize="0.95rem">
                {localize(member.bio)}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </PartContainer>
  );
};

export default TeamSection;
