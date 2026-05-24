export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-sm py-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-teal-600 tracking-tight">Google Takeout Search History Converter</h1>
          <p className="text-sm text-gray-500 mt-2">Convert your 'My Activity.html' into separate Markdown files easily.</p>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-8">
        <section className="bg-white shadow-sm rounded-xl p-8 border border-gray-100">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="bg-teal-100 text-teal-800 rounded-full w-8 h-8 flex items-center justify-center text-sm">1</span>
            Upload Search History
          </h2>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center text-gray-500 hover:bg-gray-50 transition-colors cursor-pointer">
            <p className="text-lg">Drag and drop your <code className="bg-gray-100 px-2 py-1 rounded text-teal-600">My Activity.html</code> file here</p>
            <p className="text-sm mt-2">or click to browse</p>
          </div>
        </section>

        <section className="bg-white shadow-sm rounded-xl p-8 border border-gray-100">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="bg-teal-100 text-teal-800 rounded-full w-8 h-8 flex items-center justify-center text-sm">2</span>
            Dashboard
          </h2>
          <div className="bg-gray-50 rounded-xl text-center text-gray-400 py-16 border border-gray-200">
            <p>Your parsed queries will appear here.</p>
          </div>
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
