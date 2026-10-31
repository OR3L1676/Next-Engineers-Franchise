import { TextField, type TextFieldProps } from "@mui/material";
import { Controller, type Control } from "react-hook-form";

type Props = {
  name: string;
  label: string;
  control: Control<any>;
} & TextFieldProps;

const TextFieldForm = ({ label, name, control, ...rest }: Props) => {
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
            slotProps={{
              input: {
                disableUnderline: true,
              },
            }}
            {...rest}
          />
        );
      }}
    />
  );
};

export default TextFieldForm;
