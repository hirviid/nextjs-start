"use client";

import { getFieldError, hasFieldError, zodValidator } from "@/lib/validations";
import { TextField, TextFieldProps } from "@mui/material";
import { useField } from "@tanstack/react-form";
import React from "react";
import { z } from "zod";

interface FormDatePickerProps
  extends Omit<TextFieldProps, "name" | "value" | "onChange" | "error" | "type"> {
  name: string;
  form: any; // FormApi type
  validator?: z.ZodType<any>;
  label: string;
  dateType?: "date" | "datetime-local" | "time";
}

export function FormDatePicker({
  name,
  form,
  validator,
  label,
  dateType = "date",
  ...textFieldProps
}: FormDatePickerProps) {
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

  // Convert Date to string for input value
  const formatDateForInput = (date: Date | string | null | undefined): string => {
    if (!date) return "";

    const dateObj = date instanceof Date ? date : new Date(date);

    if (Number.isNaN(dateObj.getTime())) return "";

    switch (dateType) {
      case "date":
        return dateObj.toISOString().split("T")[0] || "";
      case "datetime-local":
        return dateObj.toISOString().slice(0, 16) || "";
      case "time":
        return dateObj.toTimeString().slice(0, 5) || "";
      default:
        return dateObj.toISOString().split("T")[0] || "";
    }
  };

  // Convert string to Date for field value
  const parseInputValue = (value: string): Date | null => {
    if (!value) return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  };

  return (
    <TextField
      {...textFieldProps}
      type={dateType}
      name={field.name}
      value={formatDateForInput(field.state.value as Date | string | null | undefined)}
      onChange={(e) => {
        const parsedDate = parseInputValue(e.target.value);
        field.handleChange(parsedDate);
      }}
      onBlur={field.handleBlur}
      error={hasError}
      helperText={errorMessage || textFieldProps.helperText}
      label={label}
      fullWidth
      margin="normal"
      InputLabelProps={{
        shrink: true,
      }}
    />
  );
}
