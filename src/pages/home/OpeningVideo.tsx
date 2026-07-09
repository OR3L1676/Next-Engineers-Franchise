import { Box } from "@mui/material";

const OpeningVideo = () => {
  const video =
    "https://video.wixstatic.com/video/03355b_f6bcd12ab7f341878bb0d21b0e0bfbec/1080p/mp4/file.mp4";
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <video
        src={video}
        title="YouTube video player"
        autoPlay
        muted
        loop
        controls={false}
        style={{ maxWidth: "100%", aspectRatio: "16/9" }}
      />
    </Box>
  );
};

export default OpeningVideo;
