# Project Structure & Architecture

## Vertical Slicing Architecture

This project uses **vertical slicing** instead of horizontal layering. Code is organized by feature/domain rather than by technical layer (components, services, types).

## Folder Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Homepage
│   ├── globals.css        # Global styles
│   └── [feature]/         # Feature-specific pages
├── components/            # Shared UI components
│   ├── editor/           # MDX editor components
│   ├── forms/            # Reusable form components
│   └── providers/        # React context providers
├── features/              # Feature-based vertical slices
│   └── [feature-name]/   # Individual feature modules
│       ├── components/   # Feature-specific components
│       ├── hooks/        # Feature-specific hooks
│       ├── services/     # Feature-specific business logic
│       ├── types/        # Feature-specific TypeScript types
│       └── index.ts      # Barrel export for clean imports
├── lib/                   # Shared utilities and configurations
│   ├── mdx/              # MDX processing utilities
│   ├── theme.ts          # MUI theme configuration
│   └── validations/      # Zod schemas and form utilities
└── shared/                # Cross-feature shared code
    ├── components/       # Reusable UI components
    ├── hooks/            # Reusable custom hooks
    ├── lib/              # Utility functions
    └── types/            # Global TypeScript types
```

## Path Aliases

Use TypeScript path aliases for clean imports:

```typescript
@/*                       # ./src/*
@/app/*                   # ./src/app/*
@/features/*              # ./src/features/*
@/shared/*                # ./src/shared/*
@/shared/components/*     # ./src/shared/components/*
@/shared/lib/*            # ./src/shared/lib/*
@/shared/types/*          # ./src/shared/types/*
@/shared/hooks/*          # ./src/shared/hooks/*
```

## When to Use Shared vs Features

### Use `shared/` for:

- UI components used across multiple features
- Utility functions with general applicability
- Global types and interfaces
- Common hooks (useLocalStorage, useDebounce, etc.)
- Cross-cutting concerns

### Use `features/` for:

- Business logic specific to a domain
- Components only used within that feature
- API calls and data transformations for that feature
- Types specific to that feature's domain
- Feature-specific state management

## Component Organization

### Feature Components

Each feature should export its public API through `index.ts`:

```typescript
// features/user-management/index.ts
export { UserList } from "./components/UserList";
export { useUserData } from "./hooks/useUserData";
export type { User, UserRole } from "./types";
```

### Shared Components

Organize by functionality, not by technical layer:

```
components/
├── forms/              # Form-related components
├── editor/             # Editor-related components
└── providers/          # Context providers
```

## File Naming Conventions

- **Components**: PascalCase (`UserProfile.tsx`)
- **Hooks**: camelCase with `use` prefix (`useUserData.ts`)
- **Utilities**: camelCase (`formatDate.ts`)
- **Types**: PascalCase (`User.ts` or in `types/index.ts`)
- **Pages**: lowercase with hyphens (`user-profile/page.tsx`)

## Import Organization

1. External libraries (React, Next.js, MUI)
2. Internal absolute imports (`@/shared`, `@/features`)
3. Relative imports (`./`, `../`)

```typescript
import { useState } from "react";
import { Button } from "@mui/material";

import { useUserData } from "@/features/user-management";
import { formatDate } from "@/shared/lib/utils";

import { UserCard } from "./UserCard";
```
