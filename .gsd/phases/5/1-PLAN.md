---
phase: 5
plan: 1
wave: 1
---

# Plan 5.1: Export to ZIP & Polish

## Objective
Implement the download functionality to package all transformed markdown files into a `.zip` archive and prompt the user to download it.

## Context
- .gsd/SPEC.md
- src/app/page.tsx
- package.json (jszip, file-saver installed)

## Tasks

<task type="auto">
  <name>Create Export Utility</name>
  <files>src/lib/export.ts</files>
  <action>
    Create `src/lib/export.ts` exporting an async function `exportToZip(files: TransformedFile[])`.
    1. Import `JSZip` from `jszip` and `saveAs` from `file-saver`.
    2. Create a new `JSZip` instance.
    3. Loop through `files` and add them to the zip using `zip.file(file.filename, file.content)`.
    4. Generate the zip asynchronously (`zip.generateAsync({ type: 'blob' })`).
    5. Save the generated blob as `google-takeout-search-md.zip` using `saveAs`.
  </action>
  <verify>test -f src/lib/export.ts</verify>
  <done>The export utility is implemented using JSZip and file-saver.</done>
</task>

<task type="auto">
  <name>Add Export Button to UI</name>
  <files>src/app/page.tsx</files>
  <action>
    Update `src/app/page.tsx` to:
    1. Import `exportToZip`.
    2. Add an `isExporting` state variable.
    3. Add a "Download ZIP" button in the dashboard header (where the Phase 5 placeholder comment is).
    4. When clicked, set `isExporting` to true, call `exportToZip(transformedFiles)`, and reset the state. Display a loading spinner in the button if `isExporting` is true.
  </action>
  <verify>grep "Download ZIP" src/app/page.tsx</verify>
  <done>The Dashboard UI provides a functional "Download ZIP" button.</done>
</task>

## Success Criteria
- [ ] A `src/lib/export.ts` utility wraps JSZip and file-saver logic.
- [ ] The "Download ZIP" button is visible when parsed data is present.
- [ ] Clicking the button packages all generated Markdown files and triggers a browser download.
