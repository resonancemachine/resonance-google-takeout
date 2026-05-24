---
phase: 1
plan: 1
wave: 1
---

# Plan 1.1: Project Setup and Dependencies

## Objective
Initialize the Next.js project with TypeScript and Tailwind CSS, install necessary libraries for file processing, and create the basic UI shell layout.

## Context
- .gsd/SPEC.md
- .gsd/ROADMAP.md

## Tasks

<task type="auto">
  <name>Initialize Next.js Project</name>
  <files>package.json, next.config.mjs, src/</files>
  <action>
    Run `npx --yes create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm` to scaffold the project in the current directory. 
    NOTE: If `create-next-app` complains about existing files in the directory (like `sample/` or `.gsd/`), scaffold into a temporary directory (e.g., `temp-next`), move its contents (including hidden files like `.gitignore`) to the root, and delete the temporary directory.
  </action>
  <verify>test -f package.json && test -d src/app</verify>
  <done>Next.js project is fully scaffolded in the root directory.</done>
</task>

<task type="auto">
  <name>Install Additional Dependencies</name>
  <files>package.json</files>
  <action>
    Run `npm install jszip file-saver` and `npm install -D @types/jszip @types/file-saver`.
  </action>
  <verify>grep -q "jszip" package.json && grep -q "file-saver" package.json</verify>
  <done>Dependencies and their types are added to package.json and installed.</done>
</task>

<task type="auto">
  <name>Create Basic UI Shell</name>
  <files>src/app/page.tsx, src/app/layout.tsx</files>
  <action>
    Modify `src/app/page.tsx` to include a basic responsive Tailwind container with a header ("Google Takeout Search History Converter"), a placeholder for the upload area, and a placeholder for the dashboard. Remove the default Next.js boilerplate.
  </action>
  <verify>grep -q "Google Takeout" src/app/page.tsx</verify>
  <done>The main page renders a clean layout ready for component integration.</done>
</task>

## Success Criteria
- [ ] `package.json` exists with Next.js, Tailwind, `jszip`, and `file-saver`.
- [ ] `src/app/page.tsx` contains the updated basic layout without boilerplate.
