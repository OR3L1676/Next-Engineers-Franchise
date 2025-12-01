import { Box, CardContent, CardMedia, Typography } from "@mui/material";
import MuiCard from "@mui/material/Card";

type Content = { title: string; description: string };
type Props = {
  img: string;
  content: Content;
  color?: string;
};

const Card = ({ img, content, color = "#37AEEF" }: Props) => {
  const boxShadow =
    "box-shadow: rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px;";
  return (
    <Box>
      <MuiCard
        sx={{
          maxWidth: 500,
          height: 540,
          backgroundColor: color,
          boxShadow,
        }}
      >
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
    </Box>
  );
};

export default Card;
