/**
 * The export as one pure function: plain Foundry document data in (the shape
 * doc.toObject() gives, plus an actor's prepared level and hit points), the world's
 * elements and the dialog's counts out. No Foundry global is read here.
 *
 * input = {
 *   campaign: { title },                    // game.world.title
 *   salt,                                   // the module's world setting; every id derives from it
 *   producer: { tool, version },
 *   systemId,                               // game.system.id, when a document's _stats lack it
 *   users:    [{ _id, name, role }],
 *   folders:  [Folder.toObject()],          // world folders
 *   journals: [JournalEntry.toObject()],    // pages embedded
 *   actors:   [{ ...Actor.toObject(), prepared: { level, hpMax } }],
 *   packs:    [{ collection, label, documentName, ownership, folders, documents }],
 *   choices:  { folders: { [rowKey]: type | IMPORTED | "" },
 *               playerJournals: [uuid],     // player-owned entries the GM ticked
 *               playerCharactersVisible },  // the "Player characters visible" tick
 * }
 */
import { worldId, elementId, hiddenId, isUuid } from "./ids.js";
import {
  LEVELS, playersLevel, playerOwnership, hasPlayerOwner, fromPublished,
} from "./visibility.js";
import {
  parse, toMarkdown, takeSecrets, fragment, dropUnsafe, dropImportBlocks, rewriteLinks,
  crossingUrl, pictureKind, tidyRolls,
} from "./html.js";
import { rowKey, importType, IMPORTED, JOURNAL_TYPES, ACTOR_TYPES } from "./folders.js";
import { dnd5eNumbers, numberFields, numberNote, numbersLine } from "./actors.js";

export const TOOL = "onlyworlds-export";

/**
 * <noscript>, <noembed> and <noframes> parse one way in a Foundry
 * client (scripting on: raw text) and another in a DOMParser document (scripting off:
 * markup), and a browser never shows their content. HTML that holds any of them is not
 * read for visibility at all: the page (or biography) is held whole as the GM's.
 */
export function heldRaw(...htmls) {
  return htmls.some((h) => typeof h === "string" && /<\s*(noscript|noembed|noframes)\b/i.test(h));
}

/** The Narrative field that links a hidden-details Narrative back to its element, by the element's type. */
export const NARRATIVE_FIELD_FOR = {
  ability: "abilities", character: "characters", collective: "collectives", construct: "constructs",
  creature: "creatures", event: "events", family: "families", institution: "institutions",
  language: "languages", law: "laws", location: "locations", object: "objects",
  phenomenon: "phenomena", relation: "relations", species: "species", title: "titles",
  trait: "traits", zone: "zones",
};

const DOCUMENT_NAMES = new Set(["Actor", "Adventure", "Cards", "Item", "JournalEntry", "Macro", "Playlist", "RollTable", "Scene"]);
const ID_RE = /^[a-zA-Z0-9]{16}$/;

const join = (parts) => parts.filter((p) => p && p.trim()).join("\n\n");
const section = (title, body) => (body ? `## ${title}\n\n${body}` : `## ${title}`);
const sortPages = (pages) =>
  [...(pages ?? [])].sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0) || String(a._id).localeCompare(String(b._id)));

export function buildExport(input) {
  const {
    campaign = {}, salt, producer = {}, systemId: worldSystem = null, normalizeHtml,
    users = [], journals = [], actors = [], packs = [], choices = {},
  } = input;
  if (typeof salt !== "string" || !salt) throw new Error("The export needs its salt (every id is derived from it).");
  // Foundry decides secrets on the browser's parse of a page's HTML, and
  // Foundry does not clean HTML on save. Every HTML string is first parsed and serialized
  // by an HTML5-spec parser (the glue: DOMParser; the tests: parse5), so the SDK's parser
  // below reads well-formed HTML and builds the browser's tree. No default skips it.
  if (typeof normalizeHtml !== "function") {
    throw new Error("The export needs an HTML normalizer (an HTML5-spec parse and serialization).");
  }
  const folderChoice = choices.folders ?? {};
  const playerTicks = new Set(choices.playerJournals ?? []);
  const pcVisible = !!choices.playerCharactersVisible;

  const counts = { links: 0, linksToText: 0, embedsLeftOut: 0, dataPictures: 0, localPictures: 0 };
  const summary = {
    journals: { visible: 0, hidden: 0, leftOut: 0, imported: 0, playerOwned: [], unknownOwner: 0 },
    actors: { visible: 0, hidden: 0, leftOut: 0, otherSystems: {}, hiddenPlayerCharacters: [] },
    published: 0,
    pictures: counts,
    elements: 0,
    hiddenElements: 0,
    hiddenNarratives: 0,
  };

  // ---- 1. Every document with its uuid, pack and row --------------------------------
  const docs = [];
  const packTypes = new Map();
  for (const j of journals) docs.push({ kind: "JournalEntry", data: j, pack: null, uuid: `JournalEntry.${j._id}` });
  for (const a of actors) docs.push({ kind: "Actor", data: a, pack: null, uuid: `Actor.${a._id}` });
  for (const p of packs) {
    packTypes.set(p.collection, p.documentName);
    for (const d of p.documents ?? []) {
      docs.push({ kind: p.documentName, data: d, pack: p, uuid: `Compendium.${p.collection}.${p.documentName}.${d._id}` });
    }
  }
  for (const doc of docs) {
    doc.row = rowKey(doc.data, doc.kind, doc.pack);
    doc.choice = folderChoice[doc.row] ?? "";
  }

  // ---- 2. Which documents cross, as what, visible or hidden -------------------------
  const elementsOut = [];          // { type, body } in order
  const index = new Map();         // Foundry uuid → { id, type, name, readable }
  const journalPlans = [];
  const actorPlans = [];
  const importPages = [];

  for (const doc of docs) {
    const d = doc.data;
    if (doc.kind === "JournalEntry") {
      const imported = importType(d);
      const type = imported ? (doc.choice ? IMPORTED : "") : JOURNAL_TYPES.includes(doc.choice) ? doc.choice : "";
      if (!type) { if (doc.pack?.own !== false) summary.journals.leftOut++; continue; }
      // An entry a player owns is that player's writing, left out unless the GM ticks it;
      // a pack's documents have no owner.
      if (!doc.pack) {
        const own = playerOwnership(d, users);
        if (own.unknownOwner) summary.journals.unknownOwner++;
        if (own.playerOwned) {
          const ticked = playerTicks.has(doc.uuid);
          summary.journals.playerOwned.push({ uuid: doc.uuid, name: d.name ?? "", included: ticked });
          if (!ticked) { summary.journals.leftOut++; continue; }
        }
      }
      if (fromPublished(d, users)) summary.published++;
      const pages = sortPages(d.pages).map((page) => ({
        data: page,
        uuid: `${doc.uuid}.JournalEntryPage.${page._id}`,
        // A page of an element its author marked hidden stays the GM's, also where players can
        // open it: showing it at the table is no word that it may go into a file to share.
        visible: playersLevel([page, d], users, doc.pack) >= LEVELS.OBSERVER && page.flags?.["ow-foundry"]?.hidden !== true
          && !heldRaw(page.text?.content, page.text?.markdown),
      }));
      if (imported) {
        summary.journals.imported++;
        for (const page of pages) {
          const flag = page.data.flags?.["ow-foundry"] ?? {};
          const pageType = [flag.type, imported].find((t) => JOURNAL_TYPES.includes(t));
          if (!pageType) continue;
          const plan = { doc, page, type: pageType, flagId: isUuid(flag.uuid) ? flag.uuid.toLowerCase() : null };
          importPages.push(plan);
        }
      } else {
        const visible = pages.some((p) => p.visible);
        // Foundry lists an entry to a player only at Observer on the entry itself
        // (journal-entry.mjs l.40): below that, a page opened to players is reached by a pin
        // or a link. Foundry's sheet then shows the entry's name over the page; the export
        // holds back more: the element players get is named by its first visible page, and
        // the entry's name stays in the hidden details.
        const listed = playersLevel([d], users, doc.pack) >= LEVELS.OBSERVER;
        const shownName = listed || !visible ? d.name ?? "" : pages.find((p) => p.visible).data.name ?? "";
        const plan = { doc, pages, type, visible, listed, shownName, id: elementId(salt, doc.uuid) };
        journalPlans.push(plan);
        index.set(doc.uuid, { id: plan.id, type, name: shownName, readable: visible });
        for (const p of pages) {
          index.set(p.uuid, { id: plan.id, type, name: p.data.name ?? d.name ?? "", readable: visible && p.visible });
        }
      }
    } else if (doc.kind === "Actor") {
      const type = ACTOR_TYPES.includes(doc.choice) ? doc.choice : "";
      if (!type) { if (doc.pack?.own !== false) summary.actors.leftOut++; continue; }
      if (fromPublished(d, users)) summary.published++;
      let level = playersLevel([d], users, doc.pack);
      const pc = !doc.pack && hasPlayerOwner(d, users);
      if (pc && pcVisible) level = Math.max(level, LEVELS.OBSERVER);
      if (pc && level < LEVELS.OBSERVER) summary.actors.hiddenPlayerCharacters.push(d.name ?? "");
      const plan = { doc, type, level, id: elementId(salt, doc.uuid) };
      actorPlans.push(plan);
      index.set(doc.uuid, { id: plan.id, type, name: d.name ?? "", readable: level >= LEVELS.LIMITED });
    }
  }

  // A page our import module made keeps the element id its flag holds. When several pages
  // hold one flag id (a page duplicated in Foundry), one page keeps it and the others take a
  // derived id: the page with its own duplicateSource, else the one whose entry has one, else
  // the newer createdTime, else the higher _id is the copy.
  const byFlag = new Map();
  for (const plan of importPages) {
    if (!plan.flagId) continue;
    if (!byFlag.has(plan.flagId)) byFlag.set(plan.flagId, []);
    byFlag.get(plan.flagId).push(plan);
  }
  const copyKey = (plan) => [
    plan.page.data._stats?.duplicateSource ? 1 : 0,
    plan.doc.data._stats?.duplicateSource ? 1 : 0,
    plan.page.data._stats?.createdTime ?? 0,
    String(plan.page.data._id ?? ""),
  ];
  const cmp = (a, b) => {
    const ka = copyKey(a), kb = copyKey(b);
    for (let i = 0; i < ka.length; i++) {
      if (ka[i] < kb[i]) return -1;
      if (ka[i] > kb[i]) return 1;
    }
    return 0;
  };
  for (const group of byFlag.values()) group.sort(cmp);
  for (const plan of importPages) {
    const keeps = plan.flagId && byFlag.get(plan.flagId)[0] === plan;
    plan.id = keeps ? plan.flagId : elementId(salt, plan.page.uuid);
    index.set(plan.page.uuid, { id: plan.id, type: plan.type, name: plan.page.data.name ?? "", readable: plan.page.visible });
  }

  // The ids players can read, for the last pass over every text (scrubOwLinks).
  const readableIds = new Set([...index.values()].filter((t) => t.readable).map((t) => t.id));

  // ---- 3. Links: a link crosses only to something players can read -------------------
  const worldByName = { JournalEntry: new Map(), Actor: new Map() };
  const worldIds = { JournalEntry: new Set(), Actor: new Set() };
  for (const j of journals) { worldIds.JournalEntry.add(j._id); if (!worldByName.JournalEntry.has(j.name)) worldByName.JournalEntry.set(j.name, j._id); }
  for (const a of actors) { worldIds.Actor.add(a._id); if (!worldByName.Actor.has(a.name)) worldByName.Actor.set(a.name, a._id); }

  /** A compendium uuid in its full form: a legacy one lacks the pack's document type (helpers.mjs l.1316-1320). */
  const normalize = (uuid) => {
    if (typeof uuid !== "string") return null;
    if (!uuid.startsWith("Compendium.")) return uuid;
    const parts = uuid.split(".");
    if (parts.length >= 4 && !DOCUMENT_NAMES.has(parts[3])) {
      const t = packTypes.get(`${parts[1]}.${parts[2]}`);
      if (t) parts.splice(3, 0, t);
    }
    return parts.join(".");
  };

  /** A relative uuid against its document, as _resolveRelativeUuid does (helpers.mjs l.1379-1443). */
  const relative = (rel, ctx) => {
    let k = 1;
    while (rel[k] === ".") k++;
    const rest = rel.slice(k);
    const node = ctx.chain[k - 1];
    if (!node) return null;
    const upper = ctx.chain.slice(k - 1);
    const root = upper[upper.length - 1];
    const prefix = ctx.pack ? `Compendium.${ctx.pack.collection}.` : "";
    if (!rest) return prefix + [...upper].reverse().flatMap((n) => [n.documentName, n.id]).join(".");
    const parts = rest.split(".");
    let path;
    if (parts.length % 2 === 0) path = [root.documentName, root.id, ...parts];
    else if (upper.length > 1) {
      path = [...upper.slice(1).reverse().flatMap((n) => [n.documentName, n.id]), node.documentName, ...parts];
    } else path = parts.length > 1 ? [node.documentName, ...parts] : [node.documentName, parts[0]];
    return prefix + path.join(".");
  };

  const targetUuid = (kind, target, ctx) => {
    target = String(target ?? "").trim();
    if (!target) return null;
    if (kind === "UUID") return target.startsWith(".") ? relative(target, ctx) : normalize(target);
    if (kind === "Compendium") return normalize(`Compendium.${target}`);
    if (kind === "JournalEntry" || kind === "Actor") {
      // The legacy form names a world document by id or by name (text-editor.mjs l.628-634).
      if (ID_RE.test(target) && worldIds[kind].has(target)) return `${kind}.${target}`;
      const id = worldByName[kind].get(target);
      return id ? `${kind}.${id}` : null;
    }
    return null;
  };

  const resolver = (ctx) => ({ kind, target }) => {
    const t = index.get(targetUuid(kind, target, ctx));
    if (!t || !t.readable) return { readable: false };
    return { readable: true, href: `ow://${t.type}/${t.id}`, name: t.name };
  };

  /**
   * Last pass over a Markdown text: a link written as [label](ow://type/id) in a page's
   * own text (our import keeps an element's Markdown as written) crosses only to an
   * element players can read; anything else keeps its label as text. One rule for both
   * files.
   */
  const scrub = (md) => scrubOwLinks(md, readableIds);

  /** One page's (or biography's) HTML: its Markdown, and its unrevealed secrets apart. */
  const convert = (html, ctx, { importBlocks = false, keepSecrets = false } = {}) => {
    const tree = parse(normalizeHtml(String(html ?? "")));
    if (importBlocks) dropImportBlocks(tree);
    const secrets = keepSecrets ? [] : takeSecrets(tree);
    const resolve = resolver(ctx);
    dropUnsafe(tree, counts);
    rewriteLinks(tree, resolve, counts);
    // What players get (not the GM's hidden text): a DC its enricher hides goes, and a
    // roll with a label reads as its label, as it does on the page.
    if (!keepSecrets) tidyRolls(tree);
    const main = scrub(toMarkdown(tree));
    const secretTexts = secrets.map((s) => {
      const f = fragment([s]);
      dropUnsafe(f, counts);
      rewriteLinks(f, resolve, counts);
      return scrub(toMarkdown(f));
    }).filter(Boolean);
    return { main, secrets: secretTexts.join("\n\n") };
  };

  const pageCtx = (doc, page) => ({
    pack: doc.pack,
    chain: [{ documentName: "JournalEntryPage", id: page.data._id }, { documentName: "JournalEntry", id: doc.data._id }],
  });

  /** A page's content: its text, or an image page's picture (https only) and caption. */
  const pageContent = (doc, page, opts) => {
    const p = page.data;
    if (p.type === "image" || p.type === "video" || p.type === "pdf") {
      const src = typeof p.src === "string" ? p.src.trim() : "";
      const caption = p.image?.caption ? convert(`<p>${escapeText(p.image.caption)}</p>`, pageCtx(doc, page), opts).main : "";
      let image = null;
      let link = "";
      if (src && crossingUrl(src)) {
        if (p.type === "image") image = src;
        else link = `[${p.name || p.type}](${src})`;
      } else if (src) {
        if (pictureKind(src) === "data") counts.dataPictures++;
        else counts.localPictures++;
      }
      return { main: join([caption, link]), secrets: "", image };
    }
    // A text page: its HTML (text.content); a Markdown page with no HTML yet, its source.
    const html = p.text?.content || p.text?.markdown || "";
    return { ...convert(html, pageCtx(doc, page), opts), image: null };
  };

  const narrativeFor = (id, type, name, uuid, docUuid, story, image) => {
    const body = { id: hiddenId(salt, uuid), name: `${name} (hidden details)`, hidden: true };
    if (story) body.story = story;
    if (image) body.image_url = image;
    if (type === "narrative") body.parent_narrative = id;
    else if (NARRATIVE_FIELD_FOR[type]) body[NARRATIVE_FIELD_FOR[type]] = [id];
    body.x_foundry_uuid = docUuid;
    summary.hiddenNarratives++;
    return body;
  };

  // ---- 4. Journal entries ------------------------------------------------------------------
  for (const plan of journalPlans) {
    const { doc, pages, type, visible, id } = plan;
    const name = doc.data.name ?? "";
    if (visible) {
      const shown = [];
      const held = [];
      let image = null;
      let heldImage = null;
      let first = true;
      for (const page of pages) {
        const title = page.data.name ?? "";
        if (page.visible) {
          const c = pageContent(doc, page);
          if (c.image && !image) image = c.image;
          shown.push(first ? c.main : section(title, c.main));
          first = false;
          if (c.secrets) held.push(section(title, c.secrets));
        } else {
          const c = pageContent(doc, page, { keepSecrets: true });
          if (c.image && !heldImage) heldImage = c.image;
          const imageLine = c.image ? `![${title}](${c.image})` : "";
          held.push(section(title, join([c.main, imageLine])));
        }
      }
      const body = { id, name: plan.shownName };
      const description = join(shown);
      if (description) body.description = description;
      if (image) body.image_url = image;
      body.x_foundry_uuid = doc.uuid;
      elementsOut.push({ type, body });
      summary.journals.visible++;
      if (!plan.listed) held.unshift(`In Foundry this is the journal entry "${name}", which Foundry does not list for your players.`);
      if (held.length) {
        elementsOut.push({ type: "narrative", body: narrativeFor(id, type, name, doc.uuid, doc.uuid, join(held), heldImage) });
      }
    } else {
      const parts = [];
      let image = null;
      let first = true;
      for (const page of pages) {
        const c = pageContent(doc, page, { keepSecrets: true });
        if (c.image && !image) image = c.image;
        parts.push(first ? c.main : section(page.data.name ?? "", c.main));
        first = false;
      }
      const body = { id, name, hidden: true };
      const description = join(parts);
      if (description) body.description = description;
      if (image) body.image_url = image;
      body.x_foundry_uuid = doc.uuid;
      elementsOut.push({ type, body });
      summary.journals.hidden++;
    }
  }

  // ---- 5. Our import module's pages: one element each, its three generated blocks out ----
  for (const plan of importPages) {
    const { doc, page, type, id } = plan;
    const name = page.data.name ?? "";
    if (page.visible) {
      const c = pageContent(doc, page, { importBlocks: true });
      const body = { id, name };
      if (c.main) body.description = c.main;
      body.x_foundry_uuid = page.uuid;
      elementsOut.push({ type, body });
      if (c.secrets) elementsOut.push({ type: "narrative", body: narrativeFor(id, type, name, page.uuid, page.uuid, c.secrets, null) });
    } else {
      const c = pageContent(doc, page, { importBlocks: true, keepSecrets: true });
      const body = { id, name, hidden: true };
      if (c.main) body.description = c.main;
      body.x_foundry_uuid = page.uuid;
      elementsOut.push({ type, body });
    }
  }

  // ---- 6. Actors ----------------------------------------------------------------------------
  for (const plan of actorPlans) {
    const { doc, type, level, id } = plan;
    const a = doc.data;
    const name = a.name ?? "";
    const system = a._stats?.systemId ?? worldSystem ?? "";
    const ctx = { pack: doc.pack, chain: [{ documentName: "Actor", id: a._id }] };
    let image = null;
    if (typeof a.img === "string" && a.img) {
      if (crossingUrl(a.img)) image = a.img;
      else if (pictureKind(a.img) === "data") counts.dataPictures++;
      else counts.localPictures++;
    }
    const body = { id, name };
    if (system !== "dnd5e") {
      summary.actors.otherSystems[system || "unknown"] = (summary.actors.otherSystems[system || "unknown"] ?? 0) + 1;
      if (image) body.image_url = image;
      if (level < LEVELS.LIMITED) body.hidden = true;
      body.x_foundry_uuid = doc.uuid;
      elementsOut.push({ type, body });
      summary.actors[body.hidden ? "hidden" : "visible"]++;
      continue;
    }
    const bio = a.system?.details?.biography ?? {};
    const numbers = dnd5eNumbers(a);
    const note = numberNote(numbers, type);
    if (level >= LEVELS.LIMITED && heldRaw(bio.value, bio.public)) {
      // A biography holding <noscript>, <noembed> or <noframes> is held whole as
      // the GM's; the visible element keeps what its level shows besides (name, portrait,
      // and at Observer the numbers in their fields).
      if (note && level >= LEVELS.OBSERVER) body.description = note;
      if (image) body.image_url = image;
      if (level >= LEVELS.OBSERVER) Object.assign(body, numberFields(numbers, type));
      body.x_foundry_uuid = doc.uuid;
      elementsOut.push({ type, body });
      const val = convert(bio.value ?? "", ctx, { keepSecrets: true }).main;
      const pub = convert(bio.public ?? "", ctx, { keepSecrets: true }).main;
      const line = level === LEVELS.LIMITED ? numbersLine(numbers, type) : "";
      const story = join([val && section("Biography", val), pub && section("Public biography", pub), line && section("Numbers", line)]);
      if (story) elementsOut.push({ type: "narrative", body: narrativeFor(id, type, name, doc.uuid, doc.uuid, story, null) });
      summary.actors.visible++;
      continue;
    }
    if (level < LEVELS.LIMITED) {
      // Hidden whole: everything, secrets in place, the numbers in their fields.
      const val = convert(bio.value ?? "", ctx, { keepSecrets: true }).main;
      const pub = convert(bio.public ?? "", ctx, { keepSecrets: true }).main;
      const description = join([val, pub && section("Public biography", pub), note]);
      body.hidden = true;
      if (description) body.description = description;
      if (image) body.image_url = image;
      Object.assign(body, numberFields(numbers, type));
      body.x_foundry_uuid = doc.uuid;
      elementsOut.push({ type, body });
      summary.actors.hidden++;
      continue;
    }
    if (level === LEVELS.LIMITED) {
      // The Limited sheet: the name, the portrait and biography.public; the rest is hidden.
      const pub = convert(bio.public ?? "", ctx);
      if (pub.main) body.description = pub.main;
      if (image) body.image_url = image;
      body.x_foundry_uuid = doc.uuid;
      elementsOut.push({ type, body });
      const val = convert(bio.value ?? "", ctx, { keepSecrets: true }).main;
      const line = join([numbersLine(numbers, type)]);
      const story = join([
        val && section("Biography", val),
        pub.secrets && section("Public biography: secrets", pub.secrets),
        line && section("Numbers", line),
      ]);
      if (story) elementsOut.push({ type: "narrative", body: narrativeFor(id, type, name, doc.uuid, doc.uuid, story, null) });
      summary.actors.visible++;
      continue;
    }
    // Observer or above: both biographies but their unrevealed secrets, the numbers in fields.
    const val = convert(bio.value ?? "", ctx);
    const pub = convert(bio.public ?? "", ctx);
    const description = join([val.main, pub.main && section("Public biography", pub.main), note]);
    if (description) body.description = description;
    if (image) body.image_url = image;
    Object.assign(body, numberFields(numbers, type));
    body.x_foundry_uuid = doc.uuid;
    elementsOut.push({ type, body });
    const held = join([val.secrets && section("Biography: secrets", val.secrets), pub.secrets && section("Public biography: secrets", pub.secrets)]);
    if (held) elementsOut.push({ type: "narrative", body: narrativeFor(id, type, name, doc.uuid, doc.uuid, held, null) });
    summary.actors.visible++;
  }

  // ---- 7. The world --------------------------------------------------------------------------
  const elements = {};
  for (const { type, body } of elementsOut) {
    (elements[type] ??= []).push(body);
    summary.elements++;
    if (body.hidden) summary.hiddenElements++;
  }
  const world = {
    id: worldId(salt),
    name: String(campaign.title ?? ""),
    producer: { tool: producer.tool ?? TOOL, version: String(producer.version ?? ""), input: "foundry-world" },
  };
  return { world, elements, summary };
}

const UUID_IN = /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;
const OW_ANY = /\bow:\/\/[^\s<>()"'\]]*/gi;
const refKey = (s) => s.trim().replace(/\s+/g, " ").toLowerCase();

/**
 * The last pass over a Markdown text: an ow: address crosses only when the element it
 * names is one players can read. Read in every form a Markdown renderer would follow,
 * the scheme in any case: an inline link (with or without <…> and a
 * title), a reference definition and its uses, an autolink <ow:…>, and a bare address.
 * A link keeps its label as text; an address with nothing to show goes. One rule for
 * both files.
 */
export function scrubOwLinks(md, readableIds) {
  const readable = (dest) => {
    const m = String(dest).match(UUID_IN);
    return !!m && readableIds.has(m[1].toLowerCase());
  };
  const isOw = (dest) => /^<?\s*ow:/i.test(dest);
  let out = String(md);
  // Inline links: [label](dest "title").
  out = out.replace(
    /\[((?:\\.|[^\]\\])*)\]\(\s*(<[^>\n]*>|[^\s()]+)(\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*\)/g,
    (all, label, dest) => (isOw(dest) && !readable(dest) ? label : all),
  );
  // Reference definitions, then the references they leave without a target.
  const dropped = new Set();
  out = out.replace(/^ {0,3}\[((?:\\.|[^\]\\])+)\]:[ \t]*(<[^>\n]*>|\S+)[^\n]*(\n|$)/gm, (all, key, dest) => {
    if (!isOw(dest) || readable(dest)) return all;
    dropped.add(refKey(key));
    return "";
  });
  if (dropped.size) {
    out = out.replace(/\[((?:\\.|[^\]\\])*)\]\[((?:\\.|[^\]\\])*)\]/g, (all, label, ref) =>
      (dropped.has(refKey(ref || label)) ? label : all));
    out = out.replace(/\[((?:\\.|[^\]\\])*)\](?![[(:])/g, (all, label) => (dropped.has(refKey(label)) ? label : all));
  }
  // Autolinks <ow:…>, then any address left bare.
  out = out.replace(/<ow:[^<>\s]*>/gi, (all) => (readable(all) ? all : ""));
  out = out.replace(OW_ANY, (all) => (readable(all) ? all : ""));
  return out.replace(/\n{3,}/g, "\n\n").trim();
}

function escapeText(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
