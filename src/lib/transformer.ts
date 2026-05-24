import { ParsedSearch, TransformedFile } from './types';

function toKebabCase(str: string): string {
  if (!str) return 'unknown-search';
  
  return str
    .toLowerCase()
    // Replace spaces and common special chars with hyphens
    .replace(/[^a-z0-9]+/g, '-')
    // Remove leading and trailing hyphens
    .replace(/^-+|-+$/g, '');
}

export function transformToMarkdown(searches: ParsedSearch[]): TransformedFile[] {
  const transformedFiles: TransformedFile[] = [];
  const filenameCounts: Record<string, number> = {};

  for (const search of searches) {
    let baseFilename = toKebabCase(search.query);
    if (!baseFilename) {
      baseFilename = 'unknown-search';
    }

    let filename = `${baseFilename}.md`;

    // Handle collisions
    if (filenameCounts[filename] !== undefined) {
      filenameCounts[filename]++;
      filename = `${baseFilename}-${filenameCounts[filename]}.md`;
    } else {
      filenameCounts[filename] = 0;
    }

    // Generate markdown content
    // Minimal frontmatter with title and date
    const dateStr = search.date.toISOString();
    
    // Using a simple template literal
    const content = `---
title: "${search.query.replace(/"/g, '\\"')}"
date: ${dateStr}
---

# ${search.query}

**Searched on:** ${search.date.toLocaleString()}
`;

    transformedFiles.push({
      filename,
      content,
      originalQuery: search.query,
    });
  }

  return transformedFiles;
}
