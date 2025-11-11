import { TextField, type TextFieldProps } from "@mui/material";
import React from "react";
import { Controller, type Control } from "react-hook-form";

type Props = {
  name: string;
  label: string;
  control: Control<any>;
} & TextFieldProps;

const TextFieldForm = ({ label, name, control }: Props) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        return (
          <TextField
            {...field}
            fullWidth
            label={label}
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
            variant="filled"
            InputProps={{
              disableUnderline: true,
            }}
            sx={{ bgcolor: "rgba(255,255,255,0.5)" }}
          />
        );
      }}
    />
  );
};

export default TextFieldForm;
