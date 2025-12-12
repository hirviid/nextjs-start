// Global type definitions for the project

export interface ProjectConfig {
  nextConfig: NextConfig;
  biomeConfig: BiomeConfig;
  packageJson: PackageJsonConfig;
  tsConfig: TypeScriptConfig;
  gitConfig: GitConfig;
}

export interface ThemeConfig {
  palette: MuiPalette;
  typography: MuiTypography;
  breakpoints: MuiBreakpoints;
}

export interface FormConfig {
  validationSchema: ZodSchema;
  defaultValues: FormValues;
  submitHandler: SubmitHandler;
}

// Placeholder interfaces - will be expanded as needed
export type NextConfig = Record<string, unknown>;
export type BiomeConfig = Record<string, unknown>;
export type PackageJsonConfig = Record<string, unknown>;
export type TypeScriptConfig = Record<string, unknown>;
export type GitConfig = Record<string, unknown>;
export type MuiPalette = Record<string, unknown>;
export type MuiTypography = Record<string, unknown>;
export type MuiBreakpoints = Record<string, unknown>;
export type ZodSchema = Record<string, unknown>;
export type FormValues = Record<string, unknown>;
export type SubmitHandler = Record<string, unknown>;
