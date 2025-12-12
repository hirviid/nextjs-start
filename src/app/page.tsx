import {
  Code as CodeIcon,
  Edit as EditIcon,
  Home as HomeIcon,
  Settings as SettingsIcon,
} from "@mui/icons-material";
import { Box, Button, Card, CardContent, Container, Stack, Typography } from "@mui/material";
import Link from "next/link";

export default function Home() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 8 }}>
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography variant="h1" component="h1" gutterBottom>
            Next.js Project Setup
          </Typography>
          <Typography variant="h5" component="p" color="text.secondary">
            Modern Next.js project with complete development stack
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
          }}
        >
          <Card>
            <CardContent sx={{ textAlign: "center", p: 3 }}>
              <HomeIcon sx={{ fontSize: 48, color: "primary.main", mb: 2 }} />
              <Typography variant="h6" component="h3" gutterBottom>
                Next.js App Router
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Modern React framework with server-side rendering and automatic routing
              </Typography>
            </CardContent>
          </Card>

          <Card>
            <CardContent sx={{ textAlign: "center", p: 3 }}>
              <SettingsIcon sx={{ fontSize: 48, color: "secondary.main", mb: 2 }} />
              <Typography variant="h6" component="h3" gutterBottom>
                Material-UI Integration
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Complete UI component library with theming and responsive design
              </Typography>
            </CardContent>
          </Card>

          <Card>
            <CardContent sx={{ textAlign: "center", p: 3 }}>
              <CodeIcon sx={{ fontSize: 48, color: "primary.dark", mb: 2 }} />
              <Typography variant="h6" component="h3" gutterBottom>
                TypeScript & Tooling
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Type-safe development with modern tooling and code quality
              </Typography>
            </CardContent>
          </Card>

          <Card>
            <CardContent sx={{ textAlign: "center", p: 3 }}>
              <EditIcon sx={{ fontSize: 48, color: "success.main", mb: 2 }} />
              <Typography variant="h6" component="h3" gutterBottom>
                MDX Editor
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Rich text editor with real-time preview and content validation
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Link href="/mdx-editor" passHref>
                  <Button variant="outlined" size="small">
                    Try Editor
                  </Button>
                </Link>
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ textAlign: "center", mt: 6 }}>
          <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap">
            <Link href="/examples" passHref>
              <Button variant="contained" size="large" startIcon={<SettingsIcon />}>
                View Examples
              </Button>
            </Link>
            <Link href="/about" passHref>
              <Button variant="outlined" size="large">
                Learn More
              </Button>
            </Link>
            <Link href="/blog" passHref>
              <Button variant="outlined" size="large">
                Read Blog
              </Button>
            </Link>
          </Stack>
        </Box>
      </Box>
    </Container>
  );
}
