import { MenuItem, TextField, type TextFieldProps } from "@mui/material";
import { Controller, type Control } from "react-hook-form";

type Props = {
  name: string;
  label: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- shared by every form
  control: Control<any>;
  options: { value: string; label: string }[];
} & Omit<TextFieldProps, "name" | "select">;

// MUI select bound to react-hook-form (same look as TextFieldForm)
const SelectFieldForm = ({ name, label, control, options, ...rest }: Props) => (
  <Controller
    name={name}
    control={control}
    render={({ field, fieldState }) => (
      <TextField
        {...field}
        select
        fullWidth
        label={label}
        error={!!fieldState.error}
        helperText={fieldState.error?.message}
        variant="filled"
        {...rest}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
    )}
  />
);

export default SelectFieldForm;
