---
phase: 4
plan: 1
wave: 1
---

# Plan 4.1: Dashboard UI Implementation

## Objective
Enhance the UI to show parsing results, total queries, dates covered, and a table of transformed data including filenames.

## Context
- .gsd/SPEC.md
- src/app/page.tsx

## Tasks

<task type="auto">
  <name>Create Summary Component</name>
  <files>src/components/DashboardSummary.tsx</files>
  <action>
    Create a new component `DashboardSummary` that takes `searches: ParsedSearch[]` and displays:
    - Total Queries
    - Date Range (Earliest to Latest date found in the dataset)
  </action>
  <verify>test -f src/components/DashboardSummary.tsx</verify>
  <done>The DashboardSummary component is created.</done>
</task>

<task type="auto">
  <name>Update Page Dashboard</name>
  <files>src/app/page.tsx</files>
  <action>
    Update `src/app/page.tsx` to:
    1. Import and render `DashboardSummary`.
    2. Add a "Filename" column to the table.
    3. Iterate through `parsedData` and `transformedFiles` simultaneously by index to render the Query, Date, and the new Markdown Filename.
  </action>
  <verify>grep "DashboardSummary" src/app/page.tsx</verify>
  <done>The page layout incorporates summary metrics and filename columns.</done>
</task>

## Success Criteria
- [ ] The dashboard displays the total number of parsed queries.
- [ ] The dashboard displays the date range of the parsed search history.
- [ ] The preview table includes a column for the generated markdown filename.
