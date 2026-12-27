export type InlineSegment =
  | { type: "text"; text: string }
  | { type: "link"; text: string; href: string };

export type BodyBlock =
  | { type: "paragraph"; text: string; segments?: InlineSegment[] }
  | { type: "heading"; text: string; level: 2 | 3; id: string }
  | { type: "blockquote"; text: string }
  | { type: "list"; items: string[]; itemSegments?: InlineSegment[][] };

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

function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  if (trimmed.startsWith("#")) return true;
  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:" ||
      parsed.protocol === "mailto:"
    );
  } catch {
    return false;
  }
}

function stripInlineFormattingOnly(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/`([^`]+)`/g, "$1");
}

function stripInlineMarkdown(line: string): string {
  return stripInlineFormattingOnly(line)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim();
}

function parseInlineMarkdownSegments(line: string): InlineSegment[] {
  const cleaned = stripInlineFormattingOnly(line).trim();
  if (!cleaned) return [];

  const segments: InlineSegment[] = [];
  const linkRegex = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(cleaned)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: "text",
        text: cleaned.slice(lastIndex, match.index),
      });
    }
    const label = match[1].trim();
    const href = match[2].trim();
    if (label && isSafeHref(href)) {
      segments.push({ type: "link", text: label, href });
    } else if (label) {
      segments.push({ type: "text", text: label });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < cleaned.length) {
    segments.push({ type: "text", text: cleaned.slice(lastIndex) });
  }

  return segments.length > 0 ? segments : [{ type: "text", text: cleaned }];
}

function parseInlineHtmlSegments(htmlFragment: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  const anchorRegex =
    /<a\s+[^>]*href=(["'])([^"']+)\1[^>]*>([\s\S]*?)<\/a>/gi;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = anchorRegex.exec(htmlFragment)) !== null) {
    if (match.index > lastIndex) {
      const before = decodeHtmlEntities(
        htmlFragment.slice(lastIndex, match.index).replace(/<[^>]*>/g, " ")
      ).replace(/\s+/g, " ");
      if (before) {
        segments.push({ type: "text", text: before });
      }
    }
    const href = decodeHtmlEntities(match[2]).trim();
    const label = stripTagsAndNormalize(match[3]);
    if (label && isSafeHref(href)) {
      segments.push({ type: "link", text: label, href });
    } else if (label) {
      segments.push({ type: "text", text: label });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < htmlFragment.length) {
    const after = decodeHtmlEntities(
      htmlFragment.slice(lastIndex).replace(/<[^>]*>/g, " ")
    ).replace(/\s+/g, " ");
    if (after) {
      segments.push({ type: "text", text: after });
    }
  }

  if (segments.length === 0) {
    const plain = stripTagsAndNormalize(htmlFragment);
    return plain ? [{ type: "text", text: plain }] : [];
  }

  // Trim leading/trailing whitespace on boundary text nodes
  if (segments[0]?.type === "text") {
    segments[0] = { type: "text", text: segments[0].text.trimStart() };
  }
  const last = segments[segments.length - 1];
  if (last?.type === "text") {
    segments[segments.length - 1] = {
      type: "text",
      text: last.text.trimEnd(),
    };
  }

  return segments.filter((s) => s.text.length > 0);
}

function makeHeadingId(text: string, used: Set<string>, index: number): string {
  const base =
    text
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\u0980-\u09ff]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || `section-${index + 1}`;

  let candidate = base;
  let suffix = 2;
  while (used.has(candidate)) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
  used.add(candidate);
  return candidate;
}

export function parseMarkdownToBlocks(markdown: string): BodyBlock[] {
  const normalized = markdown.replace(/\r\n/g, "\n").trim();
  if (!normalized) return [];

  const blocks: BodyBlock[] = [];
  const usedHeadingIds = new Set<string>();
  const lines = normalized.split("\n");
  let paragraphLines: string[] = [];
  let listItems: string[] = [];
  let listItemSegments: InlineSegment[][] = [];

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      const joined = paragraphLines.join(" ");
      const text = stripInlineMarkdown(joined);
      if (text) {
        const segments = parseInlineMarkdownSegments(joined);
        blocks.push({ type: "paragraph", text, segments });
      }
      paragraphLines = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({
        type: "list",
        items: listItems,
        itemSegments: listItemSegments,
      });
      listItems = [];
      listItemSegments = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(line);
    if (headingMatch) {
      flushParagraph();
      flushList();
      const level: 2 | 3 = headingMatch[1].length >= 3 ? 3 : 2;
      const text = stripInlineMarkdown(headingMatch[2]);
      if (text) {
        blocks.push({
          type: "heading",
          text,
          level,
          id: makeHeadingId(text, usedHeadingIds, blocks.length),
        });
      }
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
      const rawItem = listMatch[1];
      const text = stripInlineMarkdown(rawItem);
      if (text) {
        listItems.push(text);
        listItemSegments.push(parseInlineMarkdownSegments(rawItem));
      }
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
  const usedHeadingIds = new Set<string>();
  const tokenRegex = /<(h[1-4]|p|blockquote|ul|ol)[^>]*>([\s\S]*?)<\/\1>/gi;

  let match: RegExpExecArray | null;
  while ((match = tokenRegex.exec(sanitized)) !== null) {
    const tag = match[1].toLowerCase();
    const inner = match[2];

    if (tag === "ul" || tag === "ol") {
      const items: string[] = [];
      const itemSegments: InlineSegment[][] = [];
      const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
      let liMatch: RegExpExecArray | null;
      while ((liMatch = liRegex.exec(inner)) !== null) {
        const text = stripTagsAndNormalize(liMatch[1]);
        if (text) {
          items.push(text);
          itemSegments.push(parseInlineHtmlSegments(liMatch[1]));
        }
      }
      if (items.length > 0) {
        blocks.push({ type: "list", items, itemSegments });
      }
      continue;
    }

    const text = stripTagsAndNormalize(inner);
    if (!text) continue;

    if (tag.startsWith("h")) {
      const level: 2 | 3 = tag === "h3" || tag === "h4" ? 3 : 2;
      blocks.push({
        type: "heading",
        text,
        level,
        id: makeHeadingId(text, usedHeadingIds, blocks.length),
      });
    } else if (tag === "blockquote") {
      blocks.push({ type: "blockquote", text });
    } else {
      blocks.push({
        type: "paragraph",
        text,
        segments: parseInlineHtmlSegments(inner),
      });
    }
  }

  if (blocks.length === 0) {
    const fallback = stripTagsAndNormalize(sanitized);
    if (fallback) {
      blocks.push({
        type: "paragraph",
        text: fallback,
        segments: parseInlineHtmlSegments(sanitized),
      });
    }
  }

  return blocks;
}

export function parseArticleBody(input: BodyInput): BodyBlock[] {
  if (Array.isArray(input.body_blocks) && input.body_blocks.length > 0) {
    return input.body_blocks
      .map((item) => stripTagsAndNormalize(item))
      .filter(Boolean)
      .map((text) => ({
        type: "paragraph" as const,
        text,
        segments: parseInlineMarkdownSegments(text),
      }));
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
