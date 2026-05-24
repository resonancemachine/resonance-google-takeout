---
phase: 7
plan: 1
wave: 1
---

# Plan 7.1: Expandable Dashboard Table

## Objective
Make the truncated entries indicator at the bottom of the dashboard table clickable. Users should be able to expand the table to view the full list of parsed items and collapse it back to the top 50 items.

## Context
- `src/app/page.tsx`

## Tasks

<task type="auto">
  <name>Add Expandable State to Table</name>
  <files>src/app/page.tsx</files>
  <action>
    Update `src/app/page.tsx` with the following changes:
    1. Introduce a React state variable: `const [isExpanded, setIsExpanded] = useState(false);`
    2. Change the static truncation inside the table from `parsedData.slice(0, 50)` to dynamic truncation: `parsedData.slice(0, isExpanded ? parsedData.length : 50)`.
    3. Modify the existing "... and {N} more entries." row. Update the condition to `!isExpanded && parsedData.length > 50` and wrap the text in a clickable `<button>` with Tailwind classes for interactivity (e.g., `cursor-pointer hover:underline text-teal-600`). Clicking it should invoke `setIsExpanded(true)`.
    4. Add a new row beneath the table map that only renders when `isExpanded && parsedData.length > 50`. It should contain a "Show less" button that calls `setIsExpanded(false)`.
  </action>
  <verify>grep "isExpanded" src/app/page.tsx</verify>
  <done>The user can click to expand and collapse the dashboard list.</done>
</task>

## Success Criteria
- [ ] Table initially displays up to 50 items.
- [ ] The "... and N more entries" text is visually clickable (like a link/button).
- [ ] Clicking the text displays the entire parsed dataset within the scrollable container.
- [ ] A "Show less" button is available when the list is fully expanded to return to the default 50-item view.
