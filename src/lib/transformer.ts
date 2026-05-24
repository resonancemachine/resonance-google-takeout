import { ParsedSearch, TransformedFile } from './types';
import TurndownService from 'turndown';

function toKebabCase(str: string): string {
  if (!str) return 'unknown-search';
  
  return str
    .toLowerCase()
    // Replace anything that is not a letter or number with hyphens (supports Korean)
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    // Remove leading and trailing hyphens
    .replace(/^-+|-+$/g, '');
}

export async function transformToMarkdown(searches: ParsedSearch[]): Promise<TransformedFile[]> {
  const transformedFiles: TransformedFile[] = [];
  const filenameCounts: Record<string, number> = {};

  // First, identify queries that need summarization (> 50 chars)
  const longQueries: { index: number; query: string }[] = [];
  
  for (let i = 0; i < searches.length; i++) {
    if (searches[i].query.length > 50) {
      longQueries.push({ index: i, query: searches[i].query });
    }
  }

  // Fetch summaries if needed
  const summarizedTitles: Record<number, string> = {};
  if (longQueries.length > 0) {
    const chunkSize = 50;
    for (let i = 0; i < longQueries.length; i += chunkSize) {
      const chunk = longQueries.slice(i, i + chunkSize);
      try {
        const response = await fetch('/api/summarize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ queries: chunk.map(q => q.query) }),
        });
        
        if (response.ok) {
          const data = await response.json();
          if (data.summaries && Array.isArray(data.summaries)) {
            data.summaries.forEach((summary: string, idx: number) => {
              summarizedTitles[chunk[idx].index] = summary;
            });
          }
        } else {
          console.error('Failed to fetch summaries chunk');
        }
      } catch (err) {
        console.error('API Summarize Error:', err);
      }
    }
  }

  // Now process all queries
  for (let i = 0; i < searches.length; i++) {
    const search = searches[i];
    // Use the summarized title if available, otherwise the original query
    const titleToUse = summarizedTitles[i] || search.query;
    
    let baseFilename = toKebabCase(titleToUse);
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
    const dateStr = search.date.toISOString();
    
    let bodyContent = search.query;
    
    if (search.detailsHtml) {
      const turndownService = new TurndownService();
      const mdDetails = turndownService.turndown(search.detailsHtml);
      
      const responseMatch = mdDetails.match(/\*\*Search's response:\*\*\s*([\s\S]*)/i);
      if (responseMatch) {
        bodyContent = responseMatch[1].trim();
      } else {
        bodyContent = mdDetails;
      }
    }
    
    const content = `---
title: "${titleToUse.replace(/"/g, '\\"')}"
date: ${dateStr}
---

${bodyContent}
`;

    transformedFiles.push({
      filename,
      content,
      originalQuery: search.query,
    });
  }

  return transformedFiles;
}
