/**
 * What an import will do, decided before anything is written: which pages are new, changed,
 * unchanged and not in the file, against the compendium as it stands. Pure functions over plain data.
 *
 * Changed or not is told by a digest of the page as this module built it, kept in the page's
 * own flag, never by comparing the page's text: the server rewrites HTML as it stores it.
 */
import { buildJournals } from "../convert/journals.js";
import { journalId, sha256Hex } from "../convert/ids.js";

const FLAG = "ow-foundry";
/** The room the converter leaves between two pages. */
const STEP = 100000;

/**
 * The journals of a world for a compendium. Each journal and page carries its own id in its
 * flag, and each page its journal's, the digest of what was built and whether its element is
 * marked hidden.
 */
export function buildWorld(folder, worldId, packRef) {
  return buildJournals(folder, { worldId, packRef }).map(({ doc }) => {
    const { _key, pages, ...journal } = doc;
    return {
      ...journal,
      flags: { [FLAG]: { ...journal.flags[FLAG], id: journal._id } },
      pages: pages.map(({ _key: _pageKey, ...page }) => {
        const name = String(page.name);
        const hidden = !!page.flags[FLAG].hidden;
        const digest = sha256Hex(JSON.stringify([name, page.text.content, hidden]), 32);
        return { ...page, name, flags: { [FLAG]: { ...page.flags[FLAG], id: page._id, journal: journal._id, hidden, digest } } };
      }),
    };
  });
}

/**
 * Whether this module made the journal for this world. A copy the GM made carries the flag too,
 * under an id of its own; a journal dragged in from another world's compendium keeps its id, and
 * that id is not the one this world gives the type.
 */
const isOurs = (journal, worldId) => {
  const flag = journal.flags?.[FLAG];
  return !!flag && flag.id === journal._id && journalId(worldId, flag.type) === journal._id;
};

/**
 * Whether this module put the page in this journal. Both ids count: a page dragged into another
 * journal keeps its own id, and is the GM's there.
 */
const isOurPage = (page, journal) => !!page._id && page.flags?.[FLAG]?.id === page._id && page.flags[FLAG].journal === journal._id;

/**
 * The world with the elements the compendium has a page for and the file does not hold. Their
 * pages stay, so a link to one of them must still lead there.
 */
export function withKnown(folder, existing, worldId) {
  const byId = new Map(folder.byId);
  for (const journal of existing.filter((j) => isOurs(j, worldId))) {
    for (const page of journal.pages.filter((p) => isOurPage(p, journal))) {
      const { uuid, type } = page.flags[FLAG];
      if (uuid && !byId.has(uuid)) byId.set(uuid, { type, element: { id: uuid, name: page.name } });
    }
  }
  return { ...folder, byId };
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
 * [{ _id, flags, pages: [{ _id, name, sort, flags }] }].
 *
 * A page whose element is not in the file stays unless `remove` is set: the file may hold only a
 * part of the world, and nothing in it says so. An element the file holds under another type is
 * there: its page moves to that type's journal, and counts as changed.
 *
 * Returns { counts, create, add, update, remove, removeJournals }:
 *   counts          new, changed, unchanged, missing (not in the file), gone (removed by this
 *                   plan, and not made anew elsewhere), own (the GM's), hiddenIn (hidden pages this plan writes),
 *                   hidden (hidden pages in the compendium after it)
 *   create          journals to make, with their pages
 *   add             [{ journalId, pages }]
 *   update          [{ journalId, updates }]
 *   remove          [{ journalId, ids }]
 *   removeJournals  [id], journals whose every page goes
 */
export function planImport(built, existing, worldId, { remove = false } = {}) {
  const counts = { new: 0, changed: 0, unchanged: 0, missing: 0, gone: 0, own: 0, hiddenIn: 0, hidden: 0 };
  const plan = { counts, create: [], add: [], update: [], remove: [], removeJournals: [] };
  const byId = new Map(existing.map((j) => [j._id, j]));
  const isHiddenPage = (page) => page.flags[FLAG].hidden === true;
  const writes = (page) => { if (isHiddenPage(page)) counts.hiddenIn++; };

  const added = new Set(); // the pages this plan makes
  const placed = new Set(); // the pages of the file that stand in their journal after it
  const stands = (page, isNew) => { placed.add(page._id); if (isNew) added.add(page._id); };

  for (const journal of built) {
    counts.hidden += journal.pages.filter(isHiddenPage).length;
    const there = byId.get(journal._id);
    if (!there) {
      plan.create.push(journal);
      counts.new += journal.pages.length;
      for (const page of journal.pages) { writes(page); stands(page, true); }
      continue;
    }
    const pagesThere = new Map(there.pages.map((p) => [p._id, p]));
    const add = [];
    const update = [];
    const order = [];
    for (const page of journal.pages) {
      const old = pagesThere.get(page._id);
      if (!old) {
        const made = { ...page };
        add.push(made);
        writes(page);
        stands(page, true);
        order.push({ page: made, at: null });
        continue;
      }
      if (!isOurPage(old, there)) continue; // The GM's own, counted below.
      stands(page, false);
      if (old.flags[FLAG].digest === page.flags[FLAG].digest) {
        counts.unchanged++;
        order.push({ page: old, at: old.sort });
      } else {
        const next = { _id: page._id, name: page.name, text: page.text, flags: page.flags };
        update.push(next);
        writes(page);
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
  const inFile = new Set(built.flatMap((j) => j.pages.map((p) => p._id)));
  for (const journal of existing) {
    if (!isOurs(journal, worldId)) {
      counts.own += Math.max(1, journal.pages.length);
      continue;
    }
    const wanted = builtPages.get(journal._id) ?? new Set();
    const ours = journal.pages.filter((p) => isOurPage(p, journal));
    const own = journal.pages.length - ours.length;
    counts.own += own;
    // Its element stands in another type's journal now: made there by this plan, or by one that stopped.
    const moved = ours.filter((p) => !wanted.has(p._id) && placed.has(p._id));
    const making = moved.filter((p) => added.has(p._id)).length;
    const missing = ours.filter((p) => !inFile.has(p._id));
    counts.new -= making;
    counts.changed += making;
    counts.gone += moved.length - making;
    counts.missing += missing.length;
    if (remove) counts.gone += missing.length;
    else counts.hidden += missing.filter(isHiddenPage).length;
    const ids = [...moved, ...(remove ? missing : [])].map((p) => p._id);
    const empties = !builtPages.has(journal._id) && !own && ids.length === ours.length;
    if (empties && (ids.length || remove)) plan.removeJournals.push(journal._id);
    else if (ids.length) plan.remove.push({ journalId: journal._id, ids });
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
