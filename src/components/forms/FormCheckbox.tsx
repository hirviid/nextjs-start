"use client";

import { getFieldError, hasFieldError, zodValidator } from "@/lib/validations";
import {
  Checkbox,
  CheckboxProps,
  FormControl,
  FormControlLabel,
  FormHelperText,
} from "@mui/material";
import { useField } from "@tanstack/react-form";
import React from "react";
import { z } from "zod";

interface FormCheckboxProps extends Omit<CheckboxProps, "name" | "checked" | "onChange"> {
  name: string;
  form: any; // FormApi type
  validator?: z.ZodType<any>;
  label: string;
}

export function FormCheckbox({
  name,
  form,
  validator,
  label,
  ...checkboxProps
}: FormCheckboxProps) {
  const field = useField({
    form,
    name,
    ...(validator && {
      validators: {
        onChange: zodValidator(validator),
      },
    }),
  });

  const hasError = hasFieldError(field);
  const errorMessage = getFieldError(field);

  return (
    <FormControl error={hasError} margin="normal">
      <FormControlLabel
        control={
          <Checkbox
            {...checkboxProps}
            name={field.name}
            checked={!!field.state.value}
            onChange={(e) => field.handleChange(e.target.checked)}
            onBlur={field.handleBlur}
          />
        }
        label={label}
      />
      {errorMessage && <FormHelperText>{errorMessage}</FormHelperText>}
    </FormControl>
  );
}
