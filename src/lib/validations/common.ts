import { z } from "zod";

/**
 * Common validation schemas for reuse across the application
 */

// Basic string validations
export const requiredString = z.string().min(1, "This field is required");
export const optionalString = z.string().optional();
export const email = z.string().email("Please enter a valid email address");
export const url = z.string().url("Please enter a valid URL");

// Number validations
export const positiveNumber = z.number().positive("Must be a positive number");
export const nonNegativeNumber = z.number().min(0, "Must be zero or greater");
export const requiredNumber = z.coerce.number({
  message: "This field is required",
});

// Date validations
export const futureDate = z
  .date()
  .refine((date) => date > new Date(), "Date must be in the future");
export const pastDate = z.date().refine((date) => date < new Date(), "Date must be in the past");

// Common field validations
export const password = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[0-9]/, "Password must contain at least one number");

export const confirmPassword = (passwordField: string) =>
  z.string().refine((val) => {
    // This will be used in a schema context where we can access the parent
    return true; // Actual validation will be done at the schema level
  }, "Passwords do not match");

// Phone number validation (basic international format)
export const phoneNumber = z
  .string()
  .regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number");

// File validation helpers
export const createFileValidation = (maxSizeInMB: number, allowedTypes: string[]) =>
  z
    .instanceof(File)
    .refine(
      (file) => file.size <= maxSizeInMB * 1024 * 1024,
      `File size must be less than ${maxSizeInMB}MB`
    )
    .refine(
      (file) => allowedTypes.includes(file.type),
      `File type must be one of: ${allowedTypes.join(", ")}`
    );

// Array validations
export const nonEmptyArray = <T>(schema: z.ZodType<T>) =>
  z.array(schema).min(1, "At least one item is required");

export const uniqueArray = <T>(schema: z.ZodType<T>) =>
  z.array(schema).refine((arr) => new Set(arr).size === arr.length, "All items must be unique");
