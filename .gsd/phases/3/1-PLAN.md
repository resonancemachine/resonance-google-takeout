---
phase: 3
plan: 1
wave: 1
---

# Plan 3.1: Data Transformation and Markdown Formatting

## Objective
Develop the logic to transform parsed search data into formatted Markdown files, handling filename generation and duplicate collision resolution.

## Context
- .gsd/SPEC.md
- src/lib/types.ts
- src/lib/parser.ts

## Tasks

<task type="auto">
  <name>Update Types</name>
  <files>src/lib/types.ts</files>
  <action>
    Add a new interface `TransformedFile` to `src/lib/types.ts` containing:
    - `filename`: string (e.g., 'google-takeout.md')
    - `content`: string (the actual markdown content)
    - `originalQuery`: string (reference to the original query)
  </action>
  <verify>grep -q "TransformedFile" src/lib/types.ts</verify>
  <done>The types are updated.</done>
</task>

<task type="auto">
  <name>Create Transformer Utility</name>
  <files>src/lib/transformer.ts</files>
  <action>
    Create `src/lib/transformer.ts` exporting a function `transformToMarkdown(searches: ParsedSearch[]): TransformedFile[]`.
    1. Create a helper `toKebabCase(str: string): string` that converts strings to lowercase, replaces spaces/special characters with hyphens, and removes trailing/leading hyphens.
    2. Loop through `searches`. For each search:
       a. Generate base filename: `${toKebabCase(search.query)}.md`. If the query is empty or just special characters, use `unknown-search.md`.
       b. Handle duplicates: Maintain a map of used filenames. If a collision occurs, append a counter (e.g., `-1`, `-2`).
       c. Format content: Create a YAML frontmatter block with `title` (the original query) and `date` (ISO string). Add the body content.
       d. Return the array of `TransformedFile` objects.
  </action>
  <verify>test -f src/lib/transformer.ts</verify>
  <done>The transformer logic correctly generates unique kebab-case filenames and formats the Markdown.</done>
</task>

<task type="auto">
  <name>Integrate Transformer into Page State</name>
  <files>src/app/page.tsx</files>
  <action>
    Update `src/app/page.tsx`:
    1. Import `transformToMarkdown` and `TransformedFile`.
    2. Add a new state `transformedFiles` of type `TransformedFile[]`.
    3. In `handleFileSelect`, after parsing the data, immediately call `transformToMarkdown`, set it to state.
  </action>
  <verify>grep -q "transformToMarkdown" src/app/page.tsx</verify>
  <done>The transformer is integrated into the page's file selection flow.</done>
</task>

## Success Criteria
- [ ] `TransformedFile` type is defined.
- [ ] `transformToMarkdown` function successfully converts ParsedSearch items into Markdown file representations, handling duplicate filenames.
- [ ] The `transformedFiles` state is updated in `page.tsx` when a file is uploaded.
