/**
 * The GM's type choice, per folder, for journals and actors alike.
 *
 * Every document sits in one row: its folder, or the root of its collection (one row
 * of its own), or a compendium pack's folder or root. A row's choice is an element
 * type, IMPORTED ("as the import says", only for entries our import module made), or
 * nothing: a row with no choice is left out. A guess is pre-filled only for an
 * unambiguous folder name (checked against the OnlyWorlds type definitions); every other row
 * starts blank. A pack of the game system or of another module is not the GM's own
 * writing: its rows never carry a guess, and the dialog lists them apart.
 */
import { ELEMENT_TYPES } from "../../lib/ow-sdk.js";

/** Types a folder of journals may take: the 22 less the spatial four (not in this version). */
export const SPATIAL = new Set(["map", "pin", "marker", "zone"]);
export const JOURNAL_TYPES = ELEMENT_TYPES.filter((t) => !SPATIAL.has(t));
/** Types a folder of actors may take: only these two carry an actor's numbers. */
export const ACTOR_TYPES = ["character", "creature"];
/** The choice for a row of entries our import made: each page keeps the type its flag holds. */
export const IMPORTED = "*";

// Folder names that start with a guess, matched to the whole name (trimmed, any case), plural and singular.
const GUESSES = new Map([
  ["npcs", "character"], ["npc", "character"],
  ["characters", "character"], ["character", "character"],
  ["locations", "location"], ["location", "location"],
  ["places", "location"], ["place", "location"],
  ["monsters", "creature"], ["monster", "creature"],
  ["bestiary", "creature"],
]);

/** A pre-filled type for a folder name, or "" when the name is not one of the words above. */
export function guessType(name, documentName) {
  const type = GUESSES.get(String(name ?? "").trim().toLowerCase()) ?? "";
  if (documentName === "Actor" && !ACTOR_TYPES.includes(type)) return "";
  return type;
}

/** The row key a document sits in. */
export function rowKey(doc, documentName, pack = null) {
  const folder = typeof doc.folder === "string" && doc.folder ? doc.folder : null;
  if (pack) return folder ? `pack:${pack.collection}:Folder.${folder}` : `pack:${pack.collection}`;
  return folder ? `Folder.${folder}` : `root:${documentName}`;
}

/** The journal flag our import module writes (foundry-converter src/module.js l.130). */
export function importType(entry) {
  const t = entry?.flags?.["ow-foundry"]?.type;
  return typeof t === "string" && t ? t : null;
}

/**
 * The rows the dialog shows, each with its label, document kind, count and pre-filled
 * choice. folders: world Folder objects; packs: [{collection, label, documentName,
 * folders, documents, own}]; own false is a pack of the system or of a module.
 */
export function folderRows({ journals = [], actors = [], folders = [], packs = [] }) {
  const byId = new Map(folders.map((f) => [f._id, f]));
  const path = (id, within = byId) => {
    const names = [];
    let f = within.get(id);
    for (let guard = 0; f && guard < 10; guard++) {
      names.unshift(f.name);
      f = f.folder ? within.get(f.folder) : null;
    }
    return names.join(" / ");
  };
  const rows = new Map();
  const add = (key, label, documentName, name, imported, own) => {
    let row = rows.get(key);
    if (!row) {
      row = { key, label, documentName, own, count: 0, imported: 0, guess: own ? guessType(name, documentName) : "" };
      rows.set(key, row);
    }
    row.count++;
    if (imported) row.imported++;
  };
  const place = (doc, documentName, pack, within) => {
    const key = rowKey(doc, documentName, pack);
    const where = pack ? pack.label : documentName === "Actor" ? "Actors" : "Journal";
    const folderName = doc.folder ? within.get(doc.folder)?.name : null;
    const label = doc.folder ? `${where}: ${path(doc.folder, within)}` : `${where} (top level)`;
    add(key, label, documentName, folderName ?? "", documentName === "JournalEntry" && !!importType(doc), pack?.own !== false);
  };
  for (const j of journals) place(j, "JournalEntry", null, byId);
  for (const a of actors) place(a, "Actor", null, byId);
  for (const p of packs) {
    const within = new Map((p.folders ?? []).map((f) => [f._id, f]));
    for (const d of p.documents ?? []) place(d, p.documentName, p, within);
  }
  for (const row of rows.values()) {
    // A row made only of our import's entries is pre-filled "as imported".
    if (row.documentName === "JournalEntry" && row.imported === row.count && !row.guess) row.guess = IMPORTED;
    if (row.imported === row.count) row.own = true;
  }
  return [...rows.values()].sort((a, b) => Number(b.own) - Number(a.own) || a.label.localeCompare(b.label));
}

/** The choices the dialog starts with: each row's guess. */
export function initialChoices(rows) {
  return Object.fromEntries(rows.map((r) => [r.key, r.guess]));
}
