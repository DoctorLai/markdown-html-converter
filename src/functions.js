import DOMPurify from "dompurify";
import { marked } from "marked";

// A <style> tag would restyle the whole app, not only the preview.
export function sanitizeHtml(html) {
  return DOMPurify.sanitize(html, { FORBID_TAGS: ["style"] });
}

export function convertMarkdownToHtml(markdown) {
  try {
    return sanitizeHtml(marked(markdown));
  } catch (err) {
    throw new Error("Markdown parse error: " + err.message, { cause: err });
  }
}
