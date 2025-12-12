import { Assignment, Code, Edit, Palette } from "@mui/icons-material";
import { Box, Button, Card, CardActions, CardContent, Container, Typography } from "@mui/material";
import Link from "next/link";

const examples = [
  {
    title: "Form Examples",
    description: "Explore TanStack Form integration with Zod validation",
    icon: <Assignment sx={{ fontSize: 48 }} />,
    href: "/examples/forms",
    color: "primary.main",
  },
  {
    title: "MDX Editor",
    description: "Rich text editing with real-time preview",
    icon: <Edit sx={{ fontSize: 48 }} />,
    href: "/mdx-editor",
    color: "secondary.main",
  },
  {
    title: "Theme Showcase",
    description: "Material-UI theming and component examples",
    icon: <Palette sx={{ fontSize: 48 }} />,
    href: "/examples/theme",
    color: "success.main",
  },
  {
    title: "API Routes",
    description: "Server-side API endpoints and data handling",
    icon: <Code sx={{ fontSize: 48 }} />,
    href: "/examples/api",
    color: "warning.main",
  },
];

export default function ExamplesPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Examples & Demos
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Explore the various features and integrations in this Next.js setup
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gap: 4,
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
        }}
      >
        {examples.map((example) => (
          <Card
            key={example.title}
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
            <CardContent sx={{ flexGrow: 1, textAlign: "center", p: 3 }}>
              <Box sx={{ color: example.color, mb: 2 }}>{example.icon}</Box>
              <Typography variant="h5" component="h3" gutterBottom>
                {example.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {example.description}
              </Typography>
            </CardContent>
            <CardActions sx={{ justifyContent: "center", pb: 3 }}>
              <Link href={example.href} passHref>
                <Button variant="contained" size="large">
                  View Example
                </Button>
              </Link>
            </CardActions>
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
