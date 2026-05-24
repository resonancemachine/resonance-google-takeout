import { ParsedSearch } from './types';

export function parseGoogleActivity(htmlString: string): ParsedSearch[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, 'text/html');
  const results: ParsedSearch[] = [];

  const outerCells = doc.querySelectorAll('.outer-cell');
  
  outerCells.forEach((cell) => {
    // Only process cells that are "Search" activity. The header-cell usually says "Search"
    const headerTitle = cell.querySelector('.header-cell .mdl-typography--title');
    if (!headerTitle || !headerTitle.textContent?.trim().startsWith('Search')) {
      return;
    }

    // The first content-cell contains the query and date
    const contentCell = cell.querySelector('.content-cell');
    if (!contentCell) return;

    // The query is usually inside the first <a> tag
    const linkTag = contentCell.querySelector('a');
    if (!linkTag) return;

    const query = linkTag.textContent?.trim();
    if (!query) return;

    // The timestamp is usually a text node following a <br> after the <a> tag.
    let dateStr = '';
    let foundBr = false;
    for (const node of Array.from(contentCell.childNodes)) {
      if (node.nodeName === 'BR') {
        foundBr = true;
      } else if (foundBr && node.nodeType === Node.TEXT_NODE) {
        const text = node.nodeValue?.trim();
        if (text) {
          dateStr = text;
          break;
        }
      }
    }

    if (!dateStr) return;

    // Remove zero-width spaces and unusual whitespace chars that Google sometimes uses
    dateStr = dateStr.replace(/[\u202F\u200B]/g, ' '); 
    const parsedDate = new Date(dateStr);

    if (!isNaN(parsedDate.getTime())) {
      results.push({
        query,
        date: parsedDate,
      });
    }
  });

  return results;
}
