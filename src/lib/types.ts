export interface ParsedSearch {
  query: string;
  date: Date;
}

export interface TransformedFile {
  filename: string;
  content: string;
  originalQuery: string;
}
