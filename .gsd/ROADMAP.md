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
**Status**: ⬜ Not Started
**Objective**: Next.js project setup, installing dependencies (`jszip`, `file-saver`, Tailwind), and creating the basic UI shell.

### Phase 2: File Upload & Parsing Logic
**Status**: ⬜ Not Started
**Objective**: Implementing the upload UI and building the client-side DOM parser to extract queries and dates.

### Phase 3: Data Transformation & Output Formatting
**Status**: ⬜ Not Started
**Objective**: Developing the logic to generate kebab-case filenames, handle duplicates, and format the Markdown content.

### Phase 4: Dashboard UI Implementation
**Status**: ⬜ Not Started
**Objective**: Building the summary metrics and the details table to display processed items.

### Phase 5: Export to ZIP & Polish
**Status**: ⬜ Not Started
**Objective**: Integrating `jszip` for bulk download and refining loading states, error handling, and overall aesthetics.
