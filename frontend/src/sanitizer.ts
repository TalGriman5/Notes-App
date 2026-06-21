export function sanitizeHtml(rawHtml: any): string {
  // return empty string for non-string inputs
  if (typeof rawHtml !== 'string') {
    return '';
  }

  try {
    // We use the browser's built-in DOMParser to safely read the HTML
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawHtml, 'text/html');

    // 1. Drop tags the browser uses to execute code
    const forbiddenTags = ['script', 'iframe', 'object', 'embed', 'style'];
    const elements = doc.body.querySelectorAll('*');

    elements.forEach((el) => {
      const tagName = el.tagName.toLowerCase();
      
      if (forbiddenTags.includes(tagName)) {
        el.remove();
        return; // skip to the next element
      }

      // 2. Drop event-handler attributes (onclick, onerror, etc.)
      const attributes = el.attributes;
      for (let i = attributes.length - 1; i >= 0; i--) {
        const attr = attributes[i];
        const attrName = attr.name.toLowerCase();

        // if the attribute starts with 'on', it's dangerous
        if (attrName.startsWith('on')) {
          el.removeAttribute(attrName);
        }

        // 3. Reject URL schemes that can execute code
        if (attrName === 'href' || attrName === 'src') {
          const urlValue = attr.value.trim().toLowerCase();
          if (urlValue.startsWith('javascript:') || urlValue.startsWith('data:')) {
            el.removeAttribute(attrName);
          }
        }
      }
    });

    return doc.body.innerHTML;
  } catch (error) {
    // degrades gracefully on parse errors
    return '';
  }
}