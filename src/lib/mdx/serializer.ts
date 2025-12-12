/**
 * MDX Content Serialization and Parsing Utilities
 * Handles conversion between MDX content and various formats
 */

export interface MDXContent {
  content: string;
  frontmatter?: Record<string, any>;
  metadata?: {
    wordCount: number;
    readingTime: number;
    lastModified: Date;
  };
}

/**
 * Parse MDX content and extract frontmatter
 */
export function parseMDXContent(rawContent: string): MDXContent {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = rawContent.match(frontmatterRegex);

  const frontmatter: Record<string, any> = {};
  let content = rawContent;

  if (match && match[1] && match[2]) {
    try {
      // Simple YAML-like parsing for frontmatter
      const frontmatterText = match[1];
      const lines = frontmatterText.split("\n");

      for (const line of lines) {
        const colonIndex = line.indexOf(":");
        if (colonIndex > 0) {
          const key = line.substring(0, colonIndex).trim();
          const value = line.substring(colonIndex + 1).trim();

          // Try to parse as JSON, fallback to string
          try {
            frontmatter[key] = JSON.parse(value);
          } catch {
            // Remove quotes if present
            frontmatter[key] = value.replace(/^["']|["']$/g, "");
          }
        }
      }

      content = match[2];
    } catch (error) {
      console.warn("Failed to parse frontmatter:", error);
    }
  }

  // Calculate metadata
  const wordCount = content.trim().split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200); // Assume 200 words per minute

  return {
    content: content.trim(),
    frontmatter,
    metadata: {
      wordCount,
      readingTime,
      lastModified: new Date(),
    },
  };
}

/**
 * Serialize MDX content with frontmatter
 */
export function serializeMDXContent(mdxContent: MDXContent): string {
  let result = "";

  // Add frontmatter if present
  if (mdxContent.frontmatter && Object.keys(mdxContent.frontmatter).length > 0) {
    result += "---\n";

    for (const [key, value] of Object.entries(mdxContent.frontmatter)) {
      if (typeof value === "string") {
        result += `${key}: "${value}"\n`;
      } else {
        result += `${key}: ${JSON.stringify(value)}\n`;
      }
    }

    result += "---\n\n";
  }

  // Add content
  result += mdxContent.content;

  return result;
}

/**
 * Validate MDX content structure
 */
export function validateMDXContent(content: string): {
  isValid: boolean;
  errors: string[];
  warnings: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];

  try {
    // Parse the content
    const parsed = parseMDXContent(content);

    // Check for common issues
    if (parsed.content.length === 0) {
      warnings.push("Content is empty");
    }

    // Check for unmatched brackets or braces (common in MDX)
    const openBrackets = (parsed.content.match(/\{/g) || []).length;
    const closeBrackets = (parsed.content.match(/\}/g) || []).length;

    if (openBrackets !== closeBrackets) {
      errors.push(`Unmatched braces: ${openBrackets} opening, ${closeBrackets} closing`);
    }

    // Check for unmatched markdown syntax
    const boldMarkers = (parsed.content.match(/\*\*/g) || []).length;
    if (boldMarkers % 2 !== 0) {
      warnings.push("Unmatched bold markers (**)");
    }

    const italicMarkers = (parsed.content.match(/(?<!\*)\*(?!\*)/g) || []).length;
    if (italicMarkers % 2 !== 0) {
      warnings.push("Unmatched italic markers (*)");
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  } catch (error) {
    return {
      isValid: false,
      errors: [`Parse error: ${error instanceof Error ? error.message : "Unknown error"}`],
      warnings,
    };
  }
}

/**
 * Extract headings from MDX content for table of contents
 */
export function extractHeadings(content: string): Array<{
  level: number;
  text: string;
  id: string;
}> {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const headings: Array<{ level: number; text: string; id: string }> = [];

  let match;
  while ((match = headingRegex.exec(content)) !== null) {
    if (!match[1] || !match[2]) continue;
    const level = match[1].length;
    const text = match[2].trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");

    headings.push({ level, text, id });
  }

  return headings;
}

/**
 * Convert MDX content to plain text (for search indexing)
 */
export function mdxToPlainText(content: string): string {
  return (
    content
      // Remove frontmatter
      .replace(/^---[\s\S]*?---\n/, "")
      // Remove MDX components
      .replace(/<[^>]*>/g, "")
      // Remove markdown syntax
      .replace(/#{1,6}\s+/g, "")
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/\*(.*?)\*/g, "$1")
      .replace(/`(.*?)`/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      // Clean up whitespace
      .replace(/\n+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}
