import { Button, Stack, TextField } from "@mui/material";
import React, { useEffect } from "react";

type Props = {
  onChange?: (value: number) => void;
};

const NumberSpinner = ({ onChange }: Props) => {
  const [value, setValue] = React.useState(1);

  useEffect(() => {
    onChange?.(value);
  }, [value]);

  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <Button
        sx={{ fontSize: "2rem", maxWidth: "30px", color: "black" }}
        variant="text"
        onClick={() => setValue((v) => Math.max(0, v - 1))}
      >
        -
      </Button>
      <TextField
        type="number"
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        sx={{
          width: 80,
          "& input": {
            textAlign: "center",
          },
          "& input[type=number]": {
            MozAppearance: "textfield",
          },
          "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button":
            {
              WebkitAppearance: "none",
              margin: 0,
            },
        }}
      />
      <Button
        sx={{ fontSize: "2rem", maxWidth: "30px", color: "black" }}
        variant="text"
        onClick={() => setValue((v) => v + 1)}
      >
        +
      </Button>
    </Stack>
  );
};

export default NumberSpinner;
