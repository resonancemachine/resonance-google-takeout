---
phase: 6
plan: 1
wave: 1
---

# Plan 6.1: Support Korean Text & Limit Filename Length

## Objective
Support Korean text in filenames by using a Unicode-aware regular expression, and add an AI summarization feature to shorten filenames and titles that exceed 50 characters.

## Context
- `src/lib/transformer.ts`
- `src/app/page.tsx`
- New API route for AI processing.

## Tasks

<task type="auto">
  <name>Support Korean in Kebab Case</name>
  <files>src/lib/transformer.ts</files>
  <action>
    Update `toKebabCase` function to use a Unicode-aware regular expression `/[^\p{L}\p{N}]+/gu` instead of `/[^a-z0-9]+/g`. This will ensure that Korean characters (and other non-English alphabets) are preserved and correctly converted to kebab-case filenames instead of being stripped out entirely.
  </action>
  <verify>grep "\p{L}" src/lib/transformer.ts</verify>
  <done>Korean text is properly preserved in the filename conversion.</done>
</task>

<task type="auto">
  <name>Create AI Summarization Route</name>
  <files>src/app/api/summarize/route.ts</files>
  <action>
    Create a new Next.js App Router API endpoint `POST /api/summarize` that takes an array of strings. 
    1. It will call the OpenAI API (using `process.env.OPENAI_API_KEY`) via `fetch`.
    2. The prompt will ask the AI to summarize each string into a highly concise title (maximum 50 characters) and return a JSON array of strings in the exact same order.
    3. Return the array of summarized strings to the client.
    *Note: An `OPENAI_API_KEY` will need to be provided in a `.env.local` file.*
  </action>
  <verify>test -f src/app/api/summarize/route.ts</verify>
  <done>The AI backend endpoint is ready to accept batch summarization requests.</done>
</task>

<task type="auto">
  <name>Update Transformer and UI for Async Summarization</name>
  <files>src/lib/transformer.ts, src/app/page.tsx</files>
  <action>
    1. Update `transformToMarkdown` in `transformer.ts` to be an `async` function.
    2. Extract all queries that are strictly greater than 50 characters.
    3. Batch call `/api/summarize` for these long queries to get shortened titles.
    4. Use the shortened titles for both the filename and the YAML `title` block, but keep the `originalQuery` intact in the file body.
    5. Update `page.tsx` to handle the `await transformToMarkdown(results)`.
    6. Add a specific "Summarizing long queries with AI..." loading message in the UI so the user understands the delay.
  </action>
  <verify>grep "async" src/lib/transformer.ts</verify>
  <done>The application seamlessly integrates the AI summaries for long filenames and provides user feedback during processing.</done>
</task>

## Success Criteria
- [ ] Korean queries generate valid Korean-kebab-case filenames (e.g., `한국-코스피-지수는.md`).
- [ ] Any queries over 50 characters are summarized by the AI backend.
- [ ] The app handles the asynchronous API calls and reflects a loading state.
