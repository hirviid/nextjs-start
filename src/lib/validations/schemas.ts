import { z } from "zod";
import {
  confirmPassword,
  email,
  nonEmptyArray,
  password,
  phoneNumber,
  positiveNumber,
  requiredString,
} from "./common";

/**
 * Example schemas demonstrating Zod validation patterns
 */

// User registration schema
export const userRegistrationSchema = z
  .object({
    firstName: requiredString.min(2, "First name must be at least 2 characters"),
    lastName: requiredString.min(2, "Last name must be at least 2 characters"),
    email: email,
    password: password,
    confirmPassword: z.string(),
    phone: phoneNumber.optional(),
    age: positiveNumber.min(13, "Must be at least 13 years old").optional(),
    terms: z.boolean().refine((val) => val === true, "You must accept the terms and conditions"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// Contact form schema
export const contactFormSchema = z.object({
  name: requiredString.min(2, "Name must be at least 2 characters"),
  email: email,
  subject: requiredString.min(5, "Subject must be at least 5 characters"),
  message: requiredString.min(10, "Message must be at least 10 characters"),
  category: z.enum(["general", "support", "sales", "feedback"], "Please select a category"),
});

// Profile update schema
export const profileUpdateSchema = z.object({
  firstName: requiredString.min(2, "First name must be at least 2 characters"),
  lastName: requiredString.min(2, "Last name must be at least 2 characters"),
  email: email,
  phone: phoneNumber.optional(),
  bio: z.string().max(500, "Bio must be no more than 500 characters").optional(),
  website: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  skills: nonEmptyArray(z.string().min(1, "Skill cannot be empty")).optional(),
});

// Login schema
export const loginSchema = z.object({
  email: email,
  password: requiredString.min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});

// Password reset schema
export const passwordResetSchema = z.object({
  email: email,
});

// Change password schema
export const changePasswordSchema = z
  .object({
    currentPassword: requiredString.min(1, "Current password is required"),
    newPassword: password,
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match",
    path: ["confirmNewPassword"],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "New password must be different from current password",
    path: ["newPassword"],
  });

// Search form schema
export const searchFormSchema = z.object({
  query: requiredString.min(1, "Search query is required"),
  category: z.string().optional(),
  sortBy: z.enum(["relevance", "date", "title"]).optional(),
  dateRange: z
    .object({
      from: z.date().optional(),
      to: z.date().optional(),
    })
    .optional(),
});

// File upload schema
export const fileUploadSchema = z.object({
  title: requiredString.min(1, "Title is required"),
  description: z.string().optional(),
  file: z
    .instanceof(File, { message: "Please select a file" })
    .refine(
      (file) => file.size <= 5 * 1024 * 1024, // 5MB
      "File size must be less than 5MB"
    )
    .refine(
      (file) => ["image/jpeg", "image/png", "image/gif", "application/pdf"].includes(file.type),
      "File must be an image (JPEG, PNG, GIF) or PDF"
    ),
  tags: z.array(z.string().min(1, "Tag cannot be empty")).optional(),
});

// Newsletter subscription schema
export const newsletterSchema = z.object({
  email: email,
  preferences: z
    .object({
      weekly: z.boolean().optional(),
      monthly: z.boolean().optional(),
      announcements: z.boolean().optional(),
    })
    .refine((prefs) => Object.values(prefs).some(Boolean), "Please select at least one preference"),
});

// Export type helpers
export type UserRegistrationData = z.infer<typeof userRegistrationSchema>;
export type ContactFormData = z.infer<typeof contactFormSchema>;
export type ProfileUpdateData = z.infer<typeof profileUpdateSchema>;
export type LoginData = z.infer<typeof loginSchema>;
export type PasswordResetData = z.infer<typeof passwordResetSchema>;
export type ChangePasswordData = z.infer<typeof changePasswordSchema>;
export type SearchFormData = z.infer<typeof searchFormSchema>;
export type FileUploadData = z.infer<typeof fileUploadSchema>;
export type NewsletterData = z.infer<typeof newsletterSchema>;
