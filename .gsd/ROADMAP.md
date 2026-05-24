# ROADMAP.md

> **Current Milestone**: v1.0 (MVP)
> **Goal**: Convert Google Takeout Search History HTML into individual Markdown files via a client-side Next.js web application.

## Must-Haves
- [ ] File Upload UI (drag-and-drop or file input)
- [ ] Client-side DOM parsing to extract Search Query and Date
- [ ] Data transformation into separate Markdown files (kebab-case filenames)
- [ ] Dashboard UI showing summary metrics and table of converted files
- [ ] Export to `.zip` using `jszip`

## Phases

### Phase 1: Foundation
**Status**: ✅ Completed
**Objective**: Next.js project setup, installing dependencies (`jszip`, `file-saver`, Tailwind), and creating the basic UI shell.

### Phase 2: File Upload & Parsing Logic
**Status**: ✅ Completed
**Objective**: Implementing the upload UI and building the client-side DOM parser to extract queries and dates.

### Phase 3: Data Transformation & Output Formatting
**Status**: ✅ Completed
**Objective**: Developing the logic to generate kebab-case filenames, handle duplicates, and format the Markdown content.

### Phase 4: Dashboard UI Implementation
**Status**: ✅ Completed
**Objective**: Building the summary metrics and the details table to display processed items.

### Phase 5: Export to ZIP & Polish
**Status**: ✅ Completed
**Objective**: Integrating `jszip` for bulk download and refining loading states, error handling, and overall aesthetics.

---

### Phase 6: Support Korean Text & Limit Filename Length
**Status**: ✅ Completed
**Objective**: Support Korean text processing and add logic to limit the markdown filename or title to be 50 characters or less.
**Depends on**: Phase 5

---

### Phase 7: Expandable Dashboard Table
**Status**: ⬜ Not Started
**Objective**: Make the truncated entries indicator clickable so users can expand and view the complete list of parsed items.
**Depends on**: Phase 6

**Tasks**:
- [ ] TBD (run /plan 7 to create)

**Verification**:
- TBD
