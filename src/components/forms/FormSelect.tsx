"use client";

import { getFieldError, hasFieldError, zodValidator } from "@/lib/validations";
import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  SelectProps,
} from "@mui/material";
import { useField } from "@tanstack/react-form";
import React from "react";
import { z } from "zod";

interface SelectOption {
  value: string | number;
  label: string;
}

interface FormSelectProps extends Omit<SelectProps, "name" | "value" | "onChange" | "error"> {
  name: string;
  form: any; // FormApi type
  validator?: z.ZodType<any>;
  label: string;
  options: SelectOption[];
  placeholder?: string;
}

export function FormSelect({
  name,
  form,
  validator,
  label,
  options,
  placeholder,
  ...selectProps
}: FormSelectProps) {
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
    <FormControl fullWidth margin="normal" error={hasError}>
      <InputLabel id={`${name}-label`}>{label}</InputLabel>
      <Select
        {...selectProps}
        labelId={`${name}-label`}
        name={field.name}
        value={field.state.value || ""}
        onChange={(e) => field.handleChange(e.target.value)}
        onBlur={field.handleBlur}
        label={label}
        displayEmpty={!!placeholder}
      >
        {placeholder && (
          <MenuItem value="" disabled>
            {placeholder}
          </MenuItem>
        )}
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
      {errorMessage && <FormHelperText>{errorMessage}</FormHelperText>}
    </FormControl>
  );
}
