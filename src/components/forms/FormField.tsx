"use client";

import { getFieldError, hasFieldError, zodValidator } from "@/lib/validations";
import { TextField, TextFieldProps } from "@mui/material";
import { useField } from "@tanstack/react-form";
import React from "react";
import { z } from "zod";

interface FormFieldProps extends Omit<TextFieldProps, "name" | "value" | "onChange" | "error"> {
  name: string;
  form: any; // FormApi type
  validator?: z.ZodType<any>;
  label: string;
  placeholder?: string;
}

export function FormField({
  name,
  form,
  validator,
  label,
  placeholder,
  ...textFieldProps
}: FormFieldProps) {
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

  const textFieldPropsWithDefaults = {
    ...textFieldProps,
    name: field.name,
    value: field.state.value || "",
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      field.handleChange(e.target.value),
    onBlur: field.handleBlur,
    error: hasError,
    helperText: errorMessage || textFieldProps.helperText,
    label,
    ...(placeholder && { placeholder }),
    fullWidth: true,
    margin: "normal" as const,
  };

  return <TextField {...textFieldPropsWithDefaults} />;
}
