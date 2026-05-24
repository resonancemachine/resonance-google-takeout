# Role & Context
Act as an expert frontend developer specializing in Next.js (App Router), React, and TypeScript. 
I am building a client-side web application that converts a Google Takeout Search History export file (`My Activity.html`) into individual Markdown (`.md`) files. 

# Tech Stack
* Next.js (React)
* TypeScript
* Tailwind CSS (for UI styling)
* `jszip` and `file-saver` (for bundling and downloading the outputs)

# Core Requirements
Please write the complete code for a Next.js page and any necessary utility functions to achieve the following:

## 1. File Upload UI
* Create a file input or drag-and-drop zone that accepts a `.html` file.

## 2. Parsing Logic (Client-Side)
* When the file is uploaded, use the browser's `DOMParser` to read the HTML content. 
* Look for the specific structure Google Takeout uses for search activity (typically nested `div`s with classes like `mdl-grid`, `content-cell`, etc.). 
* Extract two pieces of data for each entry:
  - **Search Query:** The text of what was searched.
  - **Date:** The timestamp of the search.

## 3. Data Transformation & Output Format
* Convert the extracted data into separate Markdown files.
* **Filename formatting:** Extract the date in `YYYY-MM-DD` format and combine it with a kebab-case version of the search query. 
  - *Example:* `2026-05-20-fraud-data-science-career-session.md`
  - *Edge Case Handling:* If multiple searches yield the exact same filename on the same day, append a numerical index or the time to the filename to prevent overwriting.
* **File Content:** The `.md` file should contain the original query as an `h1` heading and the exact date/time.

## 4. Dashboard UI
* Below the upload field, display a summary dashboard (a table or styled list).
* **Summary Metrics:** Show the total number of Google queries successfully parsed and converted.
* **Details Table:** Display a table listing the newly generated `Filename` (Title) and the `Date` for each item. 

## 5. Export Functionality
* Include a "Download All (.zip)" button.
* When clicked, use `jszip` to package all the generated `.md` files into a single zip archive and trigger a download for the user.

## Instructions for Output
1. Provide the necessary terminal commands to install the required dependencies (e.g., `jszip`, `file-saver`, and their types).
2. Provide the TypeScript interfaces/types for the parsed data state.
3. Provide the utility function for parsing the HTML and sanitizing the filenames.
4. Provide the fully functional Next.js React component that ties the UI, state, and logic together. Ensure the code is robust, handles potential parsing errors gracefully, and includes helpful loading states during file processing.