// Stops users from injecting their own HTML (also escapes quotes, so URLs can't break out of href="...")
function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// "Hello World!" -> "hello-world"
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[`*_]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

// Formatting INSIDE one line: code, links, bold, italic
function convertInline(text, options) {
  let html = escapeHtml(text);

  // 1. Hide inline code first, so ** or * inside code is not changed
  const codes = [];
  html = html.replace(/`([^`]+)`/g, (_, code) => {
    codes.push(code);
    return `@@CODE${codes.length - 1}@@`;
  });

  // 2. Links (only safe links allowed)
  const rel = options.addNoopener ? ' rel="noopener noreferrer"' : "";
  html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, url) => {
    if (!/^(https?:\/\/|mailto:|\/|#)/i.test(url)) return match;
    return `<a href="${url}"${rel}>${label}</a>`;
  });

  // 3. Bold first, then italic
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
  html = html.replace(/(^|[^\w])_(.+?)_(?=[^\w]|$)/g, "$1<em>$2</em>");

  // 4. Put the code back
  html = html.replace(/@@CODE(\d+)@@/g, (_, i) => `<code>${codes[i]}</code>`);

  // Optional: remove emojis
  if (options.removeEmojis) {
    html = html.replace(/\p{Extended_Pictographic}\uFE0F?/gu, "").replace(/ {2,}/g, " ");
  }

  return html;
}

// Whole lines: headings and paragraphs
function markdownToHtml(markdown, options = {}) {
  const lines = String(markdown).replace(/\r\n/g, "\n").split("\n");
  const output = [];
  let paragraph = [];

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      output.push(`<p>${convertInline(paragraph.join(" "), options)}</p>`);
      paragraph = [];
    }
  };

  for (const line of lines) {
    const heading = line.match(/^(#{1,3})\s+(.+)$/);

    if (heading) {
      flushParagraph();
      const level = heading[1].length;
      const idAttr = options.addHeadingIds ? ` id="${slugify(heading[2])}"` : "";
      output.push(`<h${level}${idAttr}>${convertInline(heading[2], options)}</h${level}>`);
    } else if (line.trim() === "") {
      flushParagraph();
    } else {
      paragraph.push(line.trim());
    }
  }

  flushParagraph();
  return output.join("\n");
}

module.exports = { markdownToHtml };
