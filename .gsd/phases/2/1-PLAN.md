---
phase: 2
plan: 1
wave: 1
---

# Plan 2.1: File Upload and Parsing Logic

## Objective
Implement a drag-and-drop file upload UI and a robust client-side HTML parser that extracts search queries and timestamps from Google Takeout's `MyActivity.html`.

## Context
- .gsd/SPEC.md
- src/app/page.tsx
- Sample file: `sample/My Activity/Search/MyActivity.html` (Use this to understand the DOM structure, specifically looking for `.mdl-grid` and `.content-cell` that contain the search text and date).

## Tasks

<task type="auto">
  <name>Create Parsing Utility and Types</name>
  <files>src/lib/types.ts, src/lib/parser.ts</files>
  <action>
    1. Create `src/lib/types.ts` to export an interface `ParsedSearch` containing `query` (string) and `date` (Date).
    2. Create `src/lib/parser.ts` exporting a function `parseGoogleActivity(htmlString: string): ParsedSearch[]`.
    3. The parser MUST use `DOMParser` to parse the HTML string. Inspect `sample/My Activity/Search/MyActivity.html` to find the exact selectors. Typically, entries are in `.mdl-grid`. The text is often in `.content-cell`. You need to carefully extract the exact search query (ignoring surrounding text like "Searched for ") and the timestamp.
  </action>
  <verify>test -f src/lib/parser.ts && test -f src/lib/types.ts</verify>
  <done>The parsing utility is implemented with DOMParser and correctly typed.</done>
</task>

<task type="auto">
  <name>Build File Upload Component</name>
  <files>src/components/FileUpload.tsx</files>
  <action>
    1. Create a React component `FileUpload` that accepts a callback `onFileSelect: (file: File) => void`.
    2. Implement drag-and-drop functionality using native React events (`onDragOver`, `onDrop`, etc.) and a hidden `<input type="file" accept=".html" />`.
    3. Style it beautifully with Tailwind CSS based on the existing placeholder in `page.tsx` (border-dashed, hover states).
  </action>
  <verify>test -f src/components/FileUpload.tsx</verify>
  <done>A reusable, styled drag-and-drop component is created.</done>
</task>

<task type="auto">
  <name>Integrate Upload and Parsing in Page</name>
  <files>src/app/page.tsx</files>
  <action>
    1. Update `src/app/page.tsx` to be a Client Component (`"use client"`).
    2. Add state for `ParsedSearch[]` and an `isParsing` boolean.
    3. Replace the upload placeholder with the `FileUpload` component.
    4. When a file is uploaded, read its text using `FileReader`, pass it to `parseGoogleActivity`, and update the state.
    5. Handle loading states and potential errors gracefully.
  </action>
  <verify>grep -q "use client" src/app/page.tsx</verify>
  <done>The main page successfully handles file uploads, parses the HTML, and stores the results in state.</done>
</task>

## Success Criteria
- [ ] `src/lib/parser.ts` is implemented and exports `parseGoogleActivity`.
- [ ] `src/components/FileUpload.tsx` is implemented with drag-and-drop.
- [ ] `page.tsx` integrates both, reading the file and extracting search items into state.
