import { Box, Typography } from "@mui/material";
import PartContainer from "../../components/PartContainer";
import movingModel from "../../assets/homepage/moving_model.gif";
import { HomePageContext } from "../../context/homePageContext";
import { useContext } from "react";

const Interview = () => {
  const homePage = useContext(HomePageContext);
  const Summery = homePage?.data.Summery;
  const texts: string[] = [
    "Metoda noastră unică de predare le permite copiilor să învețe cu plăcere și să își dezvolte abilitățile. În programele noastre, copiii studiază concepte fundamentale din fizică, inginerie și matematică (STEAM), precum și multe alte domenii importante și interesante. Le oferim elevilor noștri o oportunitate unică de a aplica principiile educației STEAM într-un mod practic și creativ.",
    "Elevii noștri proiectează, construiesc și experimentează cu structuri și mecanisme diverse, ceea ce le permite să exploreze soluționarea problemelor din viața reală și să își dezvolte gândirea critică. Această abordare practică nu doar că îmbunătățește cunoștințele academice, ci și stimulează creativitatea, munca în echipă și abilitățile de comunicare.",
    "",
    "Educația STEAM îi inspiră pe elevi să devină învățăcei entuziaști și motivați și îi pregătește pentru provocările unei lumi tot mai influențate de tehnologie.",
    "",
    "Suntem prezenți în sute de centre educaționale, inclusiv centre comunitare, școli și programe after-school. Programele noastre sunt destinate elevilor cu vârste cuprinse între 4 și 12 ani.",
  ];
  return (
    <PartContainer backgroundType="secondary">
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            lg: "minmax(400px, 1fr) 700px",
            md: "minmax(400px, 1fr) 400px",
            sm: "1fr",
            xs: "1fr",
          },
        }}
      >
        <Box
          sx={{
            width: { lg: "650px", md: "500px", sm: "100%", xs: "100%" },
            display: "flex",
            justifyContent: "center",
          }}
        >
          <img
            style={{
              width: "100%",
              height: "auto",
              objectFit: "cover",
            }}
            src={movingModel}
          />
        </Box>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "40px",
          }}
        >
          <Typography
            color="primary.main"
            fontSize={{ lg: "29px", md: "25px", sm: "20px", xs: "15px" }}
            fontWeight={600}
            marginLeft={"10px"}
            maxWidth={{ lg: "460px", md: "400px", sm: "350px", xs: "400px" }}
          >
            Îmbunătățiți cunoștințele și abilitățile de învățare ale copiilor
            dumneavoastră cu programele "Inginerii generației viitoare
          </Typography>
          <Box>
            {texts.map((text) => (
              <Typography
                color="textPrimary"
                fontSize={{ lg: "16px", md: "15px", sm: "13px", xs: "11px" }}
                fontWeight={300}
                fontFamily={"Arial, Helvetica, sans-serif"}
                maxWidth={{
                  lg: "510px",
                  md: "460px",
                  sm: "410px",
                  xs: "360px",
                }}
                margin={0}
                key={text}
              >
                {text}
              </Typography>
            ))}
          </Box>
        </Box>
      </Box>
    </PartContainer>
  );
};

export default Interview;
