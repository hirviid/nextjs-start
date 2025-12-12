import { ArrowBack, CalendarToday, Person } from "@mui/icons-material";
import { Box, Button, Chip, Container, Paper, Typography } from "@mui/material";
import Link from "next/link";
import { notFound } from "next/navigation";

// Mock blog post data
const blogPosts = {
  "getting-started": {
    title: "Getting Started with Next.js 14",
    author: "Development Team",
    date: "2024-01-15",
    tags: ["Next.js", "React", "Tutorial"],
    content: `
# Getting Started with Next.js 14

Next.js 14 introduces several exciting features that make building modern web applications even more powerful and efficient. In this comprehensive guide, we'll walk through setting up a new project and exploring the key features.

## App Router

The App Router is now stable and provides a more intuitive way to structure your application:

- **File-based routing**: Create pages by adding files to the \`app\` directory
- **Layouts**: Share UI between routes with layout components
- **Server Components**: Render components on the server by default
- **Streaming**: Improve performance with progressive rendering

## Key Features

### 1. Server Components by Default

Components in the app directory are Server Components by default, which means they run on the server and can directly access databases and other server-side resources.

### 2. Improved Performance

Next.js 14 includes several performance improvements:
- Faster bundling with Turbopack
- Optimized image loading
- Better caching strategies

### 3. Enhanced Developer Experience

The development experience has been significantly improved with:
- Better error messages
- Improved hot reloading
- Enhanced debugging tools

## Getting Started

To create a new Next.js 14 project:

\`\`\`bash
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

This will set up a new project with all the latest features and best practices configured out of the box.

## Conclusion

Next.js 14 represents a significant step forward in React development, offering improved performance, better developer experience, and more powerful features for building modern web applications.
    `,
  },
  "material-ui-integration": {
    title: "Integrating Material-UI with Next.js",
    author: "UI/UX Team",
    date: "2024-01-10",
    tags: ["Material-UI", "Design", "Components"],
    content: `
# Integrating Material-UI with Next.js

Material-UI (MUI) provides a comprehensive set of React components that implement Google's Material Design. Integrating it with Next.js creates a powerful combination for building beautiful, accessible user interfaces.

## Installation

First, install the required packages:

\`\`\`bash
npm install @mui/material @emotion/react @emotion/styled
npm install @mui/icons-material
\`\`\`

## Theme Configuration

Create a custom theme to maintain consistency across your application:

\`\`\`typescript
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});
\`\`\`

## Provider Setup

Wrap your application with the ThemeProvider in your root layout:

\`\`\`tsx
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
\`\`\`

## Best Practices

1. **Use the sx prop** for styling components
2. **Leverage the theme** for consistent spacing and colors
3. **Implement responsive design** with breakpoints
4. **Optimize bundle size** by importing only needed components

## Conclusion

Material-UI and Next.js work seamlessly together to provide a robust foundation for modern web applications with excellent user experience and developer productivity.
    `,
  },
  "form-validation": {
    title: "Advanced Form Validation with TanStack Form and Zod",
    author: "Frontend Team",
    date: "2024-01-05",
    tags: ["Forms", "Validation", "TypeScript"],
    content: `
# Advanced Form Validation with TanStack Form and Zod

Building robust forms with proper validation is crucial for any web application. TanStack Form combined with Zod provides a powerful, type-safe solution for form handling in React applications.

## Why TanStack Form + Zod?

- **Type Safety**: Full TypeScript support with compile-time type checking
- **Performance**: Minimal re-renders and optimized validation
- **Flexibility**: Works with any UI library
- **Developer Experience**: Excellent debugging and error handling

## Setting Up Zod Schemas

Define your validation schemas with Zod:

\`\`\`typescript
import { z } from 'zod';

const userSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});
\`\`\`

## Creating Forms with TanStack Form

Use TanStack Form to handle form state and validation:

\`\`\`tsx
import { useForm } from '@tanstack/react-form';
import { zodValidator } from '@tanstack/zod-form-adapter';

function UserForm() {
  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
    onSubmit: async ({ value }) => {
      // Handle form submission
      console.log(value);
    },
    validatorAdapter: zodValidator,
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
    >
      {/* Form fields */}
    </form>
  );
}
\`\`\`

## Advanced Features

### Real-time Validation

TanStack Form provides real-time validation feedback as users type, improving the user experience significantly.

### Custom Validators

You can create custom validation functions for complex business logic:

\`\`\`typescript
const customValidator = (value: string) => {
  if (value.includes('admin')) {
    return 'Username cannot contain "admin"';
  }
  return undefined;
};
\`\`\`

### Async Validation

Handle server-side validation seamlessly:

\`\`\`typescript
const asyncValidator = async (value: string) => {
  const response = await fetch(\`/api/check-username/\${value}\`);
  const data = await response.json();
  return data.available ? undefined : 'Username is already taken';
};
\`\`\`

## Best Practices

1. **Define schemas early** in your development process
2. **Use descriptive error messages** that help users understand what went wrong
3. **Validate on both client and server** for security and user experience
4. **Leverage TypeScript** for compile-time safety
5. **Test your validation logic** thoroughly

## Conclusion

TanStack Form and Zod provide a robust foundation for building type-safe, performant forms in React applications. The combination offers excellent developer experience while ensuring data integrity and user-friendly validation feedback.
    `,
  },
};

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts[slug as keyof typeof blogPosts];

  if (!post) {
    notFound();
  }

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Box sx={{ mb: 4 }}>
        <Link href="/blog" passHref>
          <Button startIcon={<ArrowBack />} sx={{ mb: 2 }}>
            Back to Blog
          </Button>
        </Link>
      </Box>

      <Paper sx={{ p: 4 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          {post.title}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", mb: 3, color: "text.secondary" }}>
          <Person sx={{ fontSize: 20, mr: 1 }} />
          <Typography variant="body2" sx={{ mr: 3 }}>
            {post.author}
          </Typography>
          <CalendarToday sx={{ fontSize: 20, mr: 1 }} />
          <Typography variant="body2">{new Date(post.date).toLocaleDateString()}</Typography>
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 4 }}>
          {post.tags.map((tag) => (
            <Chip key={tag} label={tag} variant="outlined" />
          ))}
        </Box>

        <Box
          sx={{
            "& h1": { fontSize: "2rem", fontWeight: 600, mb: 2, mt: 4 },
            "& h2": { fontSize: "1.5rem", fontWeight: 600, mb: 2, mt: 3 },
            "& h3": { fontSize: "1.25rem", fontWeight: 600, mb: 1, mt: 2 },
            "& p": { mb: 2, lineHeight: 1.7 },
            "& ul, & ol": { mb: 2, pl: 3 },
            "& li": { mb: 0.5 },
            "& code": {
              backgroundColor: "grey.100",
              padding: "2px 4px",
              borderRadius: 1,
              fontFamily: "monospace",
            },
            "& pre": {
              backgroundColor: "grey.100",
              p: 2,
              borderRadius: 1,
              overflow: "auto",
              fontFamily: "monospace",
              mb: 2,
            },
          }}
        >
          {post.content.split("\n").map((line, index) => {
            const key = `line-${index}-${line.substring(0, 10).replace(/\s/g, "")}`;
            if (line.startsWith("# ")) {
              return (
                <Typography key={key} variant="h1" component="h1" gutterBottom>
                  {line.substring(2)}
                </Typography>
              );
            }
            if (line.startsWith("## ")) {
              return (
                <Typography key={key} variant="h2" component="h2" gutterBottom>
                  {line.substring(3)}
                </Typography>
              );
            }
            if (line.startsWith("### ")) {
              return (
                <Typography key={key} variant="h3" component="h3" gutterBottom>
                  {line.substring(4)}
                </Typography>
              );
            }
            if (line.startsWith("```")) {
              return null; // Handle code blocks separately
            }
            if (line.trim() === "") {
              return <Box key={key} sx={{ mb: 1 }} />;
            }
            return (
              <Typography key={key} variant="body1" paragraph>
                {line}
              </Typography>
            );
          })}
        </Box>
      </Paper>
    </Container>
  );
}

// Generate static params for static generation
export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug,
  }));
}
