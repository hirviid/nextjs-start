"use client";

import {
  BlockTypeSelect,
  BoldItalicUnderlineToggles,
  CodeToggle,
  CreateLink,
  InsertImage,
  InsertTable,
  InsertThematicBreak,
  ListsToggle,
  MDXEditor,
  type MDXEditorMethods,
  Separator,
  UndoRedo,
  codeBlockPlugin,
  codeMirrorPlugin,
  diffSourcePlugin,
  directivesPlugin,
  frontmatterPlugin,
  headingsPlugin,
  imagePlugin,
  linkDialogPlugin,
  linkPlugin,
  listsPlugin,
  markdownShortcutPlugin,
  quotePlugin,
  tablePlugin,
  thematicBreakPlugin,
  toolbarPlugin,
} from "@mdxeditor/editor";
import React, { useState, useCallback } from "react";
import "@mdxeditor/editor/style.css";
import { Box, Paper, Typography } from "@mui/material";

interface MDXEditorComponentProps {
  initialContent?: string;
  onChange?: (content: string) => void;
  placeholder?: string;
  readOnly?: boolean;
}

export const MDXEditorComponent: React.FC<MDXEditorComponentProps> = ({
  initialContent = "",
  onChange,
  placeholder = "Start writing your MDX content...",
  readOnly = false,
}) => {
  const [content, setContent] = useState(initialContent);
  const editorRef = React.useRef<MDXEditorMethods>(null);

  const handleChange = useCallback(
    (newContent: string) => {
      setContent(newContent);
      onChange?.(newContent);
    },
    [onChange]
  );

  return (
    <Box sx={{ width: "100%", height: "100%" }}>
      <Box
        sx={{
          display: "flex",
          gap: 2,
          height: "100%",
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        {/* Editor Panel */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Paper
            elevation={2}
            sx={{
              height: "600px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                p: 2,
                borderBottom: 1,
                borderColor: "divider",
                backgroundColor: "grey.50",
              }}
            >
              Editor
            </Typography>
            <Box sx={{ flex: 1, overflow: "hidden" }}>
              <MDXEditor
                ref={editorRef}
                markdown={content}
                onChange={handleChange}
                placeholder={placeholder}
                readOnly={readOnly}
                plugins={[
                  // Core plugins
                  headingsPlugin(),
                  listsPlugin(),
                  quotePlugin(),
                  thematicBreakPlugin(),
                  markdownShortcutPlugin(),

                  // Link and image plugins
                  linkPlugin(),
                  linkDialogPlugin(),
                  imagePlugin(),

                  // Table plugin
                  tablePlugin(),

                  // Code plugins
                  codeBlockPlugin({ defaultCodeBlockLanguage: "javascript" }),
                  codeMirrorPlugin({
                    codeBlockLanguages: {
                      javascript: "JavaScript",
                      typescript: "TypeScript",
                      jsx: "JSX",
                      tsx: "TSX",
                      css: "CSS",
                      html: "HTML",
                      json: "JSON",
                      markdown: "Markdown",
                      bash: "Bash",
                      python: "Python",
                    },
                  }),

                  // Advanced plugins
                  diffSourcePlugin({ viewMode: "rich-text", diffMarkdown: "" }),
                  frontmatterPlugin(),
                  directivesPlugin(),

                  // Toolbar plugin
                  toolbarPlugin({
                    toolbarContents: () => (
                      <>
                        <UndoRedo />
                        <Separator />
                        <BoldItalicUnderlineToggles />
                        <CodeToggle />
                        <Separator />
                        <ListsToggle />
                        <Separator />
                        <BlockTypeSelect />
                        <Separator />
                        <CreateLink />
                        <InsertImage />
                        <Separator />
                        <InsertTable />
                        <InsertThematicBreak />
                      </>
                    ),
                  }),
                ]}
              />
            </Box>
          </Paper>
        </Box>

        {/* Preview Panel */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Paper
            elevation={2}
            sx={{
              height: "600px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                p: 2,
                borderBottom: 1,
                borderColor: "divider",
                backgroundColor: "grey.50",
              }}
            >
              Preview
            </Typography>
            <Box
              sx={{
                flex: 1,
                overflow: "auto",
                p: 2,
                "& h1, & h2, & h3, & h4, & h5, & h6": {
                  marginTop: 2,
                  marginBottom: 1,
                },
                "& p": {
                  marginBottom: 1,
                },
                "& ul, & ol": {
                  paddingLeft: 2,
                },
                "& blockquote": {
                  borderLeft: 4,
                  borderColor: "primary.main",
                  paddingLeft: 2,
                  marginLeft: 0,
                  fontStyle: "italic",
                  backgroundColor: "grey.50",
                  padding: 1,
                },
                "& code": {
                  backgroundColor: "grey.100",
                  padding: "2px 4px",
                  borderRadius: 1,
                  fontFamily: "monospace",
                },
                "& pre": {
                  backgroundColor: "grey.900",
                  color: "white",
                  padding: 2,
                  borderRadius: 1,
                  overflow: "auto",
                  "& code": {
                    backgroundColor: "transparent",
                    color: "inherit",
                  },
                },
              }}
            >
              <MDXPreview content={content} />
            </Box>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

// Simple MDX Preview component
interface MDXPreviewProps {
  content: string;
}

const MDXPreview: React.FC<MDXPreviewProps> = ({ content }) => {
  // Simple markdown-to-HTML conversion for preview
  // In a real implementation, you might want to use a proper MDX renderer
  const renderPreview = (markdown: string) => {
    if (!markdown.trim()) {
      return <Typography color="text.secondary">Start typing to see preview...</Typography>;
    }

    // Basic markdown parsing for preview
    const html = markdown
      // Headers
      .replace(/^### (.*$)/gim, "<h3>$1</h3>")
      .replace(/^## (.*$)/gim, "<h2>$1</h2>")
      .replace(/^# (.*$)/gim, "<h1>$1</h1>")
      // Bold
      .replace(/\*\*(.*)\*\*/gim, "<strong>$1</strong>")
      // Italic
      .replace(/\*(.*)\*/gim, "<em>$1</em>")
      // Code
      .replace(/`(.*?)`/gim, "<code>$1</code>")
      // Links
      .replace(
        /\[([^\]]+)\]\(([^)]+)\)/gim,
        '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
      )
      // Line breaks
      .replace(/\n/gim, "<br />");

    return <div dangerouslySetInnerHTML={{ __html: html }} />;
  };

  return renderPreview(content);
};

export default MDXEditorComponent;
