'use client';

import { useState } from 'react';
import FileUpload from '@/components/FileUpload';
import DashboardSummary from '@/components/DashboardSummary';
import { parseGoogleActivity } from '@/lib/parser';
import { transformToMarkdown } from '@/lib/transformer';
import { exportToZip } from '@/lib/export';
import { ParsedSearch, TransformedFile } from '@/lib/types';

export default function Home() {
  const [parsedData, setParsedData] = useState<ParsedSearch[]>([]);
  const [transformedFiles, setTransformedFiles] = useState<TransformedFile[]>([]);
  const [isParsing, setIsParsing] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleFileSelect = async (file: File) => {
    setIsParsing(true);
    setFileName(file.name);
    
    try {
      const text = await file.text();
      // Use setTimeout to allow UI to update to loading state before heavy parsing
      setTimeout(async () => {
        try {
          const results = parseGoogleActivity(text);
          setParsedData(results);
          if (results.length === 0) {
            alert("No search activity found. Are you sure this is a 'My Activity.html' file from Google Takeout's Search history?");
            setIsParsing(false);
            return;
          }
          
          setIsParsing(false);
          setIsSummarizing(true);
          
          const transformed = await transformToMarkdown(results);
          setTransformedFiles(transformed);
          
          setIsSummarizing(false);
        } catch (err) {
          console.error("Parsing error", err);
          alert("Failed to parse the file. It might be corrupted or in an unsupported format.");
          setIsParsing(false);
          setIsSummarizing(false);
        }
      }, 50);
    } catch (err) {
      console.error("File reading error", err);
      alert("Failed to read the file.");
      setIsParsing(false);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    // Use setTimeout to allow the UI to re-render the button into loading state
    setTimeout(async () => {
      try {
        await exportToZip(transformedFiles);
      } catch (err) {
        console.error("Export error", err);
        alert("Failed to export ZIP file.");
      } finally {
        setIsExporting(false);
      }
    }, 50);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow-sm py-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-teal-600 tracking-tight">Google Takeout Search History Converter</h1>
          <p className="text-sm text-gray-500 mt-2">Convert your 'My Activity.html' into separate Markdown files easily.</p>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-8">
        <section className="bg-white shadow-sm rounded-xl p-8 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <span className="bg-teal-100 text-teal-800 rounded-full w-8 h-8 flex items-center justify-center text-sm">1</span>
              Upload Search History
            </h2>
            {fileName && !isParsing && (
              <span className="text-sm bg-green-50 text-green-700 px-3 py-1 rounded-full border border-green-200">
                Loaded: {fileName} ({parsedData.length} entries)
              </span>
            )}
          </div>
          
          {(isParsing || isSummarizing) ? (
            <div className="border-2 border-dashed border-teal-200 rounded-xl p-12 text-center text-teal-600 bg-teal-50 flex flex-col items-center justify-center">
              <svg className="animate-spin h-8 w-8 mb-4 text-teal-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p className="font-medium text-lg">
                {isSummarizing ? "Using AI to summarize long queries..." : "Parsing your search history..."}
              </p>
              <p className="text-sm opacity-80 mt-1">This might take a moment.</p>
            </div>
          ) : (
            <FileUpload onFileSelect={handleFileSelect} />
          )}
        </section>

        <section className="bg-white shadow-sm rounded-xl p-8 border border-gray-100 flex-1 flex flex-col">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="bg-teal-100 text-teal-800 rounded-full w-8 h-8 flex items-center justify-center text-sm">2</span>
            Dashboard
          </h2>
          
          {(parsedData.length > 0 && !isSummarizing) ? (
            <div className="flex-1 flex flex-col">
              <DashboardSummary searches={parsedData} />
              
              <div className="flex-1 border border-gray-200 rounded-xl overflow-hidden flex flex-col">
                <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex justify-between items-center">
                  <h3 className="font-medium text-gray-700">Preview ({parsedData.length} entries)</h3>
                  <button
                    onClick={handleExport}
                    disabled={isExporting}
                    className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isExporting ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Zipping...
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                        </svg>
                        Download ZIP
                      </>
                    )}
                  </button>
                </div>
                <div className="overflow-auto flex-1 max-h-[400px] p-0">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50 sticky top-0">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Query</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Filename</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {transformedFiles.slice(0, isExpanded ? transformedFiles.length : 50).map((file, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {parsedData[idx]?.date.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900 font-medium truncate max-w-md" title={file.originalQuery}>
                            {file.originalQuery}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500 font-mono">
                            {file.filename}
                          </td>
                        </tr>
                      ))}
                      {!isExpanded && parsedData.length > 50 && (
                        <tr>
                          <td colSpan={3} className="px-6 py-4 text-center text-sm bg-gray-50">
                            <button 
                              onClick={() => setIsExpanded(true)}
                              className="text-teal-600 hover:text-teal-700 hover:underline focus:outline-none font-medium italic cursor-pointer transition-colors"
                            >
                              ... and {parsedData.length - 50} more entries. Click to show all.
                            </button>
                          </td>
                        </tr>
                      )}
                      {isExpanded && parsedData.length > 50 && (
                        <tr>
                          <td colSpan={3} className="px-6 py-4 text-center text-sm bg-gray-50">
                            <button 
                              onClick={() => setIsExpanded(false)}
                              className="text-gray-500 hover:text-gray-700 hover:underline focus:outline-none font-medium transition-colors"
                            >
                              Show less
                            </button>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-xl text-center text-gray-400 py-16 border border-gray-200 flex-1 flex flex-col items-center justify-center">
              <svg className="w-12 h-12 text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              <p>Your parsed queries will appear here after upload.</p>
            </div>
          )}
        </section>
      </main>

      <footer className="bg-white border-t py-8 mt-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm">
          Built with Next.js and Tailwind CSS
        </div>
      </footer>
    </div>
  );
}
