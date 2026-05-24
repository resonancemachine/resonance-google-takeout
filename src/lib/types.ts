export interface ParsedSearch {
  query: string;
  date: Date;
  detailsHtml?: string;
}

export interface TransformedFile {
  filename: string;
  content: string;
  originalQuery: string;
}
