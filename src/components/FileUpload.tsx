'use client';

import React, { useCallback, useState } from 'react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

export default function FileUpload({ onFileSelect }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.name.endsWith('.html')) {
        onFileSelect(file);
      } else {
        alert('Please upload an HTML file.');
      }
    }
  }, [onFileSelect]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  }, [onFileSelect]);

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors cursor-pointer relative ${
        isDragging 
          ? 'border-teal-500 bg-teal-50 text-teal-700' 
          : 'border-gray-300 hover:bg-gray-50 text-gray-500'
      }`}
    >
      <input 
        type="file" 
        accept=".html" 
        onChange={handleFileChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        title="Upload My Activity.html"
      />
      <p className="text-lg">Drag and drop your <code className="bg-gray-100 px-2 py-1 rounded text-teal-600 border border-gray-200">My Activity.html</code> file here</p>
      <p className="text-sm mt-2 opacity-75">or click to browse</p>
    </div>
  );
}
