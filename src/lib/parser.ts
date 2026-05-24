import { ParsedSearch } from './types';

export function parseGoogleActivity(htmlString: string): ParsedSearch[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, 'text/html');
  const results: ParsedSearch[] = [];

  const outerCells = doc.querySelectorAll('.outer-cell');
  
  outerCells.forEach((cell) => {
    // Process cells for "Search" and "AI Mode" activity
    const headerTitle = cell.querySelector('.header-cell .mdl-typography--title');
    if (!headerTitle) return;
    const titleText = headerTitle.textContent?.trim() || '';
    if (!titleText.startsWith('Search') && !titleText.startsWith('AI Mode')) {
      return;
    }

    // The first content-cell contains the query and date
    const contentCell = cell.querySelector('.content-cell');
    if (!contentCell) return;

    // The query is usually inside the first <a> tag (Search), but sometimes it's plain text (AI Mode)
    let query = '';
    const linkTag = contentCell.querySelector('a');
    
    if (linkTag) {
      query = linkTag.textContent?.trim() || '';
    } else {
      const firstNode = contentCell.childNodes[0];
      if (firstNode && firstNode.nodeType === Node.TEXT_NODE) {
        const text = firstNode.nodeValue || '';
        if (text.includes('Searched for')) {
          query = text.replace(/Searched for[\s\u00A0]*/i, '').trim();
        } else if (text.includes('Said ')) {
          query = text.replace(/Said[\s\u00A0]*/i, '').trim();
        } else {
          query = text.trim();
        }
      }
    }

    if (!query) return;

    // The timestamp is usually a text node following a <br> after the <a> tag.
    let dateStr = '';
    let foundBr = false;
    let dateNodeIndex = -1;
    for (let i = 0; i < contentCell.childNodes.length; i++) {
      const node = contentCell.childNodes[i];
      if (node.nodeName === 'BR') {
        foundBr = true;
      } else if (foundBr && node.nodeType === Node.TEXT_NODE) {
        const text = node.nodeValue?.trim();
        if (text) {
          dateStr = text;
          dateNodeIndex = i;
          break;
        }
      }
    }

    if (!dateStr) return;

    let detailsHtml = '';
    if (dateNodeIndex !== -1 && dateNodeIndex + 1 < contentCell.childNodes.length) {
      for (let i = dateNodeIndex + 1; i < contentCell.childNodes.length; i++) {
        const n = contentCell.childNodes[i];
        if (n.nodeName === 'BR' && i === dateNodeIndex + 1) continue; // Skip first trailing BR
        if (n.nodeType === Node.ELEMENT_NODE) {
          detailsHtml += (n as Element).outerHTML;
        } else if (n.nodeType === Node.TEXT_NODE) {
          detailsHtml += n.nodeValue || '';
        }
      }
    }

    // Remove zero-width spaces and unusual whitespace chars that Google sometimes uses
    dateStr = dateStr.replace(/[\u202F\u200B]/g, ' '); 
    const parsedDate = new Date(dateStr);

    if (!isNaN(parsedDate.getTime())) {
      results.push({
        query,
        date: parsedDate,
        detailsHtml: detailsHtml.trim(),
      });
    }
  });

  return results;
}
