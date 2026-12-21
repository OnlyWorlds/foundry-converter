// What an import reads and decides, before anything is written: the refused files, the ids and
// pages against the command line's, and the plan (new, changed, gone, unchanged, the GM's own).
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { zipSync, strToU8 } from "fflate";
import { writeWorldFile } from "../module/lib/ow-sdk.js";
import { readWorld, packName, RefusedFile } from "../module/src/import/read.js";
import { buildWorld, planImport, withKnown, hasWork, chunks } from "../module/src/import/plan.js";
import { sha256Hex, pageId, journalId } from "../module/src/convert/ids.js";
import { buildPageHtml } from "../module/src/convert/html.js";
import { readWorldFolder } from "../src/folder.js";
import { buildModule } from "../src/module.js";

const FIXTURE = fileURLToPath(new URL("../fixtures/world", import.meta.url));
const WID = "0190a000-0000-7000-8000-0000000000aa";
const id = (n) => `0190a000-0000-7000-8000-${String(n).padStart(12, "0")}`;
const PACK = `world.${packName(WID)}`;

const el = (n, name, more = {}) => ({ id: id(n), type: "character", name, ...more });
/** A world file's bytes from elements by type. */
function file(byType, world = { id: WID, name: "Small World" }, extra = {}) {
  const entries = { "w/world.json": strToU8(JSON.stringify(world)) };
  for (const [type, list] of Object.entries(byType)) {
    list.forEach((e, i) => { entries[`w/elements/${type}/${i}.json`] = strToU8(typeof e === "string" ? e : JSON.stringify(e)); });
  }
  for (const [path, text] of Object.entries(extra)) entries[`w/${path}`] = strToU8(text);
  return zipSync(entries);
}
const built = (bytes) => { const w = readWorld(bytes); return buildWorld(w.folder, w.worldId, PACK); };
/** The compendium after a plan is carried out, as plain data. */
function after(plan, existing = []) {
  const out = structuredClone(existing).filter((j) => !plan.removeJournals.includes(j._id));
  const at = (jid) => out.find((j) => j._id === jid);
  out.push(...structuredClone(plan.create));
  for (const { journalId: j, pages } of plan.add) at(j).pages.push(...structuredClone(pages));
  for (const { journalId: j, updates } of plan.update) for (const u of updates) Object.assign(at(j).pages.find((p) => p._id === u._id), structuredClone(u));
  for (const { journalId: j, ids } of plan.remove) at(j).pages = at(j).pages.filter((p) => !ids.includes(p._id));
  return out;
}
const names = (journal) => [...journal.pages].sort((a, b) => a.sort - b.sort).map((p) => p.name);

test("the plain-script SHA-256 is node's, on the lengths where the padding turns", () => {
  let checked = 0;
  for (const n of [0, 1, 54, 55, 56, 57, 63, 64, 65, 119, 120, 1000, 100000]) {
    const s = "é漢a".repeat(n).slice(0, n);
    assert.equal(sha256Hex(s), createHash("sha256").update(s, "utf8").digest("hex"), `length ${n}`);
    checked++;
  }
  assert.equal(checked, 13);
});

test("the module makes the command line's journals: same ids, names, order and page text", () => {
  const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
  const files = walk(FIXTURE).map((p) => ({ path: relative(FIXTURE, p).replaceAll("\\", "/"), data: new Uint8Array(readFileSync(p)) }));
  const world = readWorld(writeWorldFile(files, "gullwrack"));
  assert.equal(world.count, 7);
  const ours = buildWorld(world.folder, world.worldId, "ow-w.lore");
  const theirs = buildModule(readWorldFolder(FIXTURE), "ow-w").journals.map((j) => j.doc);
  assert.equal(ours.length, 5);
  const plain = (docs) => docs.map((j) => [j._id, j.name, j.pages.map((p) => [p._id, p.name, p.sort, p.text.content, p.flags["ow-foundry"].uuid])]);
  assert.deepEqual(plain(ours), plain(theirs));
  assert.ok(!JSON.stringify(ours).includes("_key"), "the packing tool's key is not sent to Foundry");
});

test("the compendium's name comes from the world's id, in lower case, never from its name", () => {
  assert.equal(packName(WID.toUpperCase()), `onlyworlds-${WID}`);
  assert.match(packName("my own id / with ../ signs"), /^onlyworlds-[0-9a-f]{32}$/);
  assert.equal(readWorld(file({ character: [el(1, "A")] }, { id: WID, name: "Another Name" })).worldId, WID);
});

test("a refused file says what is wrong and what to do, in a sentence without a code", () => {
  const whole = file({ character: [el(1, "A")] });
  const cases = [
    ["not a zip", strToU8("just words"), /not a world file/],
    ["cut short", whole.subarray(0, whole.length - 30), /damaged/],
    ["the site's JSON download", strToU8('\ufeff{\n  "format": "onlyworlds-world-export", "elements": {}}'), /download the \.owworld file/],
    ["empty", new Uint8Array(0), /not a world file/],
    ["a zip that is no world", zipSync({ "photos/a.txt": strToU8("x") }), /no OnlyWorlds world/],
    ["two worlds", zipSync({ "a/world.json": strToU8(`{"id":"${WID}"}`), "b/world.json": strToU8(`{"id":"${id(1)}"}`) }), /more than one world/],
    ["no elements/", file({}), /"Small World" has no elements/],
    ["nothing readable", file({ character: ["{cut", "[]", "null"] }), /None of the 3 elements/],
    ["a path out of the folder", zipSync({ "../x.json": strToU8("{}") }), /cannot be opened safely/],
  ];
  for (const [what, bytes, says] of cases) {
    assert.throws(() => readWorld(bytes), (err) => {
      assert.ok(err instanceof RefusedFile, `${what}: ${err}`);
      assert.match(err.message, says, what);
      assert.doesNotMatch(err.message, /[a-z]_[a-z]|Error|undefined/, what);
      return true;
    });
  }
  assert.equal(cases.length, 9);
  assert.throws(() => readWorld(whole, { maxBytes: 40 }), /too big/);
  assert.throws(() => readWorld(whole, { maxEntries: 1 }), /too big/);
});

test("an element file that cannot be read is left out and named; the rest comes in", () => {
  const deep = `{"id":"${id(9)}","name":"D","x_deep":${"[".repeat(50000)}${"]".repeat(50000)}}`;
  const w = readWorld(file({ character: [el(1, "A"), "{cut", el(1, "Twice"), deep] }, undefined, { "elements/character/.hidden.json": "x", "elements/character/deep/er.json": "x", "spatial/map/m.json": "{}" }));
  assert.equal(w.count + w.unread.length, 4);
  assert.ok(w.unread.includes("elements/character/1.json") && w.unread.includes("elements/character/2.json"));
  assert.equal(w.folder.byId.get(id(1)).element.name, "A", "of two files with one id the first is read");
});

test("a blank or missing name, and a name that is no text, still make a page Foundry takes", () => {
  const [j] = built(file({ character: [el(1, "   "), el(2, undefined), el(3, 7)] }));
  assert.deepEqual(j.pages.map((p) => p.name).sort(), ["7", "Unnamed", "Unnamed"]);
});

test("hidden elements are counted, for the sentence on who can read them", () => {
  assert.equal(readWorld(file({ character: [el(1, "A", { hidden: true }), el(2, "B", { hidden: false }), el(3, "C")] })).hidden, 1);
});

test("the plan: new, changed, gone, unchanged; a second run of the same file writes nothing", () => {
  const first = built(file({ character: [el(1, "Ana"), el(2, "Bo", { friends: [id(3)] }), el(3, "Cy"), el(4, "Di")], location: [{ id: id(5), name: "Quay" }] }));
  const made = planImport(first, [], WID);
  assert.deepEqual(made.counts, { new: 5, changed: 0, gone: 0, unchanged: 0, own: 0, kept: 0 });
  assert.equal(made.create.length, 2);
  const there = after(made);
  const again = planImport(first, there, WID);
  assert.equal(again.counts.unchanged, 5);
  assert.equal(hasWork(again), false);

  // Ana edited, Cy renamed (Bo links to Cy, so Bo's page changes too), Di gone, Abe new, Quay gone with its type.
  const second = built(file({ character: [el(1, "Ana", { description: "older" }), el(2, "Bo", { friends: [id(3)] }), el(3, "Zed"), el(6, "Abe")] }));
  const plan = planImport(second, there, WID);
  assert.deepEqual(plan.counts, { new: 1, changed: 3, gone: 2, unchanged: 0, own: 0, kept: 0 });
  assert.deepEqual(plan.remove, [{ journalId: journalId(WID, "character"), ids: [pageId(id(4))] }]);
  assert.deepEqual(plan.removeJournals, [journalId(WID, "location")]);
  assert.equal(plan.update[0].updates.every((u) => !("ownership" in u)), true, "who can see a page is never rewritten");
  const now = after(plan, there);
  assert.equal(now.length, 1);
  assert.deepEqual(names(now[0]), ["Abe", "Ana", "Bo", "Zed"]);
  assert.equal(hasWork(planImport(second, now, WID)), false);
});

test("a new page takes a place between its neighbours, and no unchanged page is written for it", () => {
  const there = after(planImport(built(file({ character: [el(1, "A"), el(2, "M"), el(3, "Z")] })), [], WID));
  const plan = planImport(built(file({ character: [el(1, "A"), el(4, "B"), el(5, "C"), el(2, "M"), el(6, "ZZ"), el(3, "Z")] })), there, WID);
  assert.equal(plan.update.length, 0);
  assert.equal(plan.counts.unchanged, 3);
  assert.deepEqual(names(after(plan, there)[0]), ["A", "B", "C", "M", "Z", "ZZ"]);
});

test("what the GM made is counted and never touched: a page, a copy of our page, a journal, a copied journal", () => {
  const there = after(planImport(built(file({ character: [el(1, "A"), el(2, "B")], location: [{ id: id(5), name: "Quay" }] })), [], WID));
  const chars = there.find((j) => j._id === journalId(WID, "character"));
  const places = there.find((j) => j._id === journalId(WID, "location"));
  chars.pages.push({ ...chars.pages[1], _id: "aaaaaaaaaaaaaaaa", name: "B (Copy)" });
  places.pages.push({ _id: "bbbbbbbbbbbbbbbb", name: "GM notes", sort: 5, flags: {} });
  there.push({ _id: "cccccccccccccccc", flags: {}, pages: [] });
  there.push({ ...structuredClone(chars), _id: "dddddddddddddddd" });
  // B and Quay leave the world.
  const plan = planImport(built(file({ character: [el(1, "A")] })), there, WID);
  assert.equal(plan.counts.gone, 2);
  assert.equal(plan.counts.own, 2 + 1 + 3);
  assert.deepEqual(plan.removeJournals, [], "a journal that holds a page of the GM's own stays");
  assert.deepEqual(plan.remove.flatMap((r) => r.ids).sort(), [pageId(id(2)), pageId(id(5))].sort());
  assert.deepEqual([...plan.add, ...plan.update, ...plan.create], []);
  const now = after(plan, there);
  assert.deepEqual(now.map((j) => j.pages.length), [2, 1, 0, 3]);
});

test("while a file cannot be read nothing is removed, and links to its element stay as they are", () => {
  const there = after(planImport(built(file({ character: [el(1, "A", { friends: [id(2)] }), el(2, "B")] })), [], WID));
  const w = readWorld(file({ character: [el(1, "A", { friends: [id(2)] }), "{cut"] }));
  assert.equal(w.unread.length, 1);
  const plan = planImport(buildWorld(withKnown(w.folder, there), WID, PACK), there, WID, { keepAll: true });
  assert.equal(plan.counts.kept, 1);
  assert.equal(hasWork(plan), false);
});

test("pieces hold at most so many pages and so much text, and lose none", () => {
  const list = Array.from({ length: 250 }, (_, i) => ({ i, text: { content: "x".repeat(i === 7 ? 5000 : 10) } }));
  const out = chunks(list, { count: 100, bytes: 1000 });
  assert.deepEqual(out.flat(), list);
  assert.ok(out.every((c) => c.length <= 100 && (c.length === 1 || c.reduce((n, p) => n + p.text.content.length, 0) <= 1000)));
  assert.deepEqual(chunks([]), []);
});

test("text in a world file never becomes a Foundry link, an embed or a system's button", () => {
  const FOUNDRY = /@\w+\[/;
  const resolve = (uuid) => (uuid === id(2) ? { packRef: "world.x", journalId: "J", pageId: "P", name: "A} @Macro[Boom]{press {me}" } : null);
  const html = buildPageHtml({
    id: id(1), name: "n", description: "@Macro[Boom]{The old inn} @UUID[Macro.x]{y}\n@Embed[JournalEntry.z]", note: "@Check[dex]",
    "@Macro[k]": "v", x_a: "@Macro[b]", x_o: { "@Macro[c]": ["@Macro[d]"] }, friends: [id(2)],
  }, resolve);
  const ours = "@UUID[Compendium.world.x.JournalEntry.J.JournalEntryPage.P]{A) @Macro(Boom](press (me)}";
  assert.ok(html.includes(ours));
  assert.doesNotMatch(html.replace(ours, ""), FOUNDRY);
  // The page still shows the characters the world has.
  assert.ok(html.replace(/<\/?span>/g, "").includes("@Macro[Boom]{The old inn}"));
  // Dice stay live, and an address is no command.
  assert.ok(buildPageHtml({ description: "[[/r 1d6]] mail a@b.example" }, resolve).includes("[[/r 1d6]] mail a@b.example"));
});
