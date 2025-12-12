"use client";

import { ArrowBack, Brightness4, Brightness7, Palette } from "@mui/icons-material";
import {
  Alert,
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Fab,
  FormControlLabel,
  LinearProgress,
  Rating,
  Slider,
  Switch,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { useState } from "react";

export default function ThemeExamplePage() {
  const [darkMode, setDarkMode] = useState(false);
  const [sliderValue, setSliderValue] = useState(30);
  const [rating, setRating] = useState(4);

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Box sx={{ mb: 4 }}>
        <Link href="/examples" passHref>
          <Button startIcon={<ArrowBack />} sx={{ mb: 2 }}>
            Back to Examples
          </Button>
        </Link>

        <Typography variant="h2" component="h1" gutterBottom>
          Theme Showcase
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Exploring Material-UI theming, components, and responsive design
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gap: 4,
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
        }}
      >
        {/* Typography Examples */}
        <Card>
          <CardContent>
            <Typography variant="h4" gutterBottom>
              Typography Scale
            </Typography>
            <Typography variant="h1" gutterBottom>
              Heading 1
            </Typography>
            <Typography variant="h2" gutterBottom>
              Heading 2
            </Typography>
            <Typography variant="h3" gutterBottom>
              Heading 3
            </Typography>
            <Typography variant="h4" gutterBottom>
              Heading 4
            </Typography>
            <Typography variant="h5" gutterBottom>
              Heading 5
            </Typography>
            <Typography variant="h6" gutterBottom>
              Heading 6
            </Typography>
            <Typography variant="body1" paragraph>
              Body 1: Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </Typography>
            <Typography variant="body2" paragraph>
              Body 2: Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </Typography>
            <Typography variant="caption" display="block">
              Caption text
            </Typography>
          </CardContent>
        </Card>

        {/* Color Palette */}
        <Card>
          <CardContent>
            <Typography variant="h4" gutterBottom>
              Color Palette
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
              <Chip label="Primary" color="primary" />
              <Chip label="Secondary" color="secondary" />
              <Chip label="Success" color="success" />
              <Chip label="Error" color="error" />
              <Chip label="Warning" color="warning" />
              <Chip label="Info" color="info" />
              <Chip label="Default" color="default" />
            </Box>

            <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
              Alerts
            </Typography>
            <Alert severity="success" sx={{ mb: 1 }}>
              Success alert
            </Alert>
            <Alert severity="info" sx={{ mb: 1 }}>
              Info alert
            </Alert>
            <Alert severity="warning" sx={{ mb: 1 }}>
              Warning alert
            </Alert>
            <Alert severity="error">Error alert</Alert>
          </CardContent>
        </Card>

        {/* Interactive Components */}
        <Card>
          <CardContent>
            <Typography variant="h4" gutterBottom>
              Interactive Components
            </Typography>

            <FormControlLabel
              control={
                <Switch checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)} />
              }
              label={darkMode ? "Dark Mode" : "Light Mode"}
            />

            <Box sx={{ mt: 3 }}>
              <Typography gutterBottom>Slider Value: {sliderValue}</Typography>
              <Slider
                value={sliderValue}
                onChange={(_, value) => setSliderValue(value as number)}
                valueLabelDisplay="auto"
              />
            </Box>

            <Box sx={{ mt: 3 }}>
              <Typography gutterBottom>Rating: {rating} stars</Typography>
              <Rating value={rating} onChange={(_, value) => setRating(value || 0)} />
            </Box>

            <Box sx={{ mt: 3 }}>
              <Typography gutterBottom>Progress Indicator</Typography>
              <LinearProgress variant="determinate" value={sliderValue} />
            </Box>
          </CardContent>
        </Card>

        {/* Buttons and Actions */}
        <Card>
          <CardContent>
            <Typography variant="h4" gutterBottom>
              Buttons & Actions
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
              <Button variant="contained">Contained</Button>
              <Button variant="outlined">Outlined</Button>
              <Button variant="text">Text</Button>
            </Box>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
              <Button variant="contained" color="primary">
                Primary
              </Button>
              <Button variant="contained" color="secondary">
                Secondary
              </Button>
              <Button variant="contained" color="success">
                Success
              </Button>
              <Button variant="contained" color="error">
                Error
              </Button>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
              <Badge badgeContent={4} color="primary">
                <Avatar>U</Avatar>
              </Badge>
              <Badge badgeContent={99} color="error">
                <Avatar>N</Avatar>
              </Badge>
              <Badge variant="dot" color="success">
                <Avatar>O</Avatar>
              </Badge>
            </Box>

            <Box sx={{ position: "relative", height: 80 }}>
              <Fab
                color="primary"
                aria-label="add"
                sx={{ position: "absolute", bottom: 0, right: 0 }}
              >
                <Palette />
              </Fab>
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Box sx={{ textAlign: "center", mt: 6 }}>
        <Typography variant="h5" gutterBottom>
          Responsive Design Features
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          This page demonstrates responsive breakpoints, theme consistency, and Material-UI
          component integration across different screen sizes.
        </Typography>
      </Box>
    </Container>
  );
}
