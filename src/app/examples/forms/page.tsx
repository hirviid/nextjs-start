"use client";

import { ContactForm, UserRegistrationForm } from "@/components/forms/examples";
import { ArrowBack, Email, Person } from "@mui/icons-material";
import { Box, Button, Card, CardContent, Container, Typography } from "@mui/material";
import Link from "next/link";

export default function FormsExamplePage() {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Box sx={{ mb: 4 }}>
        <Link href="/examples" passHref>
          <Button startIcon={<ArrowBack />} sx={{ mb: 2 }}>
            Back to Examples
          </Button>
        </Link>

        <Typography variant="h2" component="h1" gutterBottom>
          Form Examples
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Demonstrating TanStack Form integration with Zod validation and Material-UI components
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gap: 4,
          gridTemplateColumns: { xs: "1fr", lg: "repeat(2, 1fr)" },
        }}
      >
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
              <Person sx={{ fontSize: 32, color: "primary.main", mr: 2 }} />
              <Typography variant="h4" component="h2">
                User Registration
              </Typography>
            </Box>
            <Typography variant="body1" color="text.secondary" paragraph>
              A comprehensive registration form with validation for email, password, and user
              preferences.
            </Typography>
            <UserRegistrationForm />
          </CardContent>
        </Card>

        <Card>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
              <Email sx={{ fontSize: 32, color: "secondary.main", mr: 2 }} />
              <Typography variant="h4" component="h2">
                Contact Form
              </Typography>
            </Box>
            <Typography variant="body1" color="text.secondary" paragraph>
              A simple contact form demonstrating basic validation and form handling.
            </Typography>
            <ContactForm />
          </CardContent>
        </Card>
      </Box>

      <Box sx={{ textAlign: "center", mt: 6 }}>
        <Typography variant="h5" gutterBottom>
          Form Features Demonstrated
        </Typography>
        <Box component="ul" sx={{ textAlign: "left", maxWidth: 600, mx: "auto" }}>
          <Typography component="li" variant="body1">
            Real-time validation with Zod schemas
          </Typography>
          <Typography component="li" variant="body1">
            Type-safe form handling with TanStack Form
          </Typography>
          <Typography component="li" variant="body1">
            Material-UI component integration
          </Typography>
          <Typography component="li" variant="body1">
            Custom validation error messages
          </Typography>
          <Typography component="li" variant="body1">
            Form state management and submission
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}
