/**
 * One hand-written campaign holding every planted fault the tests check (a case where a
 * careless export would leak the GM's text), as Foundry 14 and dnd5e serialize them through
 * doc.toObject(). Each fixture is a model of Foundry's data, read in the installed 14.364
 * source and dnd5e's repository (release-6.1.2, release-5.3.3); a run inside Foundry is
 * what tests the model.
 *
 * Markers in CAPITALS are text that must never reach the players' file (GM_*) or must
 * reach it (SHOWN_*): the tests grep for them.
 *
 * Sources for the odd fields:
 *  - ownership {default, <userId>}: levels NONE 0, LIMITED 1, OBSERVER 2, OWNER 3, INHERIT -1
 *    (common/constants.mjs DOCUMENT_OWNERSHIP_LEVELS); a page's initial is {default: -1}
 *    (common/documents/journal-entry-page.mjs l.74), an entry's {default: 0}
 *    (common/data/fields.mjs l.3786).
 *  - page text {content, format: 1}: HTML format (CONST.JOURNAL_ENTRY_PAGE_FORMATS), the
 *    import module writes the same (src/module.js l.113-116).
 *  - _stats {createdTime, duplicateSource, compendiumSource, exportSource, lastModifiedBy,
 *    systemId, systemVersion}: common/data/fields.mjs l.4020-4041.
 *  - a user's role: CONST.USER_ROLES (PLAYER 1, TRUSTED 2, ASSISTANT 3, GAMEMASTER 4).
 */

import { normalizeHtml } from "./normalize.js";

export const SALT = "0123456789abcdef0123456789abcdef";

export const USERS = [
  { _id: "userGamemaster01", name: "Gamemaster", role: 4 },
  { _id: "userAssistantGM1", name: "Assistant", role: 3 },
  { _id: "userPlayerKit001", name: "Kit", role: 1 },
  { _id: "userPlayerAsh001", name: "Ash", role: 2 }, // TRUSTED is still a player
];
const GM = "userGamemaster01";
const KIT = "userPlayerKit001";
const ASH = "userPlayerAsh001";
// The GM of the world an Adventure was built in: a user this world does not have.
const OLD_GM = "userOldAdventure";

const stats = (extra = {}) => ({
  coreVersion: "14.364", systemId: "dnd5e", systemVersion: "6.1.2",
  createdTime: 1765000000000, modifiedTime: 1765000000000, lastModifiedBy: GM,
  compendiumSource: null, duplicateSource: null, ...extra,
});

const textPage = (_id, name, content, ownership = { default: -1 }, extra = {}) => ({
  _id, name, type: "text", sort: extra.sort ?? 100000,
  title: { show: true, level: 1 }, image: {}, video: { controls: true, volume: 0.5 },
  src: null, system: {}, ownership,
  text: { content, format: 1 }, // format 1: HTML
  category: null, flags: extra.flags ?? {}, _stats: stats(extra.stats),
});

const imagePage = (_id, name, src, ownership, sort, caption = "") => ({
  _id, name, type: "image", sort,
  title: { show: true, level: 1 }, image: caption ? { caption } : {}, video: { controls: true, volume: 0.5 },
  src, system: {}, ownership, text: { format: 1 }, category: null, flags: {}, _stats: stats(),
});

const entry = (_id, name, folder, ownership, pages, extra = {}) => ({
  _id, name, folder, sort: 0, ownership, pages, categories: [],
  flags: extra.flags ?? {}, _stats: stats(extra.stats),
});

export const FOLDERS = [
  { _id: "fldLocations0001", name: "Locations", type: "JournalEntry", folder: null, sorting: "a", sort: 0, color: null, flags: {}, description: "" },
  { _id: "fldNpcs000000001", name: "NPCs", type: "JournalEntry", folder: null, sorting: "a", sort: 0, color: null, flags: {}, description: "" },
  { _id: "fldLore000000001", name: "Lore", type: "JournalEntry", folder: null, sorting: "a", sort: 0, color: null, flags: {}, description: "" },
  { _id: "fldImported00001", name: "Gullwrack Sound (OnlyWorlds)", type: "JournalEntry", folder: null, sorting: "a", sort: 0, color: null, flags: {}, description: "" },
  { _id: "fldPlayerNotes01", name: "Player Notes", type: "JournalEntry", folder: null, sorting: "a", sort: 0, color: null, flags: {}, description: "" },
  { _id: "fldActorsNpcs001", name: "NPCs", type: "Actor", folder: null, sorting: "a", sort: 0, color: null, flags: {}, description: "" },
  { _id: "fldActorsBeasts1", name: "Bestiary", type: "Actor", folder: null, sorting: "a", sort: 0, color: null, flags: {}, description: "" },
  { _id: "fldActorsParty01", name: "The Party", type: "Actor", folder: null, sorting: "a", sort: 0, color: null, flags: {}, description: "" },
  { _id: "fldUnchosen00001", name: "Scratch", type: "JournalEntry", folder: null, sorting: "a", sort: 0, color: null, flags: {}, description: "" },
];

// The ids the faults name, kept apart so tests can find them.
export const IDS = {
  harbour: "jrnHarbour000001", harbourShown: "pgHarbourShown01", harbourGm: "pgHarbourGmPage1",
  mire: "jrnCaptainMire01", mirePage: "pgCaptainMire001",
  bell: "jrnDrownedBell01", bellText: "pgBellText000001", bellGmImage: "pgBellGmImage001", bellImage: "pgBellImage00001",
  ledger: "jrnSmuggLedger01", ledgerPage: "pgLedger00000001",
  kitDiary: "jrnKitDiary00001", sessionZero: "jrnSessionZero01", ashcombe: "jrnAshcombe00001",
  imported: "jrnImportChars01", impHale: "pgImportHale0001", impHaleCopy: "pgImportHale0002", impGm: "pgImportGmOnly01",
  inherit: "jrnInheritNone01", heldBack: "jrnHeldFromAsh01", scratch: "jrnScratch000001", mdPage: "jrnMarkdownPage1",
  sela: "actSelaVenn00001", orrin: "actOrrinGrey0001", kitPc: "actKitPc00000001", ashPc: "actAshPc00000001",
  drake: "actReefDrake0001", mite: "actBogMite000001", lurker: "actDeepLurker001", oldOrrin: "actOldOrrin00001",
  pf2: "actPf2Visitor001",
};

// The import module's flag ids (OnlyWorlds element uuids), foundry-converter src/module.js l.121.
export const FLAG = {
  hale: "7f3c1d2e-4b5a-4c6d-8e9f-0a1b2c3d4e5f",
  gmOnly: "8a4d2e3f-5c6b-4d7e-9f0a-1b2c3d4e5f60",
};

export const JOURNALS = [
  // Fault: a GM page in a visible entry; a data: picture and a Foundry-data picture in a
  // visible page; an @Embed of the GM page inside the visible page (text-editor.mjs l.218).
  entry(IDS.harbour, "Harbour of Gulls", "fldLocations0001", { default: 2, [GM]: 3 }, [
    textPage(IDS.harbourShown, "Harbour of Gulls",
      `<p>SHOWN_HARBOUR the gulls nest on the breakwater.</p>` +
      `<p><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="></p>` +
      `<p><img src="worlds/gullwrack/maps/harbour.webp" alt="harbour"></p>` +
      `<p>@Embed[JournalEntry.${"jrnHarbour000001"}.JournalEntryPage.${"pgHarbourGmPage1"} inline]</p>` +
      `<p>@Embed[uuid=JournalEntry.jrnHarbour000001.JournalEntryPage.pgHarbourGmPage1 caption=false]{the cellar plan}</p>` +
      `<p>See also @UUID[.pgHarbourGmPage1] and @UUID[.pgHarbourGmPage1]{the GM's notes}.</p>`,
      { default: -1 }, { sort: 100000 }),
    textPage(IDS.harbourGm, "GM_HARBOUR_PAGE_TITLE",
      `<p>GM_HARBOUR_PAGE the harbourmaster is in the smugglers' pay.</p>`,
      { default: 0 }, { sort: 200000 }),
  ]),

  // Fault: an unrevealed secret section (must not cross) and a revealed one (must cross).
  // A label-less link to a GM-only entry; a legacy link by name; a link to an actor.
  entry(IDS.mire, "Captain Mire", "fldNpcs000000001", { default: 2 }, [
    textPage(IDS.mirePage, "Captain Mire",
      `<p>SHOWN_MIRE captains the Gull's Revenge.</p>` +
      `<section class="secret" id="secret-aaaaaaaaaaaaaaaa"><p>GM_UNREVEALED_MIRE she sank her own brother's ship.</p></section>` +
      `<section class="secret revealed" id="secret-bbbbbbbbbbbbbbbb"><p>SHOWN_REVEALED_MIRE she wears a drowned man's ring.</p></section>` +
      `<p>She keeps @UUID[JournalEntry.jrnSmuggLedger01] in her cabin.</p>` +
      `<p>Her rival: @JournalEntry[Harbour of Gulls]{the harbour}. Her first mate: @Actor[actSelaVenn00001].</p>` +
      `<p>Labelled GM link: @UUID[JournalEntry.jrnSmuggLedger01]{a ledger}.</p>`),
  ]),

  // Fault: a GM image page in a visible entry; a visible https image page gives image_url.
  entry(IDS.bell, "The Drowned Bell", "fldLocations0001", { default: 2 }, [
    textPage(IDS.bellText, "The Drowned Bell", `<p>SHOWN_BELL rings at low tide.</p>`, { default: -1 }, { sort: 100000 }),
    imagePage(IDS.bellGmImage, "GM_BELL_IMAGE_TITLE", "https://example.org/GM_BELL_IMAGE.png", { default: 0 }, 200000, "GM_BELL_CAPTION"),
    imagePage(IDS.bellImage, "The bell", "https://example.org/shown-bell.png", { default: -1 }, 300000, "SHOWN_BELL_CAPTION"),
  ]),

  // A GM-only entry (default NONE): one hidden element.
  entry(IDS.ledger, "GM_LEDGER_NAME", "fldLore000000001", { default: 0, [GM]: 3 }, [
    textPage(IDS.ledgerPage, "GM_LEDGER_NAME", `<p>GM_LEDGER the accounts of the Gull's Revenge.</p>`),
  ]),

  // Fault: a player's own journal: left out unless ticked.
  entry(IDS.kitDiary, "GM_KIT_DIARY_NAME", "fldPlayerNotes01", { default: 0, [KIT]: 3 }, [
    textPage("pgKitDiary000001", "Day one", `<p>GM_KIT_DIARY I think Mire is lying.</p>`),
  ]),

  // Fault: a GM-made entry with the GM at Owner: crosses (a GM never makes an entry a player's).
  entry(IDS.sessionZero, "Session Zero", "fldLore000000001", { default: 2, [GM]: 3, userAssistantGM1: 3 }, [
    textPage("pgSessionZero001", "Session Zero", `<p>SHOWN_SESSION_ZERO lines and veils.</p>`),
  ]),

  // Fault: a campaign moved by an Adventure: its owner id names no user here, so it counts
  // as the GM's and crosses; its _stats say where it came from
  // (adventure.mjs keeps ids and stats; world-collection.mjs l.115 compendiumSource).
  entry(IDS.ashcombe, "GM_ASHCOMBE_NAME", "fldNpcs000000001", { default: 0, [OLD_GM]: 3 }, [
    textPage("pgAshcombe000001", "GM_ASHCOMBE_NAME", `<p>GM_ASHCOMBE plots against the crown.</p>`),
  ], { stats: { lastModifiedBy: OLD_GM, compendiumSource: "Compendium.gullwrack-adventure.journals.JournalEntry.jrnAshcombe00001" } }),

  // Fault: a page duplicated inside an imported journal: two pages carry one flag id, the
  // copy carries its own duplicateSource; the export gives the copy a derived id.
  // The import's three blocks (src/html.js l.128-152) and a paragraph the GM added.
  entry(IDS.imported, "Characters", "fldImported00001", { default: 0 }, [
    textPage(IDS.impHale, "Mara Hale",
      `<p>SHOWN_HALE a lighthouse keeper.</p>\n` +
      `<dl>\n<dt>Supertype</dt><dd>IMPORT_FIELD_LIST</dd>\n</dl>\n` +
      `<section class="ow-connections">\n<h2>Connections</h2>\n<h3>Friends</h3>\n<ul>\n<li>@UUID[Compendium.ow-gullwrack.lore.JournalEntry.x.JournalEntryPage.y]{IMPORT_CONNECTION}</li>\n</ul>\n</section>\n` +
      `<details class="ow-metadata">\n<summary>Import metadata</summary>\n<dl>\n<dt>x_note</dt><dd>IMPORT_METADATA</dd>\n</dl>\n</details>\n` +
      `<p>SHOWN_HALE_ADDED_BY_GM she owes Mire money.</p>\n` +
      `<p>Markdown kept from OnlyWorlds: [the keeper's secret](ow://character/${"8a4d2e3f-5c6b-4d7e-9f0a-1b2c3d4e5f60"}) and [Mire](ow://character/00000000-0000-4000-8000-000000000000).</p>`,
      { default: 2 },
      { sort: 100000, flags: { "ow-foundry": { uuid: "7f3c1d2e-4b5a-4c6d-8e9f-0a1b2c3d4e5f", type: "character" } }, stats: { createdTime: 1765000000000 } }),
    textPage(IDS.impHaleCopy, "Mara Hale (copy)",
      `<p>SHOWN_HALE_COPY a second keeper.</p>`,
      { default: 2 },
      { sort: 200000, flags: { "ow-foundry": { uuid: "7f3c1d2e-4b5a-4c6d-8e9f-0a1b2c3d4e5f", type: "character" } },
        stats: { createdTime: 1765000999999, duplicateSource: "JournalEntry.jrnImportChars01.JournalEntryPage.pgImportHale0001" } }),
    textPage(IDS.impGm, "GM_IMPORTED_GM_NAME",
      `<p>GM_IMPORTED_GM_PAGE the keeper's secret.</p>`,
      { default: -1 }, // inherits the journal's NONE (the import writes default 0 on every journal, module.js l.129)
      { sort: 300000, flags: { "ow-foundry": { uuid: "8a4d2e3f-5c6b-4d7e-9f0a-1b2c3d4e5f60", type: "character" } } }),
  ], { flags: { "ow-foundry": { type: "character", world: "Gullwrack Sound" } } }),

  // A page at INHERIT under an entry at NONE: hidden, though its own default says nothing.
  entry(IDS.inherit, "GM_INHERIT_NAME", "fldLore000000001", { default: 0 }, [
    textPage("pgInherit0000001", "GM_INHERIT_NAME", `<p>GM_INHERIT nobody sees this.</p>`, { default: -1 }),
  ]),

  // Shown to all players but held from one (Ash at NONE by name): a secret from Ash, so
  // hidden in the file every player may get (stricter than the entry's default alone).
  entry(IDS.heldBack, "GM_HELD_FROM_ASH_NAME", "fldLore000000001", { default: 2, [ASH]: 0 }, [
    textPage("pgHeldFromAsh001", "GM_HELD_FROM_ASH_NAME", `<p>GM_HELD_FROM_ASH Kit's private lead.</p>`),
  ]),

  // In a folder the GM never chose a type for: left out of both files.
  entry(IDS.scratch, "GM_SCRATCH_NAME", "fldUnchosen00001", { default: 2 }, [
    textPage("pgScratch0000001", "GM_SCRATCH_NAME", `<p>GM_SCRATCH unsorted.</p>`),
  ]),

  // A Markdown page (format 2) whose HTML is in text.content as usual, and a second page
  // with only its Markdown source (the sheet converts lazily: journal-entry-page-text-sheet.mjs l.94).
  entry(IDS.mdPage, "Tide Tables", "fldLore000000001", { default: 2 }, [
    { ...textPage("pgMarkdown000001", "Tide Tables", `<p>SHOWN_TIDES high water at noon.</p>`), text: { content: `<p>SHOWN_TIDES high water at noon.</p>`, markdown: "SHOWN_TIDES high water at noon.", format: 2 } },
    { ...textPage("pgMarkdown000002", "Neap tides", ""), sort: 200000, text: { markdown: `SHOWN_NEAP neap tide.\n\n<section class="secret"><p>GM_NEAP_SECRET</p></section>`, format: 2 } },
  ]),
];

// dnd5e 6.1.2 actors (module/data/actor/character.mjs, npc.mjs): abilities.<id>.value is
// stored; hp.max is null when computed (character.mjs l.64); details.level is not stored
// (templates/details.mjs l.35 persisted:false): the glue reads both into `prepared`.
const abilities = (s) => Object.fromEntries(
  ["str", "dex", "con", "int", "wis", "cha"].map((k, i) => [k, {
    value: s[i], proficient: 0, max: null,
    bonuses: { check: "", save: "" }, check: { roll: { min: null, max: null, mode: 0 } },
    save: { roll: { min: null, max: null, mode: 0 } },
  }]),
);

const actor = (_id, name, type, folder, ownership, system, extra = {}) => ({
  _id, name, type, folder, img: extra.img ?? "icons/svg/mystery-man.svg",
  ownership, system, items: [], effects: [], sort: 0, flags: {},
  prototypeToken: { name, actorLink: type === "character" }, _stats: stats(extra.stats),
  prepared: extra.prepared ?? {},
});

export const ACTORS = [
  // Fault: an actor's private biography. Observer: biography crosses but its unrevealed
  // secret; the numbers in the standard's fields; hp.max null, the prepared number used.
  actor(IDS.sela, "Sela Venn", "npc", "fldActorsNpcs001", { default: 2 }, {
    abilities: abilities([12, 16, 13, 14, 10, 15]),
    attributes: { hp: { value: 9, max: null, temp: null, tempmax: null, bonuses: { level: "", overall: "" } } },
    details: {
      biography: {
        value: `<p>SHOWN_SELA_BIO first mate of the Gull's Revenge.</p><section class="secret"><p>GM_SELA_BIO_SECRET she reports to the crown.</p></section>`,
        public: `<p>SHOWN_SELA_PUBLIC a sharp-eyed sailor.</p>`,
      },
      cr: 1, alignment: "", ideal: "", bond: "", flaw: "", race: null, type: { value: "humanoid" },
    },
  }, { img: "https://example.org/sela.png", prepared: { level: 0, hpMax: 27 } }),

  // Fault: a Limited NPC's numbers. Limited: name, portrait and biography.public cross;
  // biography.value and the numbers go to the hidden Narrative as one line.
  actor(IDS.orrin, "Orrin the Grey", "npc", "fldActorsNpcs001", { default: 1 }, {
    abilities: abilities([17, 9, 15, 11, 13, 8]),
    attributes: { hp: { value: 52, max: 52, temp: null, tempmax: null, formula: "7d8+21", bonuses: { level: "", overall: "" } } },
    details: {
      biography: {
        value: `<p>GM_ORRIN_PRIVATE_BIO he is the smugglers' paymaster.</p>`,
        public: `<p>SHOWN_ORRIN_PUBLIC an old sailor with a grey beard.</p>`,
      },
      cr: 3, alignment: "", ideal: "", bond: "", flaw: "", race: null, type: { value: "humanoid" },
    },
  }, { img: "worlds/gullwrack/portraits/orrin.webp", prepared: { level: 4, hpMax: 52 } }),

  // The party's own characters: owned by their player, at NONE for the others (the common
  // default). Kit's PC is in a folder typed Character.
  actor(IDS.kitPc, "Kit's Ranger", "character", "fldActorsParty01", { default: 0, [KIT]: 3 }, {
    abilities: abilities([10, 17, 14, 10, 15, 8]),
    attributes: { hp: { value: 31, max: null, temp: null, tempmax: null, bonuses: { level: "", overall: "" } } },
    details: { biography: { value: `<p>PC_KIT_BIO raised in the marsh.</p>`, public: "" }, alignment: "", ideal: "", bond: "", flaw: "", race: null, xp: { value: 2700 } },
  }, { prepared: { level: 4, hpMax: 31 } }),

  // Below Limited: hidden whole, numbers in their fields.
  actor(IDS.lurker, "GM_LURKER_NAME", "npc", "fldActorsBeasts1", { default: 0 }, {
    abilities: abilities([18, 10, 16, 3, 12, 5]),
    attributes: { hp: { value: 85, max: 85, temp: null, tempmax: null, formula: "10d10+30", bonuses: { level: "", overall: "" } } },
    details: { biography: { value: `<p>GM_LURKER lives under the bell.</p>`, public: "" }, cr: 5, type: { value: "monstrosity" } },
  }, { prepared: { level: 0, hpMax: 85 } }),

  // A creature at Observer with a fractional challenge rating (0.25 is "1/4").
  actor(IDS.mite, "Bog Mite", "npc", "fldActorsBeasts1", { default: 2 }, {
    abilities: abilities([6, 14, 10, 2, 10, 4]),
    attributes: { hp: { value: 7, max: 7, temp: null, tempmax: null, formula: "2d6", bonuses: { level: "", overall: "" } } },
    details: { biography: { value: `<p>SHOWN_MITE swarms in the reeds.</p>`, public: "" }, cr: 0.25, type: { value: "beast" } },
  }, { prepared: { level: 0, hpMax: 7 } }),

  // A creature at Observer with an integer challenge rating.
  actor(IDS.drake, "Reef Drake", "npc", "fldActorsBeasts1", { default: 2 }, {
    abilities: abilities([19, 12, 17, 6, 11, 9]),
    attributes: { hp: { value: 68, max: 68, temp: null, tempmax: null, formula: "8d10+24", bonuses: { level: "", overall: "" } } },
    details: { biography: { value: `<p>SHOWN_DRAKE nests on the outer reef.</p>`, public: "" }, cr: 4, type: { value: "dragon" } },
  }, { img: "https://example.org/drake.webp", prepared: { level: 0, hpMax: 68 } }),

  // A dnd5e 5.x actor (Foundry 13 world): the paths read here are the same as 6.1.2's
  // (dnd5e release-5.3.3: templates/details.mjs l.18-20 biography, common.mjs l.33 abilities,
  // npc.mjs l.97 cr); details.level was never stored (character.mjs l.162). 5.x keeps the
  // older ability shape (checkBonus/saveBonus derived, no check/save objects).
  actor(IDS.oldOrrin, "Old Orrin", "npc", "fldActorsNpcs001", { default: 1 }, {
    abilities: Object.fromEntries(["str", "dex", "con", "int", "wis", "cha"].map((k, i) => [k, {
      value: [16, 10, 14, 12, 11, 9][i], proficient: 0, max: null, bonuses: { check: "", save: "" },
    }])),
    attributes: { hp: { value: 40, max: 40, temp: null, tempmax: null, formula: "", bonuses: { level: "", overall: "" } } },
    details: {
      biography: { value: `<p>GM_OLD_ORRIN_PRIVATE he kept the ledger before Mire.</p>`, public: `<p>SHOWN_OLD_ORRIN_PUBLIC retired.</p>` },
      cr: 2, type: { value: "humanoid" },
    },
  }, { stats: { coreVersion: "13.348", systemVersion: "5.3.3" }, prepared: { level: 0, hpMax: 40 } }),

  // Another system: name and portrait only, whatever its system holds.
  actor(IDS.pf2, "Visiting Oracle", "character", "fldActorsNpcs001", { default: 2 }, {
    details: { biography: { backstory: "<p>GM_PF2_BACKSTORY never read.</p>" }, level: { value: 5 } },
  }, { img: "https://example.org/oracle.png", stats: { systemId: "pf2e", systemVersion: "8.7.2" } }),
];

// A compendium pack of journals: the pack's level for the player role decides, the
// documents' own ownership is ignored (document.mjs l.394; compendium-collection.mjs l.433).
export const PACKS = [
  {
    collection: "world.gullwrack-handouts", label: "Handouts", documentName: "JournalEntry",
    ownership: { GAMEMASTER: "OWNER", ASSISTANT: "OWNER", TRUSTED: "INHERIT", PLAYER: "OBSERVER" },
    folders: [],
    documents: [
      entry("jrnPackHandout01", "Harbour Notice", null, { default: 0 }, [
        textPage("pgPackHandout001", "Harbour Notice", `<p>SHOWN_PACK_HANDOUT no fishing after dark.</p><section class="secret"><p>GM_PACK_SECRET</p></section>`, { default: 0 }),
      ]),
    ],
  },
  {
    collection: "world.gullwrack-gm", label: "GM Vault", documentName: "JournalEntry",
    // A world's pack configuration starts PLAYER at INHERIT: NONE for a player (l.105, l.433-440).
    ownership: { GAMEMASTER: "OWNER", ASSISTANT: "OWNER", TRUSTED: "INHERIT", PLAYER: "INHERIT" },
    folders: [],
    documents: [
      entry("jrnPackVault0001", "GM_PACK_VAULT_NAME", null, { default: 2 }, [
        textPage("pgPackVault00001", "GM_PACK_VAULT_NAME", `<p>GM_PACK_VAULT the real map.</p>`, { default: 2 }),
      ]),
    ],
  },
];

/** The GM's choices: each row's type, as the dialog would hand them in. */
export const CHOICES = {
  folders: {
    "Folder.fldLocations0001": "location",
    "Folder.fldNpcs000000001": "character",
    "Folder.fldLore000000001": "narrative",
    "Folder.fldImported00001": "*",
    "Folder.fldPlayerNotes01": "narrative",
    "Folder.fldActorsNpcs001": "character",
    "Folder.fldActorsBeasts1": "creature",
    "Folder.fldActorsParty01": "character",
    "pack:world.gullwrack-handouts": "object",
    "pack:world.gullwrack-gm": "narrative",
    // fldUnchosen00001 is left blank: left out.
  },
  playerJournals: [],
  playerCharactersVisible: false,
};

export function campaign(overrides = {}) {
  return {
    normalizeHtml,
    campaign: { title: "Gullwrack Campaign" },
    salt: SALT,
    producer: { tool: "onlyworlds-export", version: "0.1.0" },
    systemId: "dnd5e",
    users: USERS,
    folders: FOLDERS,
    journals: JOURNALS,
    actors: ACTORS,
    packs: PACKS,
    choices: CHOICES,
    ...overrides,
  };
}
