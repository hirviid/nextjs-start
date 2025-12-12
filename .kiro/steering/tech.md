# Technology Stack

## Core Framework

- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript 5.7** - Type safety and developer experience

## Package Manager

- **Bun** - Fast JavaScript runtime and package manager

## UI & Styling

- **Material-UI (MUI) v7** - Component library and design system
- **Emotion** - CSS-in-JS styling solution
- **@mdxeditor/editor** - Rich MDX content editing

> **Important**: When working with MUI components, always use the MUI MCP server for documentation and component guidance. This ensures you have access to the latest MUI v7 documentation and best practices.

## Form Handling

- **@tanstack/react-form** - Type-safe form management
- **Zod** - Schema validation

## Code Quality & Tooling

- **Biome** - Fast linter and formatter (replaces ESLint + Prettier)
- **TypeScript** - Strict type checking enabled
- **Lefthook** - Git hooks for pre-commit validation
- **Commitlint** - Conventional commit message enforcement

## Testing

- **Jest** - Testing framework
- **@testing-library/react** - React component testing utilities
- **fast-check** - Property-based testing

## Build & Development

- **Webpack Bundle Analyzer** - Bundle size analysis
- **Turbo mode** - Faster development builds

## Common Commands

### Development

```bash
bun dev                    # Start development server
bun dev:turbo             # Start with turbo mode
bun dev:debug             # Start with Node.js inspector
bun dev:port              # Start on custom port
```

### Building

```bash
bun build                 # Production build
bun build:analyze         # Build with bundle analysis
bun build:production      # Production build with NODE_ENV
bun preview               # Build and start production server
```

### Code Quality

```bash
bun check                 # Run Biome linter and formatter
bun check:fix             # Auto-fix linting and formatting issues
bun type-check            # TypeScript type checking
bun validate              # Run all checks (types, lint, format)
```

### Testing

```bash
bun test                  # Run tests
bun test:watch            # Run tests in watch mode
bun test:coverage         # Run tests with coverage report
bun health-check          # Full validation + tests
```

### Maintenance

```bash
bun clean                 # Clean build artifacts
bun reinstall             # Fresh install dependencies
```
