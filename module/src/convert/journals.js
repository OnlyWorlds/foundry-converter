/**
 * A world's elements as Foundry journals: one JournalEntry per element type, one page per
 * element, pages sorted by name. The one copy of this code: the command line (src/) writes
 * these documents into a module's source, the Foundry module (module/src/) into a compendium
 * of the game. Pure functions over plain data, the same in node and in a browser.
 */
import { journalId, pageId } from "./ids.js";
import { buildPageHtml } from "./html.js";

/**
 * Group elements into the shape both callers build from:
 *   { world, types: [{ type, elements }], byId: Map<uuid, { type, element }> }
 * Types are sorted by name; elements within a type by name.
 * read: [{ type, element }], in the order the files were read.
 */
export function groupElements(world, read) {
  const byType = new Map();
  const byId = new Map();
  for (const { type, element } of read) {
    if (!byType.has(type)) byType.set(type, []);
    byType.get(type).push(element);
    if (element.id) byId.set(element.id, { type, element });
  }
  const types = [...byType].map(([type, elements]) => ({ type, elements: elements.sort(cmpName) }));
  types.sort((a, b) => a.type.localeCompare(b.type));
  return { world: { ...world, name: world.name || "Untitled World" }, types, byId };
}

function cmpName(a, b) {
  return String(a.name || "").localeCompare(String(b.name || ""));
}

/** Whether the author marked the element hidden in the world. */
export function isHidden(element) {
  return element.hidden !== undefined && element.hidden !== null && element.hidden !== false;
}

/** A page's title: Foundry refuses a blank one. */
export function pageName(element) {
  return String(element.name || "").trim() ? element.name : "Unnamed";
}

/**
 * The journals, each { type, title, doc }. packRef is the compendium they will sit in
 * ("<package>.<pack>"): links between pages are absolute, since a bare id in a compendium
 * resolves against the game's own journals and leads nowhere.
 */
export function buildJournals({ world, types, byId }, { worldId, packRef }) {
  const worldName = world.name || "Untitled World";
  const resolve = (uuid) => {
    const hit = byId.get(uuid);
    if (!hit) return null;
    return { packRef, journalId: journalId(worldId, hit.type), pageId: pageId(uuid), name: pageName(hit.element) };
  };

  const journals = [];
  for (const { type, elements } of types) {
    const jid = journalId(worldId, type);
    const label = typeLabel(type);
    const title = typePlural(label);

    const pages = elements.map((el, i) => ({
      _id: pageId(el.id || `${type}:${el.name}:${i}`),
      // foundryvtt-cli requires an explicit _key on EVERY doc incl. embedded
      // pages; docs without one are silently skipped at compile (verified
      // against cli source: package.mjs `if (!doc._key) continue`).
      _key: `!journal.pages!${jid}.${pageId(el.id || `${type}:${el.name}:${i}`)}`,
      name: pageName(el),
      type: "text",
      title: { show: true, level: 1 },
      text: {
        format: 1, // CONST.JOURNAL_ENTRY_PAGE_FORMATS.HTML
        content: buildPageHtml(el, resolve),
      },
      sort: (i + 1) * 100000,
      ownership: { default: -1 },
      flags: { "ow-foundry": { uuid: el.id || null, type, ...(isHidden(el) ? { hidden: true } : {}) } },
    }));

    const doc = {
      _id: jid,
      _key: `!journal!${jid}`,
      name: title,
      pages,
      sort: 0,
      ownership: { default: 0 },
      flags: { "ow-foundry": { type, world: worldName } },
    };
    journals.push({ type, title, doc });
  }
  return journals;
}

/** Title-case a type directory name for display ("character" → "Character"). */
export function typeLabel(type) {
  return String(type)
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

/** Pluralize a type label for the Journal title ("Character" → "Characters"). */
export function typePlural(label) {
  const irregular = { Species: "Species", Phenomenon: "Phenomena" };
  if (irregular[label]) return irregular[label];
  if (/[^aeiou]y$/i.test(label)) return label.replace(/y$/i, "ies");
  if (/(s|sh|ch|x|z)$/i.test(label)) return label + "es";
  return label + "s";
}
