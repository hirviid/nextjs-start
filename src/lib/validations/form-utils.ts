import type { FieldApi, FormApi } from "@tanstack/react-form";
import { z } from "zod";

/**
 * Utility functions for integrating Zod schemas with TanStack Form
 */

/**
 * Creates a validator function for TanStack Form from a Zod schema
 */
export function zodValidator<T>(schema: z.ZodType<T>) {
  return (value: unknown) => {
    const result = schema.safeParse(value);
    if (result.success) {
      return undefined;
    }
    return (result.error as any).errors?.[0]?.message || "Invalid value";
  };
}

/**
 * Creates an async validator function for TanStack Form from a Zod schema
 */
export function zodAsyncValidator<T>(schema: z.ZodType<T>) {
  return async (value: unknown) => {
    const result = await schema.safeParseAsync(value);
    if (result.success) {
      return undefined;
    }
    return (result.error as any).errors?.[0]?.message || "Invalid value";
  };
}

/**
 * Validates an entire form using a Zod schema
 */
export function validateFormWithSchema<T>(
  schema: z.ZodType<T>,
  formData: unknown
): { success: true; data: T } | { success: false; errors: Record<string, string> } {
  const result = schema.safeParse(formData);

  if (result.success) {
    return { success: true, data: result.data };
  }

  const errors: Record<string, string> = {};
  (result.error as any).errors?.forEach((error: any) => {
    const path = error.path?.join?.(".");
    if (path) {
      errors[path] = error.message;
    }
  });

  return { success: false, errors };
}

/**
 * Gets field-level validation errors from a form API
 */
export function getFieldError(field: any): string | undefined {
  const errors = field.state.meta.errors;
  return errors && errors.length > 0 ? errors[0] : undefined;
}

/**
 * Checks if a field has validation errors
 */
export function hasFieldError(field: any): boolean {
  return field.state.meta.errors && field.state.meta.errors.length > 0;
}

/**
 * Gets all form errors as a flat object
 */
export function getFormErrors(form: any): Record<string, string> {
  const errors: Record<string, string> = {};

  // Get field errors
  Object.entries(form.state.fieldMeta || {}).forEach(([fieldName, meta]) => {
    const metaObj = meta as any;
    if (metaObj?.errors && metaObj.errors.length > 0) {
      errors[fieldName] = metaObj.errors[0];
    }
  });

  return errors;
}

/**
 * Checks if the form has any validation errors
 */
export function hasFormErrors(form: any): boolean {
  return Object.keys(getFormErrors(form)).length > 0;
}

/**
 * Creates a schema-based form validator that validates the entire form
 */
export function createFormValidator<T>(schema: z.ZodType<T>) {
  return (formData: unknown) => {
    const result = validateFormWithSchema(schema, formData);
    if (result.success) {
      return undefined;
    }
    return result.errors;
  };
}

/**
 * Type helper to extract the type from a Zod schema
 */
export type InferZodSchema<T> = T extends z.ZodType<infer U> ? U : never;

/**
 * Creates default values from a Zod schema (for optional fields)
 */
export function getSchemaDefaults<T extends z.ZodRawShape>(
  schema: z.ZodObject<T>
): Partial<z.infer<z.ZodObject<T>>> {
  const defaults: any = {};

  Object.entries(schema.shape).forEach(([key, zodType]) => {
    const zodTypeAny = zodType as any;
    if (zodTypeAny instanceof z.ZodDefault) {
      defaults[key] = (zodTypeAny._def.defaultValue as any)();
    } else if (zodTypeAny instanceof z.ZodOptional) {
      // Optional fields can be undefined, so we don't set a default
    }
  });

  return defaults;
}
