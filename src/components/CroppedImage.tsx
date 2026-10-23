import { Box, type SxProps, type Theme } from "@mui/material";

// Share (0–1) of the source image to cut off on each side
export type Crop = { top: number; right: number; bottom: number; left: number };

type Props = {
  src: string;
  alt: string;
  crop?: Crop;
  // Source image width / height; needed to size the box when cropping
  sourceAspectRatio?: number;
  // Sizing for the visible part (width, maxWidth, margins...)
  sx?: SxProps<Theme>;
};

// Shows only part of an image, without editing the file. The box takes the size
// of the visible part, so transparent padding in the image doesn't add any margin.
const CroppedImage = ({ src, alt, crop, sourceAspectRatio = 1, sx }: Props) => {
  if (!crop) {
    return (
      <Box sx={sx}>
        <Box
          component="img"
          src={src}
          alt={alt}
          sx={{ display: "block", width: "100%", height: "auto" }}
        />
      </Box>
    );
  }

  const visibleWidth = 1 - crop.left - crop.right;
  const visibleHeight = 1 - crop.top - crop.bottom;

  return (
    <Box
      sx={[
        {
          position: "relative",
          overflow: "hidden",
          aspectRatio: `${(visibleWidth * sourceAspectRatio) / visibleHeight}`,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {/* Scaled up so the visible part fills the box, then shifted by the cropped edges */}
      <Box
        component="img"
        src={src}
        alt={alt}
        sx={{
          position: "absolute",
          display: "block",
          width: `${100 / visibleWidth}%`,
          height: "auto",
          left: `${(-crop.left / visibleWidth) * 100}%`,
          top: `${(-crop.top / visibleHeight) * 100}%`,
        }}
      />
    </Box>
  );
};

export default CroppedImage;
