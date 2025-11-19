import { CardActions, CardContent, CardMedia, Typography } from "@mui/material";
import MuiCard from "@mui/material/Card";

import React from "react";
type Content = { title: string; description: string };
type Props = {
  img: string;
  content: Content;
  color?: string;
};

const Card = ({ img, content, color = "#37AEEF" }: Props) => {
  return (
    <MuiCard sx={{ maxWidth: 402, height: 590, backgroundColor: color }}>
      <CardMedia
        component="img"
        image={img}
        alt="Paella dish"
        sx={{
          width: "100%",
          height: 330,
          objectFit: "cover",
          display: "block",
          margin: "0 auto",
        }}
      />
      <CardContent>
        <Typography
          color={color === "#FEDB03" ? "#4682B4" : "primary.contrastText"}
          gutterBottom
          variant="h5"
          fontWeight={"bold"}
          textAlign="left"
        >
          {content.title}
        </Typography>
        <Typography
          color={color === "#FEDB03" ? "#4682B4" : "primary.contrastText"}
          textAlign="left"
          fontSize={{ lg: "14px", md: "13px", sm: "12px", xs: "11px" }}
        >
          {content.description}
        </Typography>
      </CardContent>
    </MuiCard>
  );
};

export default Card;
