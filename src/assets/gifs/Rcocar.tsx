import { Box, type BoxProps } from "@mui/material";

const Rococar = (props: BoxProps) => {
  return (
    <Box
      component="img"
      loading="lazy"
      srcSet="https://static.wixstatic.com/media/03355b_dd3170975fab48a1b190c9a903616ce7~mv2.gif 1x, https://static.wixstatic.com/media/03355b_dd3170975fab48a1b190c9a903616ce7~mv2.gif 2x"
      src="https://static.wixstatic.com/media/03355b_dd3170975fab48a1b190c9a903616ce7~mv2.gif"
      alt="car gif for rococar"
      {...props}
      sx={{
        objectFit: "cover",
        width: "100%",
        height: "196px", // Default height
        ...props.sx,
      }}
    />
  );
};

export default Rococar;
