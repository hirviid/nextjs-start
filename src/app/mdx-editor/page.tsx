"use client";

import { MDXEditorComponent } from "@/components/editor";
import {
  type MDXContent,
  parseMDXContent,
  serializeMDXContent,
  validateMDXContent,
} from "@/lib/mdx";
import { Download, Save, Upload } from "@mui/icons-material";
import { Alert, Box, Button, Chip, Container, Stack, Typography } from "@mui/material";
import React, { useState, useCallback } from "react";

const initialContent = `# Welcome to MDX Editor

This is a **powerful** MDX editor with real-time preview functionality.

## Features

- Real-time preview
- Syntax highlighting
- Table support
- Image insertion
- Link creation
- Code blocks

### Code Example

\`\`\`javascript
function hello() {
  console.log("Hello, MDX!");
}
\`\`\`

### Table Example

| Feature | Status |
|---------|--------|
| Editor | ✅ |
| Preview | ✅ |
| Export | ✅ |

> This is a blockquote example

*Start editing to see the magic happen!*`;

export default function MDXEditorPage() {
  const [content, setContent] = useState(initialContent);
  const [savedContent, setSavedContent] = useState<MDXContent | null>(null);
  const [validationResult, setValidationResult] = useState<{
    isValid: boolean;
    errors: string[];
    warnings: string[];
  } | null>(null);

  const handleContentChange = useCallback((newContent: string) => {
    setContent(newContent);

    // Validate content on change
    const validation = validateMDXContent(newContent);
    setValidationResult(validation);
  }, []);

  const handleSave = useCallback(() => {
    const parsed = parseMDXContent(content);
    setSavedContent(parsed);

    // In a real app, you would save to a backend or local storage
    console.log("Saved content:", parsed);
  }, [content]);

  const handleExport = useCallback(() => {
    const blob = new Blob([content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "document.mdx";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [content]);

  const handleImport = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".md,.mdx";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          setContent(content);
        };
        reader.readAsText(file);
      }
    };
    input.click();
  }, []);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          MDX Editor Demo
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          A powerful MDX editor with real-time preview, content validation, and export
          functionality.
        </Typography>

        {/* Action Buttons */}
        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <Button variant="contained" startIcon={<Save />} onClick={handleSave}>
            Save
          </Button>
          <Button variant="outlined" startIcon={<Download />} onClick={handleExport}>
            Export
          </Button>
          <Button variant="outlined" startIcon={<Upload />} onClick={handleImport}>
            Import
          </Button>
        </Stack>

        {/* Validation Status */}
        {validationResult && (
          <Box sx={{ mb: 2 }}>
            {validationResult.isValid ? (
              <Chip label="Valid MDX" color="success" variant="outlined" size="small" />
            ) : (
              <Chip
                label={`${validationResult.errors.length} Error(s)`}
                color="error"
                variant="outlined"
                size="small"
              />
            )}

            {validationResult.warnings.length > 0 && (
              <Chip
                label={`${validationResult.warnings.length} Warning(s)`}
                color="warning"
                variant="outlined"
                size="small"
                sx={{ ml: 1 }}
              />
            )}
          </Box>
        )}

        {/* Validation Messages */}
        {validationResult?.errors.map((error, index) => (
          <Alert key={`error-${index}`} severity="error" sx={{ mb: 1 }}>
            {error}
          </Alert>
        ))}

        {validationResult?.warnings.map((warning, index) => (
          <Alert key={`warning-${index}`} severity="warning" sx={{ mb: 1 }}>
            {warning}
          </Alert>
        ))}

        {/* Save Confirmation */}
        {savedContent && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Content saved! Word count: {savedContent.metadata?.wordCount}, Reading time:{" "}
            {savedContent.metadata?.readingTime} min(s)
          </Alert>
        )}
      </Box>

      {/* MDX Editor */}
      <MDXEditorComponent
        initialContent={content}
        onChange={handleContentChange}
        placeholder="Start writing your MDX content..."
      />
    </Container>
  );
}
