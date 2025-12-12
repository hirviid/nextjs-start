"use client";

import { Api, ArrowBack, Code, DataObject } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { useEffect, useState } from "react";

interface ApiExample {
  title: string;
  endpoint: string;
  method: string;
  description: string;
  data?: unknown;
  loading: boolean;
  error?: string | undefined;
}

export default function ApiExamplePage() {
  const [examples, setExamples] = useState<ApiExample[]>([
    {
      title: "Static Data",
      endpoint: "/api/static",
      method: "GET",
      description: "Fetch static configuration data",
      loading: false,
    },
    {
      title: "Dynamic Content",
      endpoint: "/api/content",
      method: "GET",
      description: "Get dynamically generated content",
      loading: false,
    },
    {
      title: "Form Submission",
      endpoint: "/api/submit",
      method: "POST",
      description: "Submit form data to server",
      loading: false,
    },
  ]);

  const fetchApiData = async (index: number) => {
    const example = examples[index];

    if (!example) return;

    // Update loading state
    setExamples((prev) =>
      prev.map((ex, i) => (i === index ? { ...ex, loading: true, error: undefined } : ex))
    );

    try {
      // Simulate API call with mock data since we don't have actual API routes
      await new Promise((resolve) => setTimeout(resolve, 1000));

      let mockData: unknown;
      switch (example.endpoint) {
        case "/api/static":
          mockData = {
            version: "1.0.0",
            features: ["Next.js", "Material-UI", "TypeScript"],
            timestamp: new Date().toISOString(),
          };
          break;
        case "/api/content":
          mockData = {
            posts: [
              { id: 1, title: "Getting Started", content: "Welcome to our platform" },
              { id: 2, title: "Advanced Features", content: "Explore advanced capabilities" },
            ],
            total: 2,
          };
          break;
        case "/api/submit":
          mockData = {
            success: true,
            message: "Form submitted successfully",
            id: Math.random().toString(36).substr(2, 9),
          };
          break;
        default:
          mockData = { message: "API endpoint not implemented" };
      }

      setExamples((prev) =>
        prev.map((ex, i) => (i === index ? { ...ex, loading: false, data: mockData } : ex))
      );
    } catch (error) {
      setExamples((prev) =>
        prev.map((ex, i) =>
          i === index
            ? {
                ...ex,
                loading: false,
                error: error instanceof Error ? error.message : "Unknown error",
              }
            : ex
        )
      );
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Box sx={{ mb: 4 }}>
        <Link href="/examples" passHref>
          <Button startIcon={<ArrowBack />} sx={{ mb: 2 }}>
            Back to Examples
          </Button>
        </Link>

        <Typography variant="h2" component="h1" gutterBottom>
          API Routes Demo
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Demonstrating Next.js API routes and server-side data handling
        </Typography>
      </Box>

      <Alert severity="info" sx={{ mb: 4 }}>
        <Typography variant="body2">
          <strong>Note:</strong> These are mock API demonstrations. In a real application, these
          would connect to actual API routes in the <code>app/api/</code> directory.
        </Typography>
      </Alert>

      <Box
        sx={{
          display: "grid",
          gap: 4,
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" },
        }}
      >
        {examples.map((example, index) => (
          <Card key={example.endpoint} sx={{ height: "100%" }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Api sx={{ fontSize: 32, color: "primary.main", mr: 2 }} />
                <Typography variant="h5" component="h3">
                  {example.title}
                </Typography>
              </Box>

              <Typography variant="body2" color="text.secondary" paragraph>
                {example.description}
              </Typography>

              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  Endpoint:
                </Typography>
                <Typography variant="body2" sx={{ fontFamily: "monospace" }}>
                  {example.method} {example.endpoint}
                </Typography>
              </Box>

              <Button
                variant="contained"
                onClick={() => fetchApiData(index)}
                disabled={example.loading}
                startIcon={example.loading ? <CircularProgress size={16} /> : <Code />}
                fullWidth
                sx={{ mb: 2 }}
              >
                {example.loading ? "Loading..." : "Test API"}
              </Button>

              {example.error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {example.error}
                </Alert>
              )}

              {example.data && typeof example.data === "object" ? (
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Response:
                  </Typography>
                  <Box
                    sx={{
                      backgroundColor: "grey.100",
                      p: 2,
                      borderRadius: 1,
                      fontFamily: "monospace",
                      fontSize: "0.875rem",
                      overflow: "auto",
                      maxHeight: 200,
                    }}
                  >
                    <pre>{JSON.stringify(example.data as Record<string, unknown>, null, 2)}</pre>
                  </Box>
                </Box>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </Box>

      <Box sx={{ textAlign: "center", mt: 6 }}>
        <Typography variant="h5" gutterBottom>
          API Features Demonstrated
        </Typography>
        <Box component="ul" sx={{ textAlign: "left", maxWidth: 600, mx: "auto" }}>
          <Typography component="li" variant="body1">
            RESTful API endpoint structure
          </Typography>
          <Typography component="li" variant="body1">
            Async data fetching with loading states
          </Typography>
          <Typography component="li" variant="body1">
            Error handling and user feedback
          </Typography>
          <Typography component="li" variant="body1">
            JSON response formatting
          </Typography>
          <Typography component="li" variant="body1">
            Client-server communication patterns
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}
