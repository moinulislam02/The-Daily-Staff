export type BodyBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "blockquote"; text: string }
  | { type: "list"; items: string[] };

export interface BodyInput {
  body_blocks?: string[];
  body_markdown?: string;
  body_html?: string;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&mdash;/gi, "—")
    .replace(/&ndash;/gi, "–")
    .replace(/&ldquo;/gi, "“")
    .replace(/&rdquo;/gi, "”")
    .replace(/&lsquo;/gi, "‘")
    .replace(/&rsquo;/gi, "’");
}

function stripTagsAndNormalize(htmlFragment: string): string {
  const withoutTags = htmlFragment.replace(/<[^>]*>/g, " ");
  return decodeHtmlEntities(withoutTags).replace(/\s+/g, " ").trim();
}

function stripInlineMarkdown(line: string): string {
  return line
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/`([^`]+)`/g, "$1")
    .trim();
}

export function parseMarkdownToBlocks(markdown: string): BodyBlock[] {
  const normalized = markdown.replace(/\r\n/g, "\n").trim();
  if (!normalized) return [];

  const blocks: BodyBlock[] = [];
  const lines = normalized.split("\n");
  let paragraphLines: string[] = [];
  let listItems: string[] = [];

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      const text = stripInlineMarkdown(paragraphLines.join(" "));
      if (text) blocks.push({ type: "paragraph", text });
      paragraphLines = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({ type: "list", items: listItems });
      listItems = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    const headingMatch = /^#{1,4}\s+(.+)$/.exec(line);
    if (headingMatch) {
      flushParagraph();
      flushList();
      const text = stripInlineMarkdown(headingMatch[1]);
      if (text) blocks.push({ type: "heading", text });
      continue;
    }

    const quoteMatch = /^>\s*(.+)$/.exec(line);
    if (quoteMatch) {
      flushParagraph();
      flushList();
      const text = stripInlineMarkdown(quoteMatch[1]);
      if (text) blocks.push({ type: "blockquote", text });
      continue;
    }

    const listMatch = /^(?:[-*+]|\d+\.)\s+(.+)$/.exec(line);
    if (listMatch) {
      flushParagraph();
      const text = stripInlineMarkdown(listMatch[1]);
      if (text) listItems.push(text);
      continue;
    }

    flushList();
    paragraphLines.push(line);
  }

  flushParagraph();
  flushList();

  return blocks;
}

export function parseHtmlToBlocks(html: string): BodyBlock[] {
  const sanitized = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");

  const blocks: BodyBlock[] = [];
  const tokenRegex =
    /<(h[1-4]|p|blockquote|ul|ol)[^>]*>([\s\S]*?)<\/\1>/gi;

  let match: RegExpExecArray | null;
  while ((match = tokenRegex.exec(sanitized)) !== null) {
    const tag = match[1].toLowerCase();
    const inner = match[2];

    if (tag === "ul" || tag === "ol") {
      const items: string[] = [];
      const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
      let liMatch: RegExpExecArray | null;
      while ((liMatch = liRegex.exec(inner)) !== null) {
        const text = stripTagsAndNormalize(liMatch[1]);
        if (text) items.push(text);
      }
      if (items.length > 0) {
        blocks.push({ type: "list", items });
      }
      continue;
    }

    const text = stripTagsAndNormalize(inner);
    if (!text) continue;

    if (tag.startsWith("h")) {
      blocks.push({ type: "heading", text });
    } else if (tag === "blockquote") {
      blocks.push({ type: "blockquote", text });
    } else {
      blocks.push({ type: "paragraph", text });
    }
  }

  if (blocks.length === 0) {
    const fallback = stripTagsAndNormalize(sanitized);
    if (fallback) {
      blocks.push({ type: "paragraph", text: fallback });
    }
  }

  return blocks;
}

export function parseArticleBody(input: BodyInput): BodyBlock[] {
  if (Array.isArray(input.body_blocks) && input.body_blocks.length > 0) {
    return input.body_blocks
      .map((item) => stripTagsAndNormalize(item))
      .filter(Boolean)
      .map((text) => ({ type: "paragraph" as const, text }));
  }

  if (input.body_markdown && input.body_markdown.trim().length > 0) {
    return parseMarkdownToBlocks(input.body_markdown);
  }

  if (input.body_html && input.body_html.trim().length > 0) {
    return parseHtmlToBlocks(input.body_html);
  }

  return [];
}

export function blocksToPlainParagraphs(blocks: BodyBlock[]): string[] {
  const result: string[] = [];
  for (const b of blocks) {
    if (b.type === "list") {
      for (const item of b.items) {
        result.push(`• ${item}`);
      }
    } else if (b.text) {
      result.push(b.text);
    }
  }
  return result;
}

export function estimateReadingTimeMinutes(blocks: BodyBlock[]): number {
  let wordCount = 0;
  for (const block of blocks) {
    if (block.type === "list") {
      for (const item of block.items) {
        wordCount += item.split(/\s+/).filter(Boolean).length;
      }
    } else if (block.text) {
      wordCount += block.text.split(/\s+/).filter(Boolean).length;
    }
  }
  return Math.max(1, Math.min(60, Math.ceil(wordCount / 200)));
}
