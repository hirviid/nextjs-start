import { Email, GitHub, Info, LinkedIn } from "@mui/icons-material";
import { Box, Button, Card, CardContent, Chip, Container, Stack, Typography } from "@mui/material";
import Link from "next/link";

export default function AboutPage() {
  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Info sx={{ fontSize: 64, color: "primary.main", mb: 2 }} />
        <Typography variant="h2" component="h1" gutterBottom>
          About This Project
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          A comprehensive Next.js project setup demonstrating modern web development practices
        </Typography>
      </Box>

      <Card sx={{ mb: 4 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom>
            Technology Stack
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: "wrap", gap: 1 }}>
            <Chip label="Next.js 14" color="primary" />
            <Chip label="React 18" color="primary" />
            <Chip label="TypeScript" color="secondary" />
            <Chip label="Material-UI" color="info" />
            <Chip label="TanStack Form" color="success" />
            <Chip label="MDX Editor" color="warning" />
            <Chip label="Bun" color="error" />
            <Chip label="Biome" color="default" />
          </Stack>

          <Typography variant="body1" paragraph>
            This project demonstrates a complete modern web development setup with:
          </Typography>

          <Box component="ul" sx={{ pl: 2 }}>
            <Typography component="li" variant="body1">
              Next.js App Router for server-side rendering and automatic routing
            </Typography>
            <Typography component="li" variant="body1">
              Material-UI for consistent and accessible UI components
            </Typography>
            <Typography component="li" variant="body1">
              TanStack Form with Zod validation for type-safe forms
            </Typography>
            <Typography component="li" variant="body1">
              MDX Editor for rich content editing capabilities
            </Typography>
            <Typography component="li" variant="body1">
              Bun for fast package management and script execution
            </Typography>
            <Typography component="li" variant="body1">
              Biome for code formatting and linting
            </Typography>
            <Typography component="li" variant="body1">
              Git with conventional commits for structured version control
            </Typography>
          </Box>
        </CardContent>
      </Card>

      <Box sx={{ textAlign: "center" }}>
        <Stack direction="row" spacing={2} justifyContent="center">
          <Link href="/" passHref>
            <Button variant="contained">Back to Home</Button>
          </Link>
          <Link href="/examples" passHref>
            <Button variant="outlined">View Examples</Button>
          </Link>
        </Stack>
      </Box>
    </Container>
  );
}
