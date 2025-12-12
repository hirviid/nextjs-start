/**
 * Validation utilities and schemas for the application
 *
 * This module provides:
 * - Common Zod validation schemas
 * - TanStack Form integration utilities
 * - Error message handling and formatting
 */

// Export all common validation schemas
export * from "./common";

// Export form integration utilities
export * from "./form-utils";

// Export error message utilities
export * from "./error-messages";

// Re-export zod for convenience
export { z } from "zod";
