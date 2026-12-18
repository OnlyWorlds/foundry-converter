/**
 * A page's HTML as a tree, cut and turned into Markdown, with no DOM: the SDK's own
 * parser (parseHtml) and its own Markdown writer for a tree (htmlTreeToMarkdown, exactly
 * what htmlToMarkdown writes; both exported by @onlyworlds/sdk/convert since 4.260.0), so
 * node runs the shipped code.
 *
 * Unrevealed secret sections are taken out of the tree before any Markdown is written,
 * links are rewritten in the tree first, and pictures that are not https never cross.
 */
import { parseHtml, htmlTreeToMarkdown, escapeLinkLabel } from "../../lib/ow-sdk.js";
import { stripHiddenDcs, rollLabels } from "./enrichers.js";

export function parse(html) {
  return parseHtml(String(html ?? ""));
}

/** The tree as Markdown, exactly as htmlToMarkdown writes it. */
export function toMarkdown(node) {
  return htmlTreeToMarkdown(node);
}

/** A class attribute's tokens as written: split on ASCII whitespace, case kept (a class
 *  selector is case-sensitive in a standards-mode page). */
function classTokens(node) {
  return (node.attrs.get("class") ?? "").split(/[ \t\n\f\r]+/).filter(Boolean);
}

function classes(node) {
  return classTokens(node).map((c) => c.toLowerCase());
}

function isNode(c) {
  return typeof c !== "string";
}

/**
 * Take every unrevealed secret out of the tree, returning the removed nodes in order.
 * Foundry removes `section.secret:not(.revealed)` (text-editor.mjs l.133); this takes
 * any element whose class list holds "secret" in any case (stricter), unless it holds
 * "revealed" exactly as Foundry's selector matches it (case-sensitive: "Revealed" is
 * still a secret to Foundry, so it is one here).
 */
export function takeSecrets(node) {
  const taken = [];
  const walk = (n) => {
    const kept = [];
    for (const c of n.children) {
      if (isNode(c)) {
        if (classes(c).includes("secret") && !classTokens(c).includes("revealed")) {
          taken.push(c);
          continue;
        }
        walk(c);
      }
      kept.push(c);
    }
    n.children = kept;
  };
  walk(node);
  return taken;
}

/** A fragment root around nodes, for Markdown of what was taken. */
export function fragment(children) {
  return { tag: "root", attrs: new Map(), children: [...children] };
}

/** True for an address that may cross: https only. */
export function crossingUrl(src) {
  return typeof src === "string" && /^https:\/\//i.test(src.trim());
}

/** How a picture address that may not cross is counted. */
export function pictureKind(src) {
  const s = String(src ?? "").trim();
  if (/^data:/i.test(s)) return "data";
  if (/^https:\/\//i.test(s)) return "https";
  if (/^http:\/\//i.test(s)) return "http";
  return "local";
}

const DROP_TAGS = new Set(["script", "style", "template", "noscript", "iframe", "object", "embed", "title", "textarea", "input", "select", "button"]);

/** An element the page does not show: a hidden attribute, or display:none in its style. */
function notShown(node) {
  if (node.attrs.has("hidden")) return true;
  return /(^|;)\s*display\s*:\s*none\s*(!important\s*)?(;|$)/i.test(node.attrs.get("style") ?? "");
}

/**
 * Take out what never crosses: script-like tags (their text would reach the Markdown,
 * the SDK writer emits it), elements the page does not show (a player's client
 * receives them, the page hides them), pictures that are not https
 * (counted), and links whose address is not http(s) or ow:// (unwrapped to their text;
 * an ow: address is written in lower case, so the last scrub reads every spelling).
 */
export function dropUnsafe(node, counts) {
  const walk = (n) => {
    const kept = [];
    for (const c of n.children) {
      if (!isNode(c)) { kept.push(c); continue; }
      if (DROP_TAGS.has(c.tag) || notShown(c)) continue;
      if (c.tag === "img" || c.tag === "source" || c.tag === "video" || c.tag === "audio") {
        const src = c.attrs.get("src") ?? "";
        if (c.tag === "img" && crossingUrl(src)) { kept.push(c); continue; }
        if (c.tag === "img" || src) {
          const kind = pictureKind(src);
          if (kind === "data") counts.dataPictures++;
          else counts.localPictures++;
        }
        if (c.tag === "video" || c.tag === "audio") { walk(c); kept.push(...c.children); }
        continue;
      }
      if (c.tag === "a") {
        const href = (c.attrs.get("href") ?? "").trim();
        if (/^ow:/i.test(href)) c.attrs.set("href", href.toLowerCase());
        else if (href && !/^https?:\/\//i.test(href)) {
          if (/^data:/i.test(href)) counts.dataPictures++;
          c.attrs.delete("href");
        }
      }
      walk(c);
      kept.push(c);
    }
    n.children = kept;
  };
  walk(node);
}

/** The three blocks the import module generates on a page: the field list, the Connections section, the metadata. */
export function dropImportBlocks(node) {
  let dlTaken = false;
  node.children = node.children.filter((c) => {
    if (!isNode(c)) return true;
    const cls = classes(c);
    if (c.tag === "section" && cls.includes("ow-connections")) return false;
    if (c.tag === "details" && cls.includes("ow-metadata")) return false;
    if (c.tag === "dl" && !c.attrs.has("class") && !dlTaken) { dlTaken = true; return false; }
    return true;
  });
}

// Foundry's content-link pattern (text-editor.mjs l.203-204, CONST.DOCUMENT_LINK_TYPES
// constants.mjs l.497) and its embed pattern (l.218), in one pass.
const LINK_TYPES = ["Actor", "Cards", "Item", "Scene", "JournalEntry", "Macro", "RollTable", "PlaylistSound", "Compendium", "UUID"];
// Foundry matches @Embed in any case (/gi) and content links in their own case (/g): the embed
// word is spelled out letter by letter, each in either case, so one pattern serves both.
const EMBED_WORD = [..."embed"].map((ch) => `[${ch.toUpperCase()}${ch}]`).join("");
const TOKEN = new RegExp(
  `@(${LINK_TYPES.join("|")})\\[([^#\\]]+)(?:#([^\\]]+))?\\](?:\\{([^}]+)\\})?` +
  `|@${EMBED_WORD}\\[([^\\]]+)\\](?:\\{([^}]+)\\})?`,
  "g"
);

/** The uuid an @Embed's config names (text-editor.mjs l.578-610, _parseEmbedConfig). */
export function embedTarget(raw) {
  const parts = raw.match(/(?:[^\s"]+|"[^"]*")+/g) ?? [];
  const values = [];
  for (const part of parts) {
    const eq = part.indexOf("=");
    if (eq === -1) { values.push(part.replace(/(^"|"$)/g, "")); continue; }
    const key = part.slice(0, eq);
    if (key === "uuid") return part.slice(eq + 1).replace(/(^"|"$)/g, "");
  }
  return values.find((v) => v !== "inline" && (v.startsWith(".") || v.includes("."))) ?? null;
}

/**
 * Rewrite every Foundry link in the tree's text: a link crosses only to something
 * players can read.
 * resolve({kind, target}) → { readable, href, name } (readable false: players cannot read it).
 * A readable target becomes a link; anything else its label as text; a link with no
 * label takes the target's name when readable and becomes nothing when not.
 * An already-rendered content link (<a data-uuid>) is read the same way.
 */
export function rewriteLinks(node, resolve, counts) {
  const linkNode = (label, href) => ({
    tag: "a",
    attrs: new Map([["href", href]]),
    children: [escapeLinkLabel(label)],
  });
  const render = (kind, target, label) => {
    const r = resolve({ kind, target }) ?? { readable: false };
    counts.links++;
    if (r.readable) return [linkNode(label || r.name || "", r.href)];
    counts.linksToText++;
    return label ? [label] : [];
  };
  const walk = (n) => {
    // Adjacent text joins first: Foundry matches over one text node (text-editor.mjs l.150).
    const merged = [];
    for (const c of n.children) {
      if (!isNode(c) && merged.length && !isNode(merged[merged.length - 1])) merged[merged.length - 1] += c;
      else merged.push(c);
    }
    const out = [];
    for (const c of merged) {
      if (isNode(c)) {
        if (c.tag === "a" && c.attrs.has("data-uuid")) {
          const label = toMarkdown(fragment(c.children));
          out.push(...render("UUID", c.attrs.get("data-uuid"), label));
          continue;
        }
        walk(c);
        out.push(c);
        continue;
      }
      let last = 0;
      for (const m of c.matchAll(TOKEN)) {
        if (m.index > last) out.push(c.slice(last, m.index));
        if (m[1]) out.push(...render(m[1], m[2], m[4] ?? ""));
        else {
          const target = embedTarget(m[5]);
          const before = counts.linksToText;
          out.push(...render("UUID", target ?? "", m[6] ?? ""));
          // An embed shows another page's text in place: with no link to it, that text is missed.
          if (counts.linksToText > before) counts.embedsLeftOut++;
        }
        last = m.index + m[0].length;
      }
      if (last < c.length) out.push(c.slice(last));
    }
    // Text left on both sides of a link that became nothing joins again, so the writer's
    // whitespace collapse sees one run ("See also  and" would keep two spaces).
    const joined = [];
    for (const c of out) {
      if (!isNode(c) && joined.length && !isNode(joined[joined.length - 1])) joined[joined.length - 1] += c;
      else joined.push(c);
    }
    n.children = joined;
  };
  walk(node);
}

/**
 * In text players get, a dnd5e enricher that hides its DC loses the DC
 * (enrichers.js), and a roll written with a label becomes the label. Adjacent text joins
 * first, as an enricher matches within one text node.
 */
export function tidyRolls(node) {
  const walk = (n) => {
    const out = [];
    for (const c of n.children) {
      if (!isNode(c) && out.length && !isNode(out[out.length - 1])) out[out.length - 1] += c;
      else out.push(c);
    }
    n.children = out.map((c) => (isNode(c) ? (walk(c), c) : rollLabels(stripHiddenDcs(c))));
  };
  walk(node);
}
