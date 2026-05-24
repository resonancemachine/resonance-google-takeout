import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { TransformedFile } from './types';

export async function exportToZip(files: TransformedFile[]): Promise<void> {
  const zip = new JSZip();

  // Add each markdown file to the zip
  for (const file of files) {
    zip.file(file.filename, file.content);
  }

  // Generate the zip blob
  const content = await zip.generateAsync({ type: 'blob' });

  // Trigger download
  saveAs(content, 'google-takeout-search-md.zip');
}
