"use client";

import { setupZodErrorMessages, validateFormWithSchema, zodValidator } from "@/lib/validations";
import { Alert, Box, Button, CircularProgress, Paper, Stack, Typography } from "@mui/material";
import { FormApi, useForm } from "@tanstack/react-form";
import React from "react";
import { z } from "zod";

// Setup Zod error messages globally
setupZodErrorMessages();

interface FormProps<T> {
  schema?: z.ZodType<T>;
  defaultValues?: Partial<T>;
  onSubmit: (data: T) => Promise<void> | void;
  children: (form: any) => React.ReactNode;
  title?: string;
  description?: string;
  submitLabel?: string;
  resetLabel?: string;
  showReset?: boolean;
  loading?: boolean;
  error?: string | null;
  success?: string | null;
  disabled?: boolean;
  variant?: "outlined" | "elevation" | "none";
}

export function Form<T = any>({
  schema,
  defaultValues,
  onSubmit,
  children,
  title,
  description,
  submitLabel = "Submit",
  resetLabel = "Reset",
  showReset = false,
  loading = false,
  error,
  success,
  disabled = false,
  variant = "outlined",
}: FormProps<T>) {
  const form = useForm({
    defaultValues: defaultValues as any,
    ...(schema && {
      validators: {
        onSubmit: ({ value }: any) => {
          const result = validateFormWithSchema(schema, value);
          if (!result.success) {
            return result.errors;
          }
          return undefined;
        },
      },
    }),
    onSubmit: async ({ value }: any) => {
      await onSubmit(value);
    },
  });

  const handleReset = () => {
    form.reset();
  };

  const isSubmitting = form.state.isSubmitting || loading;
  const canSubmit = form.state.canSubmit && !disabled && !isSubmitting;

  const formContent = (
    <Box
      component="form"
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
    >
      {title && (
        <Typography variant="h5" component="h2" gutterBottom>
          {title}
        </Typography>
      )}

      {description && (
        <Typography variant="body2" color="text.secondary" paragraph>
          {description}
        </Typography>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      <Box sx={{ mb: 3 }}>{children(form)}</Box>

      <Stack direction="row" spacing={2} justifyContent="flex-end">
        {showReset && (
          <Button type="button" variant="outlined" onClick={handleReset} disabled={isSubmitting}>
            {resetLabel}
          </Button>
        )}

        <Button
          type="submit"
          variant="contained"
          disabled={!canSubmit}
          startIcon={isSubmitting ? <CircularProgress size={20} /> : undefined}
        >
          {isSubmitting ? "Submitting..." : submitLabel}
        </Button>
      </Stack>
    </Box>
  );

  if (variant === "none") {
    return formContent;
  }

  return (
    <Paper variant={variant} sx={{ p: 3, maxWidth: 600, mx: "auto" }}>
      {formContent}
    </Paper>
  );
}
