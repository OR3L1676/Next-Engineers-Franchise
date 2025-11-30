import { Box } from "@mui/material";
import React from "react";

type Props = { videoUrl: string };

const VideoCustom = ({ videoUrl }: Props) => {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        maxWidth: "1000px",
        margin: "0 auto",

        paddingTop: {
          xs: "56.25%",
          sm: "56.25%",
          md: "50%", // reduce height on large screens
          lg: "37%", // even smaller on extra-large screens
        },
        maxHeight: "600px",
      }}
    >
      <iframe
        src={videoUrl}
        title="Workshop Video"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          border: 0,
        }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </Box>
  );
};

export default VideoCustom;
