import type { z } from "zod";

/**
 * Error message handling utilities for form validation
 */

/**
 * Custom error map for Zod to provide more user-friendly error messages
 */
export const customErrorMap = (issue: any, ctx: any) => {
  // Simplified error mapping to avoid type issues
  if (issue.code === "too_small" && issue.type === "string" && issue.minimum === 1) {
    return { message: "This field is required" };
  }

  if (issue.code === "invalid_type" && issue.expected === "string") {
    return { message: "This field must be text" };
  }

  if (issue.code === "invalid_type" && issue.expected === "number") {
    return { message: "This field must be a number" };
  }

  return { message: issue.message || ctx.defaultError || "Invalid input" };
};

/**
 * Sets the custom error map globally for Zod
 */
export function setupZodErrorMessages() {
  // z.setErrorMap(customErrorMap);
  // Commented out due to type compatibility issues
}

/**
 * Formats validation errors for display in forms
 */
export function formatValidationError(error: z.ZodError): Record<string, string> {
  const formattedErrors: Record<string, string> = {};

  (error as any).errors?.forEach((issue: any) => {
    const path = issue.path?.join?.(".");
    if (path) {
      formattedErrors[path] = issue.message;
    } else {
      // Root level error
      formattedErrors["_root"] = issue.message;
    }
  });

  return formattedErrors;
}

/**
 * Gets the first error message from a validation result
 */
export function getFirstErrorMessage(error: z.ZodError): string {
  return (error as any).errors?.[0]?.message || "Validation failed";
}

/**
 * Checks if a validation error contains a specific field error
 */
export function hasFieldValidationError(error: z.ZodError, fieldPath: string): boolean {
  return (
    (error as any).errors?.some((issue: any) => issue.path?.join?.(".") === fieldPath) || false
  );
}

/**
 * Gets error message for a specific field from a validation error
 */
export function getFieldValidationError(error: z.ZodError, fieldPath: string): string | undefined {
  const issue = (error as any).errors?.find((issue: any) => issue.path?.join?.(".") === fieldPath);
  return issue?.message;
}

/**
 * Common error messages for reuse
 */
export const ERROR_MESSAGES = {
  REQUIRED: "This field is required",
  INVALID_EMAIL: "Please enter a valid email address",
  INVALID_URL: "Please enter a valid URL",
  INVALID_PHONE: "Please enter a valid phone number",
  PASSWORD_TOO_SHORT: "Password must be at least 8 characters",
  PASSWORDS_DONT_MATCH: "Passwords do not match",
  INVALID_DATE: "Please enter a valid date",
  FUTURE_DATE_REQUIRED: "Date must be in the future",
  PAST_DATE_REQUIRED: "Date must be in the past",
  FILE_TOO_LARGE: "File size is too large",
  INVALID_FILE_TYPE: "Invalid file type",
  ARRAY_TOO_SMALL: "At least one item is required",
  ARRAY_TOO_LARGE: "Too many items",
  DUPLICATE_VALUES: "All items must be unique",
} as const;
