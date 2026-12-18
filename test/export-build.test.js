// Planted faults: the cases where a careless export would leak the GM's text, each read in
// the players' file as absent and in the GM's file as hidden (or crossing, where it must),
// and the two files' equation (the players' file is the GM's file less its hidden elements)
// asserted on every fixture variant.
import { test } from "node:test";
import assert from "node:assert/strict";
import { unzipSync, strFromU8 } from "fflate";
import { buildExport } from "../export-module/src/export/build.js";
import { writeBoth } from "../export-module/src/export/write.js";
import { elementId, hiddenId } from "../export-module/src/export/ids.js";
import { folderRows, initialChoices, guessType, IMPORTED } from "../export-module/src/export/folders.js";
import { campaign, IDS, FLAG, CHOICES, SALT } from "./export-fixtures/campaign.js";
import { normalizeHtml } from "./export-fixtures/normalize.js";

const VARIANTS = {
  base: () => campaign(),
  "player journal ticked": () => campaign({ choices: { ...CHOICES, playerJournals: [`JournalEntry.${IDS.kitDiary}`] } }),
  "player characters visible": () => campaign({ choices: { ...CHOICES, playerCharactersVisible: true } }),
  "another world's salt": () => campaign({ salt: "fedcba9876543210fedcba9876543210" }),
  "the dialog's first guesses": () => campaign({ choices: { folders: initialChoices(folderRows(campaign())) } }),
};

/** Both files, unzipped: path → { text, json }. */
function run(input) {
  const result = buildExport(input);
  const files = writeBoth(result);
  const open = (bytes) => {
    const out = new Map();
    for (const [path, data] of Object.entries(unzipSync(bytes))) {
      const text = strFromU8(data);
      let json = null;
      if (path.endsWith(".json")) json = JSON.parse(text);
      out.set(path, { bytes: data, text, json });
    }
    return out;
  };
  return { result, files, gm: open(files.gm.bytes), players: open(files.players.bytes) };
}

const allText = (zip) => [...zip.values()].map((f) => f.text).join("\n");
const elementsOf = (zip) => [...zip.entries()].filter(([p]) => p.includes("/elements/")).map(([, f]) => f.json);
const byId = (zip, id) => elementsOf(zip).find((e) => e.id === id);

/** The two files' equation: the players' file is the GM's file less its hidden elements. */
function assertEquation({ gm, players }) {
  let checked = 0;
  for (const [path, f] of players) {
    assert.ok(gm.has(path), `players' ${path} is in the GM's file`);
    assert.deepEqual(f.bytes, gm.get(path).bytes, `${path} is byte for byte the GM's`);
    assert.ok(!f.json?.hidden, `${path} is not hidden`);
    checked++;
  }
  for (const [path, f] of gm) {
    if (players.has(path)) continue;
    assert.equal(f.json?.hidden, true, `${path}, left out of the players' file, is a hidden element`);
    checked++;
  }
  assert.equal(checked, gm.size);
  // And the players' file holds no link to an element it leaves out.
  const ids = new Set(elementsOf(players).map((e) => e.id));
  for (const e of elementsOf(players)) {
    for (const [, id] of JSON.stringify(e).matchAll(/ow:\/\/[a-z_]+\/([0-9a-f-]{36})/gi)) {
      assert.ok(ids.has(id.toLowerCase()), `${e.name} links to ${id}, which the players' file holds`);
    }
    for (const [k, v] of Object.entries(e)) {
      if (k === "id" || k === "x_foundry_uuid") continue;
      for (const x of [v].flat()) if (typeof x === "string" && /^[0-9a-f-]{36}$/.test(x)) assert.ok(ids.has(x), `${e.name}.${k}`);
    }
  }
  return checked;
}

for (const [name, make] of Object.entries(VARIANTS)) {
  test(`the players' file is the GM's file less its hidden elements: ${name}`, () => {
    const r = run(make());
    assert.ok(assertEquation(r) > 10);
    // Every GM_ marker is absent from the players' file, whatever the variant.
    const leaked = allText(r.players).match(/GM_[A-Z_]+/g);
    assert.equal(leaked, null, `leaked: ${leaked}`);
  });
}

test("world.json: derived id, the campaign's name, producer with input foundry-world", () => {
  const { gm, players } = run(campaign());
  const w = gm.get("gullwrack-campaign/world.json").json;
  assert.equal(w.id, "bdc29586-d22d-5a5f-8cba-767a70e3947c");
  assert.equal(w.name, "Gullwrack Campaign");
  assert.deepEqual(w.producer, { tool: "onlyworlds-export", version: "0.1.0", input: "foundry-world" });
  assert.deepEqual(players.get("gullwrack-campaign/world.json").json, w);
});

test("fault: a GM page in a visible entry", () => {
  const { gm, players } = run(campaign());
  const id = elementId(SALT, `JournalEntry.${IDS.harbour}`);
  const shown = byId(players, id);
  assert.match(shown.description, /SHOWN_HARBOUR/);
  assert.ok(!/GM_HARBOUR/.test(JSON.stringify(shown)));
  const held = byId(gm, hiddenId(SALT, `JournalEntry.${IDS.harbour}`));
  assert.equal(held.hidden, true);
  assert.match(held.story, /## GM_HARBOUR_PAGE_TITLE\n\nGM_HARBOUR_PAGE/);
  assert.deepEqual(held.locations, [id]);
  assert.equal(byId(players, held.id), undefined);
});

test("fault: an unrevealed secret section (absent, hidden) and a revealed one (crosses)", () => {
  const { gm, players } = run(campaign());
  const id = elementId(SALT, `JournalEntry.${IDS.mire}`);
  const shown = byId(players, id);
  assert.match(shown.description, /SHOWN_REVEALED_MIRE/);
  assert.ok(!/GM_UNREVEALED_MIRE/.test(allText(players)));
  const held = byId(gm, hiddenId(SALT, `JournalEntry.${IDS.mire}`));
  assert.equal(held.hidden, true);
  assert.match(held.story, /GM_UNREVEALED_MIRE/);
  assert.ok(!/SHOWN_REVEALED_MIRE/.test(held.story));
  assert.deepEqual(held.characters, [id]);
});

test("fault: an actor's private biography (Observer: its secret held back)", () => {
  const { gm, players } = run(campaign());
  const id = elementId(SALT, `Actor.${IDS.sela}`);
  const shown = byId(players, id);
  assert.match(shown.description, /SHOWN_SELA_BIO/);
  assert.match(shown.description, /## Public biography\n\nSHOWN_SELA_PUBLIC/);
  assert.equal(shown.image_url, "https://example.org/sela.png");
  const held = byId(gm, hiddenId(SALT, `Actor.${IDS.sela}`));
  assert.equal(held.hidden, true);
  assert.match(held.story, /GM_SELA_BIO_SECRET/);
  // Observer: the numbers in the standard's fields; hp.max null, the prepared number used.
  assert.deepEqual(
    { STR: shown.STR, DEX: shown.DEX, CON: shown.CON, INT: shown.INT, WIS: shown.WIS, CHA: shown.CHA, hp: shown.hit_points, level: shown.level },
    { STR: 12, DEX: 16, CON: 13, INT: 14, WIS: 10, CHA: 15, hp: 27, level: undefined },
  );
  assert.ok(!("system" in shown));
});

test("fault: a Limited NPC's numbers (and its private biography) stay out of the players' file", () => {
  const { gm, players } = run(campaign());
  for (const [actorId, marker, line] of [
    [IDS.orrin, "GM_ORRIN_PRIVATE_BIO", "STR 17, DEX 9, CON 15, INT 11, WIS 13, CHA 8 · Level 4 · Hit points 52"],
    [IDS.oldOrrin, "GM_OLD_ORRIN_PRIVATE", "STR 16, DEX 10, CON 14, INT 12, WIS 11, CHA 9 · Hit points 40"], // dnd5e 5.3.3
  ]) {
    const id = elementId(SALT, `Actor.${actorId}`);
    const shown = byId(players, id);
    for (const f of ["STR", "DEX", "CON", "INT", "WIS", "CHA", "level", "hit_points", "challenge_rating"]) {
      assert.ok(!(f in shown), `${shown.name}.${f} is not in the players' file`);
    }
    assert.match(shown.description, /SHOWN_.*PUBLIC/);
    assert.ok(!shown.description.includes(marker));
    const held = byId(gm, hiddenId(SALT, `Actor.${actorId}`));
    assert.equal(held.hidden, true);
    assert.ok(held.story.includes(marker));
    assert.ok(held.story.includes(`## Numbers\n\n${line}`), held.story);
    // The element in the GM's file is the same visible element: no numbers there either.
    assert.deepEqual(byId(gm, id), shown);
  }
  // Orrin's portrait is a path in the Foundry data folder: it never crosses.
  assert.equal(byId(players, elementId(SALT, `Actor.${IDS.orrin}`)).image_url, undefined);
});

test("fault: a GM image page in a visible entry; a visible https image page gives image_url", () => {
  const { gm, players } = run(campaign());
  const id = elementId(SALT, `JournalEntry.${IDS.bell}`);
  const shown = byId(players, id);
  assert.equal(shown.image_url, "https://example.org/shown-bell.png");
  assert.match(shown.description, /SHOWN_BELL_CAPTION/);
  assert.ok(!/GM_BELL/.test(allText(players)));
  const held = byId(gm, hiddenId(SALT, `JournalEntry.${IDS.bell}`));
  assert.equal(held.hidden, true);
  assert.equal(held.image_url, "https://example.org/GM_BELL_IMAGE.png");
  assert.match(held.story, /GM_BELL_CAPTION/);
});

test("fault: a data: picture and a Foundry-data picture in a visible page cross in neither file, and are counted", () => {
  const { gm, players, result } = run(campaign());
  for (const zip of [gm, players]) {
    const text = allText(zip);
    assert.ok(!text.includes("data:image"));
    assert.ok(!text.includes("worlds/gullwrack"));
    assert.ok(!text.includes("icons/svg"));
  }
  assert.equal(result.summary.pictures.dataPictures, 1);
  // harbour.webp, orrin.webp, and four actors' default icons/svg/mystery-man.svg
  assert.equal(result.summary.pictures.localPictures, 6);
});

test("fault: a label-less link to a GM-only entry becomes nothing; a labelled one its label", () => {
  const { gm, players } = run(campaign());
  const shown = byId(players, elementId(SALT, `JournalEntry.${IDS.mire}`));
  assert.match(shown.description, /She keeps in her cabin\./);
  assert.match(shown.description, /Labelled GM link: a ledger\./);
  assert.ok(!/GM_LEDGER/.test(allText(players)));
  const ledger = byId(gm, elementId(SALT, `JournalEntry.${IDS.ledger}`));
  assert.equal(ledger.hidden, true);
  assert.match(ledger.description, /GM_LEDGER the accounts/);
  // The same rule in the GM's file: the visible element there is the same bytes.
  assert.deepEqual(byId(gm, shown.id), shown);
});

test("fault: an @Embed of a GM page inside a visible page is a link, never expanded", () => {
  const { players } = run(campaign());
  const shown = byId(players, elementId(SALT, `JournalEntry.${IDS.harbour}`));
  // The unlabelled embed is nothing; the labelled one its label; relative links to the GM page likewise.
  assert.equal(
    shown.description,
    "SHOWN_HARBOUR the gulls nest on the breakwater.\n\nthe cellar plan\n\nSee also and the GM's notes.",
  );
});

test("readable links cross as ow:// links: legacy by name, an actor, in both files alike", () => {
  const { players } = run(campaign());
  const shown = byId(players, elementId(SALT, `JournalEntry.${IDS.mire}`));
  const harbour = elementId(SALT, `JournalEntry.${IDS.harbour}`);
  const sela = elementId(SALT, `Actor.${IDS.sela}`);
  assert.ok(shown.description.includes(`[the harbour](ow://location/${harbour})`));
  assert.ok(shown.description.includes(`[Sela Venn](ow://character/${sela})`));
});

test("fault: a player's own journal is left out, and crosses when ticked", () => {
  const base = run(campaign());
  assert.ok(!/GM_KIT_DIARY/.test(allText(base.gm)));
  assert.deepEqual(base.result.summary.journals.playerOwned, [{ uuid: `JournalEntry.${IDS.kitDiary}`, name: "GM_KIT_DIARY_NAME", included: false }]);
  const ticked = run(campaign({ choices: { ...CHOICES, playerJournals: [`JournalEntry.${IDS.kitDiary}`] } }));
  const diary = byId(ticked.gm, elementId(SALT, `JournalEntry.${IDS.kitDiary}`));
  assert.equal(diary.hidden, true); // default NONE: the other players cannot read it
  assert.ok(!/GM_KIT_DIARY/.test(allText(ticked.players)));
});

test("fault: a GM-made entry with the GM at Owner crosses", () => {
  const { players } = run(campaign());
  const e = byId(players, elementId(SALT, `JournalEntry.${IDS.sessionZero}`));
  assert.match(e.description, /SHOWN_SESSION_ZERO/);
});

test("fault: a campaign moved by an Adventure crosses as the GM's", () => {
  const { gm, players, result } = run(campaign());
  const e = byId(gm, elementId(SALT, `JournalEntry.${IDS.ashcombe}`));
  assert.equal(e.hidden, true);
  assert.match(e.description, /GM_ASHCOMBE plots/);
  assert.equal(byId(players, e.id), undefined);
  assert.equal(result.summary.journals.unknownOwner, 1);
  assert.equal(result.summary.published, 1);
  assert.ok(!result.summary.journals.playerOwned.some((p) => p.uuid.endsWith(IDS.ashcombe)));
});

test("fault: a page duplicated inside an imported journal gets two ids; the import's blocks go", () => {
  const { gm, players } = run(campaign());
  const hale = byId(players, FLAG.hale);
  assert.equal(hale.name, "Mara Hale");
  const copy = byId(players, elementId(SALT, `JournalEntry.${IDS.imported}.JournalEntryPage.${IDS.impHaleCopy}`));
  assert.equal(copy.name, "Mara Hale (copy)");
  assert.notEqual(copy.id, hale.id);
  // The three blocks are out; what the GM added stays.
  assert.match(hale.description, /SHOWN_HALE a lighthouse keeper\./);
  assert.match(hale.description, /SHOWN_HALE_ADDED_BY_GM/);
  assert.ok(!/IMPORT_FIELD_LIST|IMPORT_CONNECTION|IMPORT_METADATA|Connections/.test(hale.description));
  // A GM page of the import: its own hidden element, with the id its flag holds.
  const gmPage = byId(gm, FLAG.gmOnly);
  assert.equal(gmPage.hidden, true);
  assert.equal(gmPage.x_foundry_uuid, `JournalEntry.${IDS.imported}.JournalEntryPage.${IDS.impGm}`);
  // Markdown from OnlyWorlds that links the hidden page keeps only its label.
  assert.match(hale.description, /Markdown kept from OnlyWorlds: the keeper's secret and Mire\./);
});

test("the duplicate guard: without duplicateSource, the newer createdTime takes the derived id", () => {
  const input = campaign();
  const journals = input.journals.map((j) => j._id !== IDS.imported ? j : {
    ...j,
    pages: j.pages.map((p) => p._id !== IDS.impHaleCopy ? p : { ...p, _stats: { ...p._stats, duplicateSource: null } }),
  });
  const r = buildExport({ ...input, journals });
  const chars = r.elements.character;
  assert.equal(chars.find((e) => e.name === "Mara Hale").id, FLAG.hale);
  assert.notEqual(chars.find((e) => e.name === "Mara Hale (copy)").id, FLAG.hale);
  // Swap the times: the other page keeps the flag id.
  const swapped = journals.map((j) => j._id !== IDS.imported ? j : {
    ...j,
    pages: j.pages.map((p) => p._id === IDS.impHale ? { ...p, _stats: { ...p._stats, createdTime: 1766000000000 } } : p),
  });
  const r2 = buildExport({ ...input, journals: swapped });
  assert.equal(r2.elements.character.find((e) => e.name === "Mara Hale (copy)").id, FLAG.hale);
});

test("fault: one adventure's journal exported from two worlds gets two ids; one world twice, the same", () => {
  const a = buildExport(campaign());
  const b = buildExport(campaign({ salt: "fedcba9876543210fedcba9876543210" }));
  const again = buildExport(campaign());
  const idsOf = (r) => Object.values(r.elements).flat().filter((e) => !Object.values(FLAG).includes(e.id)).map((e) => e.id);
  const ia = new Set(idsOf(a));
  assert.ok(idsOf(b).every((id) => !ia.has(id)));
  assert.notEqual(a.world.id, b.world.id);
  assert.deepEqual(again.elements, a.elements);
  // The import's flag ids are kept in both worlds: OnlyWorlds made them, once.
  assert.ok(b.elements.character.some((e) => e.id === FLAG.hale));
});

test("compendium packs: the pack's player level decides; secrets still held back", () => {
  const { gm, players } = run(campaign());
  const notice = byId(players, elementId(SALT, "Compendium.world.gullwrack-handouts.JournalEntry.jrnPackHandout01"));
  assert.match(notice.description, /SHOWN_PACK_HANDOUT/);
  assert.ok(!/GM_PACK/.test(allText(players)));
  const vault = byId(gm, elementId(SALT, "Compendium.world.gullwrack-gm.JournalEntry.jrnPackVault0001"));
  assert.equal(vault.hidden, true);
});

test("INHERIT under NONE, and a page held from one player, are hidden; an unchosen folder is left out", () => {
  const { gm } = run(campaign());
  assert.equal(byId(gm, elementId(SALT, `JournalEntry.${IDS.inherit}`)).hidden, true);
  assert.equal(byId(gm, elementId(SALT, `JournalEntry.${IDS.heldBack}`)).hidden, true);
  assert.ok(!/GM_SCRATCH/.test(allText(gm)));
});

test("Markdown pages: their HTML; a page with only Markdown source, its secret still held back", () => {
  const { gm, players } = run(campaign());
  const e = byId(players, elementId(SALT, `JournalEntry.${IDS.mdPage}`));
  assert.equal(e.description, "SHOWN_TIDES high water at noon.\n\n## Neap tides\n\nSHOWN_NEAP neap tide.");
  assert.match(byId(gm, hiddenId(SALT, `JournalEntry.${IDS.mdPage}`)).story, /GM_NEAP_SECRET/);
});

test("the party's characters: hidden and named in the summary; visible with the tick", () => {
  const base = run(campaign());
  const id = elementId(SALT, `Actor.${IDS.kitPc}`);
  assert.deepEqual(base.result.summary.actors.hiddenPlayerCharacters, ["Kit's Ranger"]);
  assert.equal(byId(base.gm, id).hidden, true);
  assert.equal(byId(base.gm, id).hit_points, 31);
  assert.ok(!/PC_KIT_BIO/.test(allText(base.players)));
  const ticked = run(campaign({ choices: { ...CHOICES, playerCharactersVisible: true } }));
  const pc = byId(ticked.players, id);
  assert.match(pc.description, /PC_KIT_BIO/);
  assert.deepEqual([pc.level, pc.hit_points, pc.DEX], [4, 31, 17]);
  assert.deepEqual(ticked.result.summary.actors.hiddenPlayerCharacters, []);
});

test("creatures: challenge_rating from details.cr; a fractional rating said in the text", () => {
  const { gm, players } = run(campaign());
  const drake = byId(players, elementId(SALT, `Actor.${IDS.drake}`));
  assert.equal(drake.challenge_rating, 4);
  assert.ok(!("STR" in drake) && !("hit_points" in drake));
  const mite = byId(players, elementId(SALT, `Actor.${IDS.mite}`));
  assert.equal(mite.challenge_rating, undefined);
  assert.match(mite.description, /Challenge rating 1\/4\./);
  const lurker = byId(gm, elementId(SALT, `Actor.${IDS.lurker}`));
  assert.equal(lurker.hidden, true);
  assert.equal(lurker.challenge_rating, 5);
});

test("another system's actor crosses with its name and portrait only, and the summary names the system", () => {
  const { players, result } = run(campaign());
  const e = byId(players, elementId(SALT, `Actor.${IDS.pf2}`));
  assert.deepEqual(Object.keys(e).sort(), ["id", "image_url", "name", "x_foundry_uuid"]);
  assert.deepEqual(result.summary.actors.otherSystems, { pf2e: 1 });
});

test("every element carries x_foundry_uuid; no raw system object crosses", () => {
  const { gm } = run(campaign());
  let checked = 0;
  for (const e of elementsOf(gm)) {
    assert.match(e.x_foundry_uuid, /^(JournalEntry|Actor|Compendium)\./, e.name);
    assert.ok(!("system" in e) && !("flags" in e) && !("ownership" in e), e.name);
    checked++;
  }
  assert.equal(checked, 30);
});

test("folder rows: a type is guessed only for an unambiguous folder name", () => {
  const rows = folderRows(campaign());
  const row = (label) => rows.find((r) => r.label === label);
  assert.equal(row("Journal: Locations").guess, "location");
  assert.equal(row("Journal: NPCs").guess, "character");
  assert.equal(row("Journal: Lore").guess, "");
  assert.equal(row("Journal: Gullwrack Sound (OnlyWorlds)").guess, IMPORTED);
  assert.equal(row("Actors: Bestiary").guess, "creature");
  assert.equal(row("Actors: The Party").guess, "");
  assert.equal(row("Handouts (top level)").count, 1);
  assert.equal(guessType("Places", "Actor"), "");
  assert.equal(guessType(" monsters ", "Actor"), "creature");
});

test("link forms: legacy @Compendium[pack.id], a rendered <a data-uuid>, a sibling page by relative uuid", () => {
  const page = (_id, name, content, ownership = { default: -1 }, sort = 0) => ({ _id, name, type: "text", sort, ownership, text: { content, format: 1 }, flags: {}, _stats: {} });
  const input = {
    campaign: { title: "Links" }, salt: SALT, normalizeHtml, users: [{ _id: "gm", role: 4 }, { _id: "p1", role: 1 }],
    folders: [], actors: [],
    journals: [{
      _id: "jrnLinks00000001", name: "Links", folder: null, ownership: { default: 2 }, flags: {}, _stats: {},
      pages: [
        page("pgLinksA00000001", "A",
          `<p>1 @Compendium[world.notes.jrnPackOpen00001]</p>` +
          `<p>2 <a class="content-link" data-uuid="Compendium.world.notes.JournalEntry.jrnPackOpen00001">rendered</a></p>` +
          `<p>3 @UUID[.pgLinksB00000001]{sibling}</p>` +
          `<p>4 @UUID[.pgLinksC00000001]</p>` +
          `<p>5 @Item[xyz]{a sword} @Scene[abc]</p>`, { default: -1 }, 1),
        page("pgLinksB00000001", "B", "<p>b</p>", { default: -1 }, 2),
        page("pgLinksC00000001", "GM_C", "<p>GM_C</p>", { default: 0 }, 3),
      ],
    }],
    packs: [{
      collection: "world.notes", label: "Notes", documentName: "JournalEntry", ownership: { PLAYER: "OBSERVER" }, folders: [],
      documents: [{ _id: "jrnPackOpen00001", name: "Open Note", folder: null, ownership: { default: 0 }, flags: {}, _stats: {}, pages: [page("pgPackOpen000001", "Open Note", "<p>open</p>")] }],
    }],
    choices: { folders: { "root:JournalEntry": "narrative", "pack:world.notes": "narrative" } },
  };
  const r = run(input);
  assertEquation(r);
  const links = byId(r.players, elementId(SALT, "JournalEntry.jrnLinks00000001"));
  const open = elementId(SALT, "Compendium.world.notes.JournalEntry.jrnPackOpen00001");
  const self = elementId(SALT, "JournalEntry.jrnLinks00000001");
  assert.equal(
    links.description,
    `1 [Open Note](ow://narrative/${open})\n\n2 [rendered](ow://narrative/${open})\n\n3 [sibling](ow://narrative/${self})\n\n4\n\n5 a sword\n\n## B\n\nb`,
  );
});
