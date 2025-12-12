import { Article, CalendarToday, Person } from "@mui/icons-material";
import { Box, Button, Card, CardContent, Chip, Container, Typography } from "@mui/material";
import Link from "next/link";

const blogPosts = [
  {
    id: "getting-started",
    title: "Getting Started with Next.js 14",
    excerpt:
      "Learn how to set up a modern Next.js project with the latest features and best practices.",
    author: "Development Team",
    date: "2024-01-15",
    tags: ["Next.js", "React", "Tutorial"],
  },
  {
    id: "material-ui-integration",
    title: "Integrating Material-UI with Next.js",
    excerpt:
      "A comprehensive guide to setting up Material-UI theming and components in your Next.js application.",
    author: "UI/UX Team",
    date: "2024-01-10",
    tags: ["Material-UI", "Design", "Components"],
  },
  {
    id: "form-validation",
    title: "Advanced Form Validation with TanStack Form and Zod",
    excerpt: "Build type-safe forms with real-time validation using modern React form libraries.",
    author: "Frontend Team",
    date: "2024-01-05",
    tags: ["Forms", "Validation", "TypeScript"],
  },
];

export default function BlogPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Article sx={{ fontSize: 64, color: "primary.main", mb: 2 }} />
        <Typography variant="h2" component="h1" gutterBottom>
          Development Blog
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Insights, tutorials, and best practices for modern web development
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gap: 4,
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" },
        }}
      >
        {blogPosts.map((post) => (
          <Card
            key={post.id}
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              transition: "transform 0.2s ease-in-out",
              "&:hover": {
                transform: "translateY(-4px)",
              },
            }}
          >
            <CardContent sx={{ flexGrow: 1, p: 3 }}>
              <Typography variant="h5" component="h3" gutterBottom>
                {post.title}
              </Typography>

              <Typography variant="body2" color="text.secondary" paragraph>
                {post.excerpt}
              </Typography>

              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mb: 2 }}>
                {post.tags.map((tag) => (
                  <Chip key={tag} label={tag} size="small" variant="outlined" />
                ))}
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", mb: 2, color: "text.secondary" }}>
                <Person sx={{ fontSize: 16, mr: 1 }} />
                <Typography variant="caption" sx={{ mr: 2 }}>
                  {post.author}
                </Typography>
                <CalendarToday sx={{ fontSize: 16, mr: 1 }} />
                <Typography variant="caption">
                  {new Date(post.date).toLocaleDateString()}
                </Typography>
              </Box>

              <Link href={`/blog/${post.id}`} passHref>
                <Button variant="contained" size="small">
                  Read More
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Box sx={{ textAlign: "center", mt: 6 }}>
        <Link href="/" passHref>
          <Button variant="outlined" size="large">
            Back to Home
          </Button>
        </Link>
      </Box>
    </Container>
  );
}
