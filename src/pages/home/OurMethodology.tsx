import PartContainer from "../../components/PartContainer";
import { Box, Typography } from "@mui/material";
import Card from "../../components/Card";
import { useOurMethodologyQuery } from "../../api/home-page";

const OurMethodology = () => {
  const { data: cardContent, isLoading } = useOurMethodologyQuery();
  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <PartContainer backgroundType="primary">
      <Box
        sx={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          gap: "20px",
        }}
      >
        <Typography
          color="primary.contrastText"
          fontSize={{ lg: "58px", md: "50px", sm: "40px", xs: "32px" }}
          fontWeight={600}
          maxWidth={{ lg: "800px", md: "600px", sm: "400px", xs: "300px" }}
        >
          Our methodology
        </Typography>
        <Typography
          color="primary.contrastText"
          fontSize={{ lg: "16px", md: "15px", sm: "13px", xs: "11px" }}
          fontWeight={500}
          maxWidth={{ lg: "800px", md: "600px", sm: "400px", xs: "300px" }}
        >
          The common ground for all our programs is the teaching methods.
          <br /> our teaching method is based on four principals:
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              lg: "1fr 1fr",
              md: "1fr 1fr",
              sm: "1fr",
              xs: "1fr",
            },
            justifyContent: "center",
            alignItems: "center",
            gap: "40px",
            marginTop: "20px",
          }}
        >
          {cardContent?.map((content, index) => (
            <Card
              key={index}
              img={content.img}
              content={content}
              color={content.color}
            />
          ))}
        </Box>
      </Box>
    </PartContainer>
  );
};

export default OurMethodology;
