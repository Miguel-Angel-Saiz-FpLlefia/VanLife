import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const sourcePath = path.join(projectRoot, "scripts", "stitch-source.json");
const outputDir = path.join(projectRoot, "src", "content", "stitch");

const headRegex = /<head[^>]*>([\s\S]*?)<\/head>/i;
const bodyRegex = /<body[^>]*>([\s\S]*?)<\/body>/i;
const styleRegex = /<style[^>]*>([\s\S]*?)<\/style>/gi;
const scriptRegex = /<script[^>]*>([\s\S]*?)<\/script>/gi;
const linkStylesheetRegex = /<link[^>]*rel=["']stylesheet["'][^>]*>/gi;
const hrefRegex = /href=["']([^"']+)["']/i;

const raw = await readFile(sourcePath, "utf8");
const screens = JSON.parse(raw);

if (!Array.isArray(screens)) {
  throw new Error("Invalid stitch-source.json format.");
}

const screenUrlMap = new Map();
const screenParamMap = new Map();

for (const screen of screens) {
  if (!screen.url || !screen.slug) {
    continue;
  }

  screenUrlMap.set(stripHash(screen.url), screen.slug);

  try {
    const parsed = new URL(screen.url);
    const cParam = parsed.searchParams.get("c");
    if (cParam) {
      screenParamMap.set(cParam, screen.slug);
    }
  } catch {
    // Ignore malformed URLs.
  }
}

await mkdir(outputDir, { recursive: true });

for (const screen of screens) {
  if (!screen.url || !screen.slug) {
    continue;
  }

  const response = await fetch(screen.url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${screen.slug} (${response.status}).`);
  }

  const html = await response.text();
  const extracted = extractHtml(html);
  const externalCss = await fetchExternalCss(extracted.cssLinks, screen.url);
  const body = rewriteLinks(extracted.body, screenUrlMap, screenParamMap);
  const css = [extracted.css, externalCss].filter(Boolean).join("\n");

  await writeFile(path.join(outputDir, `${screen.slug}.html`), body, "utf8");
  await writeFile(path.join(outputDir, `${screen.slug}.css`), css, "utf8");

  console.log(`Saved ${screen.slug}`);
}

function extractHtml(html) {
  const headMatch = html.match(headRegex);
  const bodyMatch = html.match(bodyRegex);
  const head = headMatch?.[1] ?? "";
  const body = bodyMatch?.[1] ?? html;

  const cssChunks = collectStyleBlocks(`${head}\n${body}`);
  const cssLinks = collectStylesheetLinks(head);
  const cleanedBody = stripTags(body, [
    styleRegex,
    scriptRegex,
    linkStylesheetRegex,
  ]);

  return {
    body: cleanedBody.trim(),
    css: cssChunks.join("\n"),
    cssLinks,
  };
}

function collectStyleBlocks(html) {
  const chunks = [];
  styleRegex.lastIndex = 0;
  let match = null;

  while ((match = styleRegex.exec(html)) !== null) {
    const content = match[1]?.trim();
    if (content) {
      chunks.push(content);
    }
  }

  return chunks;
}

function collectStylesheetLinks(head) {
  const links = new Set();
  linkStylesheetRegex.lastIndex = 0;
  let match = null;

  while ((match = linkStylesheetRegex.exec(head)) !== null) {
    const linkTag = match[0];
    const hrefMatch = linkTag.match(hrefRegex);
    const href = hrefMatch?.[1];
    if (href) {
      links.add(href);
    }
  }

  return Array.from(links);
}

async function fetchExternalCss(urls, baseUrl) {
  const uniqueUrls = Array.from(
    new Set(
      urls.map((href) => {
        try {
          return new URL(href, baseUrl).toString();
        } catch {
          return href;
        }
      }),
    ),
  );

  const responses = await Promise.all(
    uniqueUrls.map(async (href) => {
      try {
        const res = await fetch(href);
        if (!res.ok) {
          return "";
        }

        return await res.text();
      } catch {
        return "";
      }
    }),
  );

  return responses.filter(Boolean).join("\n");
}

function stripTags(source, patterns) {
  return patterns.reduce((result, pattern) => {
    const safePattern = new RegExp(pattern.source, pattern.flags);
    return result.replace(safePattern, "");
  }, source);
}

function rewriteLinks(body, urlMap, paramMap) {
  return body.replace(/href=["']([^"']+)["']/gi, (match, href) => {
    if (shouldIgnoreHref(href)) {
      return match;
    }

    const resolvedSlug = resolveSlugFromHref(href, urlMap, paramMap);

    if (!resolvedSlug) {
      return match;
    }

    const target = resolvedSlug === "home" ? "/" : `/${resolvedSlug}`;
    return `href="${target}"`;
  });
}

function resolveSlugFromHref(href, urlMap, paramMap) {
  const direct = urlMap.get(stripHash(href));
  if (direct) {
    return direct;
  }

  try {
    const parsed = new URL(href, "https://contribution.usercontent.google.com");
    if (parsed.hostname !== "contribution.usercontent.google.com") {
      return undefined;
    }

    const cParam = parsed.searchParams.get("c");
    if (!cParam) {
      return undefined;
    }

    return paramMap.get(cParam);
  } catch {
    return undefined;
  }
}

function shouldIgnoreHref(href) {
  return (
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("javascript:")
  );
}

function stripHash(value) {
  return value.split("#")[0] ?? value;
}
