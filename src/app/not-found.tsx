import { Home, Search } from "@mui/icons-material";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import Link from "next/link";

export default function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Box sx={{ textAlign: "center" }}>
        <Typography
          variant="h1"
          component="h1"
          sx={{ fontSize: "6rem", fontWeight: "bold", color: "primary.main" }}
        >
          404
        </Typography>

        <Typography variant="h4" component="h2" gutterBottom>
          Page Not Found
        </Typography>

        <Typography variant="body1" color="text.secondary" paragraph>
          The page you're looking for doesn't exist. It might have been moved, deleted, or you
          entered the wrong URL.
        </Typography>

        <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 4 }}>
          <Link href="/" passHref>
            <Button variant="contained" startIcon={<Home />}>
              Go Home
            </Button>
          </Link>
          <Link href="/examples" passHref>
            <Button variant="outlined" startIcon={<Search />}>
              Browse Examples
            </Button>
          </Link>
        </Stack>

        <Box sx={{ mt: 6 }}>
          <Typography variant="h6" gutterBottom>
            Popular Pages
          </Typography>
          <Stack spacing={1}>
            <Link href="/about">
              <Typography variant="body2" color="primary" sx={{ textDecoration: "underline" }}>
                About This Project
              </Typography>
            </Link>
            <Link href="/examples/forms">
              <Typography variant="body2" color="primary" sx={{ textDecoration: "underline" }}>
                Form Examples
              </Typography>
            </Link>
            <Link href="/mdx-editor">
              <Typography variant="body2" color="primary" sx={{ textDecoration: "underline" }}>
                MDX Editor
              </Typography>
            </Link>
            <Link href="/blog">
              <Typography variant="body2" color="primary" sx={{ textDecoration: "underline" }}>
                Development Blog
              </Typography>
            </Link>
          </Stack>
        </Box>
      </Box>
    </Container>
  );
}
