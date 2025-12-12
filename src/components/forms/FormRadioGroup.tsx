"use client";

import { getFieldError, hasFieldError, zodValidator } from "@/lib/validations";
import {
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Radio,
  RadioGroup,
  RadioGroupProps,
} from "@mui/material";
import { useField } from "@tanstack/react-form";
import React from "react";
import { z } from "zod";

interface RadioOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

interface FormRadioGroupProps extends Omit<RadioGroupProps, "name" | "value" | "onChange"> {
  name: string;
  form: any; // FormApi type
  validator?: z.ZodType<any>;
  label: string;
  options: RadioOption[];
}

export function FormRadioGroup({
  name,
  form,
  validator,
  label,
  options,
  ...radioGroupProps
}: FormRadioGroupProps) {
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
      <FormLabel component="legend">{label}</FormLabel>
      <RadioGroup
        {...radioGroupProps}
        name={field.name}
        value={field.state.value || ""}
        onChange={(e) => field.handleChange(e.target.value)}
        onBlur={field.handleBlur}
      >
        {options.map((option) => (
          <FormControlLabel
            key={option.value}
            value={option.value}
            control={<Radio />}
            label={option.label}
            {...(option.disabled !== undefined && { disabled: option.disabled })}
          />
        ))}
      </RadioGroup>
      {errorMessage && <FormHelperText>{errorMessage}</FormHelperText>}
    </FormControl>
  );
}
