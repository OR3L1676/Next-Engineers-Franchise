import { Box, Typography, useTheme } from "@mui/material";
import React from "react";
import { backgroundNext } from "../../tools/backgroundNext";

interface Props {
  backgroundType?: "primary" | "secondary";
}

const Summery = ({ backgroundType = "primary" }: Props) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
        ...backgroundNext(backgroundType),
      }}
    >
      <Typography
        fontSize={{ lg: "58px", md: "50px", sm: "40px", xs: "32px" }}
        color="primary.contrastText"
        textAlign="left"
        fontWeight={600}
        marginBottom="20px"
        maxWidth={{ lg: "800px", md: "700px", sm: "550px", xs: "450px" }}
      >
        Învățare STEAM pentru copii
      </Typography>
      <Typography
        fontSize={{ lg: "16px", md: "16px", sm: "14px", xs: "12px" }}
        color="primary.contrastText"
        textAlign="left"
        fontWeight={500}
        maxWidth={{ lg: "850px", md: "750px", sm: "600px", xs: "500px" }}
      >
        În ultimii ani, domeniile științifice au primit o atenție tot mai mare
        în industria educației, iar abordarea STEAM, care integrează învățarea
        multidisciplinară în disciplinele științifice, este una dintre cele mai
        de succes în acest domeniu. Programele educaționale bazate pe metoda
        STEAM le permit elevilor să-și dezvolte abilitățile necesare pentru a
        reuși într-o lume tehnologică în continuă evoluție. Mulți părinți sunt
        interesați de aceste programe pentru copiii lor, înțelegând importanța
        ingineriei, tehnologiei și științelor. Noi, la Next Engineers Ltd,
        credem că aceste programe încurajează o atitudine pozitivă față de
        învățare prin joc și distracție, contribuind astfel la succesul copiilor
        și în viitor.
      </Typography>
    </Box>
  );
};

export default Summery;
