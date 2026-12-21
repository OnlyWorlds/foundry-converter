// What a run inside Foundry (14.371, dnd5e 6.1.2) showed, each as a test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { unzipSync, strFromU8 } from "fflate";
import { buildExport } from "../module/src/export/build.js";
import { writeBoth } from "../module/src/export/write.js";
import { folderRows, initialChoices, IMPORTED } from "../module/src/export/folders.js";
import { normalizeHtml } from "./export-fixtures/normalize.js";

const USERS = [{ _id: "gm00000000000001", name: "GM", role: 4 }, { _id: "kit0000000000001", name: "Kit", role: 1 }];
const entry = (n, name, html, extra = {}) => ({
  _id: `j${String(n).padStart(15, "0")}`, name, folder: null, ownership: { default: 2 }, flags: {}, _stats: {},
  pages: [{ _id: `p${String(n).padStart(15, "0")}`, name: "Page", type: "text", sort: 1, ownership: { default: -1 }, text: { content: html, format: 1 }, flags: {}, _stats: {} }],
  ...extra,
});
const folder = (id, name) => ({ _id: id, name, folder: null });
const pack = (collection, label, own, extra = {}) => ({
  collection, label, own, documentName: "JournalEntry", ownership: { PLAYER: "OBSERVER" },
  folders: [folder("fMonsters0000001", "Monsters")], documents: [entry(90, "Aboleth lore", "<p>SYSTEM_TEXT</p>", { folder: "fMonsters0000001" })], ...extra,
});

function run(journals, { packs = [], folders = [], choices } = {}) {
  const input = { campaign: { title: "Try" }, salt: "0123456789abcdef", users: USERS, folders, journals, actors: [], packs, normalizeHtml };
  const result = buildExport({ ...input, choices: { folders: choices ?? { "root:JournalEntry": "location" } } });
  const files = writeBoth(result);
  const text = (f) => Object.values(unzipSync(f.bytes)).map((b) => strFromU8(b)).join("\n");
  return { summary: result.summary, players: text(files.players), gm: text(files.gm) };
}

test("a pack of the game system carries no guess, sits after the GM's own rows, and is not counted as left out", () => {
  const data = { journals: [entry(1, "Quay", "<p>a</p>")], packs: [pack("dnd5e.content24", "Rules", false), pack("world.mine", "My notes", true)] };
  const rows = folderRows(data);
  assert.equal(rows.at(-1).label, "Rules: Monsters");
  assert.equal(rows.at(-1).guess, "");
  assert.equal(rows.at(-1).own, false);
  // The GM's own compendium keeps its guess.
  assert.equal(rows.find((r) => r.label === "My notes: Monsters").guess, "creature");
  const choices = { ...initialChoices(rows), "root:JournalEntry": "location", "pack:world.mine:Folder.fMonsters0000001": "" };
  const { summary, gm } = run(data.journals, { packs: data.packs, choices });
  assert.ok(!gm.includes("SYSTEM_TEXT"));
  assert.equal(summary.journals.leftOut, 1, "only the GM's own pack entry counts");
});

test("a module's pack of our own import stays among the GM's rows, pre-filled", () => {
  const made = pack("ow-my-world.lore", "My World Lore", false, {
    folders: [], documents: [entry(91, "Characters", "<p>x</p>", { flags: { "ow-foundry": { type: "character" } } })],
  });
  const [row] = folderRows({ journals: [], packs: [made] });
  assert.equal(row.own, true);
  assert.equal(row.guess, IMPORTED);
});

test("a roll with a label reads as its label; one without stays, and never takes the next one's", () => {
  const { players } = run([entry(1, "Door", "<p>Lock: [[/check dex dc=17 hideDC]]{pick it}, [[/r 2d6]] then [[/r 1d4]]{a scratch}, [[/damage 1d6]].</p>")]);
  assert.ok(players.includes("Lock: pick it, [[/r 2d6]] then a scratch, [[/damage 1d6]]."), players);
});

test("the GM's hidden text keeps a labelled roll whole", () => {
  const { players, gm } = run([entry(1, "Door", `<p>pub</p><section class="secret"><p>GM_LOCK [[/check dex dc=17]]{pick it}</p></section>`)]);
  assert.ok(gm.includes("[[/check dex dc=17]]{pick it}"));
  assert.ok(!players.includes("GM_LOCK"));
});

test("an embed whose page is not in the players' file is counted; one that became a link is not", () => {
  const two = entry(2, "Seen", "<p>text</p>");
  const { summary } = run([
    entry(1, "Embeds", `<p>@Embed[JournalEntry.${two._id} inline]</p><p>@Embed[Compendium.dnd5e.rules.JournalEntry.NizgRXLNUqtdlC1s.JournalEntryPage.u4GQCzoBig20yRLj inline]</p><p>@UUID[JournalEntry.nothere000000001]{gone}</p>`), two,
  ]);
  assert.equal(summary.pictures.embedsLeftOut, 1);
});

// Found in a run inside Foundry (a journal closed to players, one page opened to them).
test("an entry players cannot open, with one page opened to them, crosses under the page's name", () => {
  const shut = entry(1, "GM_SHUTNAME Traitor", "<p>The handout text.</p>", { ownership: { default: 0 } });
  shut.pages[0].name = "A torn letter";
  shut.pages[0].ownership = { default: 2 };
  const other = entry(2, "Notice board", `<p>See @UUID[JournalEntry.${shut._id}] and @JournalEntry[GM_SHUTNAME Traitor].</p>`);
  const { players, gm, summary } = run([shut, other]);
  assert.ok(!players.includes("GM_SHUTNAME"), "the entry's name is the GM's");
  assert.ok(players.includes('"name": "A torn letter"') && players.includes("The handout text."));
  assert.match(players, /See \[A torn letter\]\(ow:\/\/location\/[0-9a-f-]+\) and \[A torn letter\]\(ow:/);
  assert.ok(gm.includes('"name": "GM_SHUTNAME Traitor (hidden details)"'));
  assert.equal(summary.hiddenElements, 1);
  // An entry players can open keeps its own name.
  const open = run([entry(3, "Open entry", "<p>x</p>")]);
  assert.ok(open.players.includes('"name": "Open entry"'));
  assert.equal(open.summary.hiddenElements, 0);
});

test("a page its author marked hidden stays out of the players' file, also when players can open it", () => {
  const flag = (n, hidden) => ({ "ow-foundry": { uuid: `0190a000-0000-7000-8000-00000000000${n}`, type: "character", hidden } });
  const made = pack("world.onlyworlds-x", "Tidelands", true, { folders: [], documents: [entry(91, "Characters", "", { flags: { "ow-foundry": { type: "character" } } })] });
  const page = made.documents[0].pages[0];
  made.documents[0].pages = [
    { ...page, _id: "p000000000000001", name: "Ana", text: { content: "<p>SHOWN</p>", format: 1 }, flags: flag(1, false) },
    { ...page, _id: "p000000000000002", name: "GM_NAME", text: { content: "<p>GM_TEXT</p>", format: 1 }, flags: flag(2, true) },
  ];
  const note = entry(1, "Notes", "<p>See @UUID[Compendium.world.onlyworlds-x.JournalEntry.j000000000000091.JournalEntryPage.p000000000000002].</p>");
  // The same page in a journal of the GM's own keeps the mark.
  const dragged = { ...entry(2, "Dragged", ""), pages: [made.documents[0].pages[1]] };
  const { players, gm, summary } = run([note, dragged], { packs: [made], choices: { "root:JournalEntry": "narrative", "pack:world.onlyworlds-x": IMPORTED } });
  assert.ok(players.includes("SHOWN"));
  assert.ok(!players.includes("GM_TEXT") && !players.includes("GM_NAME"), players);
  assert.ok(gm.includes("GM_TEXT") && gm.includes("0190a000-0000-7000-8000-000000000002"));
  assert.equal(summary.hiddenElements, 2);
});
