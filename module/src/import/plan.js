/**
 * What an import will do, decided before anything is written: which pages are new, changed,
 * gone and unchanged, against the compendium as it stands. Pure functions over plain data.
 *
 * Changed or not is told by a digest of the page as this module built it, kept in the page's
 * own flag, never by comparing the page's text: the server rewrites HTML as it stores it.
 */
import { buildJournals } from "../convert/journals.js";
import { journalId, pageId, sha256Hex } from "../convert/ids.js";

const FLAG = "ow-foundry";
/** The room the converter leaves between two pages. */
const STEP = 100000;

/** The journals of a world for a compendium, each page with its digest in its flag. */
export function buildWorld(folder, worldId, packRef) {
  return buildJournals(folder, { worldId, packRef }).map(({ doc }) => {
    const { _key, pages, ...journal } = doc;
    return {
      ...journal,
      pages: pages.map(({ _key: _pageKey, ...page }) => ({
        ...page,
        name: String(page.name),
        flags: { [FLAG]: { ...page.flags[FLAG], digest: sha256Hex(JSON.stringify([String(page.name), page.text.content]), 32) } },
      })),
    };
  });
}

/**
 * With a file left out, the pages that link to its element must not lose their links: an
 * element the file does not give, and the compendium has a page for, still resolves to it.
 */
export function withKnown(folder, existing) {
  const byId = new Map(folder.byId);
  for (const journal of existing) {
    for (const page of journal.pages.filter(isOurPage)) {
      const { uuid, type } = page.flags[FLAG];
      if (uuid && !byId.has(uuid)) byId.set(uuid, { type, element: { id: uuid, name: page.name } });
    }
  }
  return { ...folder, byId };
}

/** Whether this module made the page: a page the GM copied carries the flag too, under an id of its own. */
function isOurPage(page) {
  const flag = page.flags?.[FLAG];
  return !!flag?.digest && (!flag.uuid || pageId(flag.uuid) === page._id);
}

/** Whether this module made the journal, by the same test. */
function isOurJournal(journal, worldId) {
  const type = journal.flags?.[FLAG]?.type;
  return typeof type === "string" && journalId(worldId, type) === journal._id;
}

/**
 * Give each page to be placed a sort between the pages that stay where they are, so no page
 * that is unchanged has to be written for its place. order: [{ page, at }], at being the sort
 * a page keeps, or null.
 */
function placePages(order) {
  let before = 0;
  for (let i = 0; i < order.length; i++) {
    if (order[i].at !== null) { before = order[i].at; continue; }
    let end = i;
    while (end < order.length && order[end].at === null) end++;
    const n = end - i;
    const after = end < order.length ? order[end].at : before + STEP * (n + 1);
    const step = after > before ? (after - before) / (n + 1) : 0;
    for (let k = 0; k < n; k++) order[i + k].page.sort = Math.floor(before + step * (k + 1));
    i = end - 1;
  }
}

/**
 * built: buildWorld's journals. existing: the compendium's journals as plain data,
 * [{ _id, flags, pages: [{ _id, name, sort, flags }] }]. keepAll: remove nothing.
 *
 * Returns { counts, create, add, update, remove, removeJournals }:
 *   create          journals to make, with their pages
 *   add             [{ journalId, pages }]
 *   update          [{ journalId, updates }]
 *   remove          [{ journalId, ids }]
 *   removeJournals  [id], journals whose every page goes
 */
export function planImport(built, existing, worldId, { keepAll = false } = {}) {
  const counts = { new: 0, changed: 0, gone: 0, unchanged: 0, own: 0, kept: 0 };
  const plan = { counts, create: [], add: [], update: [], remove: [], removeJournals: [] };
  const byId = new Map(existing.map((j) => [j._id, j]));

  for (const journal of built) {
    const there = byId.get(journal._id);
    if (!there) {
      plan.create.push(journal);
      counts.new += journal.pages.length;
      continue;
    }
    const pagesThere = new Map(there.pages.map((p) => [p._id, p]));
    const add = [];
    const update = [];
    const order = [];
    for (const page of journal.pages) {
      const old = pagesThere.get(page._id);
      if (!old) {
        const placed = { ...page };
        add.push(placed);
        order.push({ page: placed, at: null });
      } else if (!isOurPage(old)) {
        continue; // The GM's own, counted below.
      } else if (old.flags[FLAG].digest === page.flags[FLAG].digest) {
        counts.unchanged++;
        order.push({ page: old, at: old.sort });
      } else {
        const next = { _id: page._id, name: page.name, text: page.text, flags: page.flags };
        update.push(next);
        order.push(old.name === page.name ? { page: next, at: old.sort } : { page: next, at: null });
      }
    }
    placePages(order);
    counts.new += add.length;
    counts.changed += update.length;
    if (add.length) plan.add.push({ journalId: journal._id, pages: add });
    if (update.length) plan.update.push({ journalId: journal._id, updates: update });
  }

  const builtPages = new Map(built.map((j) => [j._id, new Set(j.pages.map((p) => p._id))]));
  for (const journal of existing) {
    if (!isOurJournal(journal, worldId)) {
      counts.own += Math.max(1, journal.pages.length);
      continue;
    }
    const wanted = builtPages.get(journal._id) ?? new Set();
    const ours = journal.pages.filter(isOurPage);
    const own = journal.pages.length - ours.length;
    const gone = ours.filter((p) => !wanted.has(p._id)).map((p) => p._id);
    counts.own += own;
    if (keepAll) { counts.kept += gone.length; continue; }
    counts.gone += gone.length;
    if (!builtPages.has(journal._id) && !own) plan.removeJournals.push(journal._id);
    else if (gone.length) plan.remove.push({ journalId: journal._id, ids: gone });
  }
  return plan;
}

/** Whether the plan writes anything. */
export function hasWork(plan) {
  return !!(plan.create.length || plan.add.length || plan.update.length || plan.remove.length || plan.removeJournals.length);
}

/** A list in pieces of at most `count` pages and about `bytes` of text, each at least one page. */
export function chunks(pages, { count = 100, bytes = 1_000_000 } = {}) {
  const out = [];
  let piece = [];
  let size = 0;
  for (const page of pages) {
    const length = page.text?.content?.length ?? 0;
    if (piece.length && (piece.length >= count || size + length > bytes)) {
      out.push(piece);
      piece = [];
      size = 0;
    }
    piece.push(page);
    size += length;
  }
  if (piece.length) out.push(piece);
  return out;
}
