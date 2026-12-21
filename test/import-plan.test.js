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
import { sha256Hex, pageId, journalId, foundryId } from "../module/src/convert/ids.js";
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
  for (const { journalId: j, updates } of plan.update) for (const u of updates) {
    const page = at(j).pages.find((p) => p._id === u._id);
    const flags = { "ow-foundry": { ...page.flags["ow-foundry"], ...u.flags["ow-foundry"] } }; // Foundry merges flags
    Object.assign(page, structuredClone(u), { flags });
  }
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
    ["the site's JSON download", strToU8('\ufeff{\n  "format": "onlyworlds-world-export", "elements": {}}'), /Download world file.*Access.*Atlas.*Download the whole world/],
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

test("an id that is not text, or none, is no id: the file is named and left out", () => {
  const w = readWorld(file({ character: [{ id: "5", name: "Text" }, { id: 5, name: "Number" }, { id: { a: 1 }, name: "Object" }, { name: "None" }, { id: " ", name: "Blank" }] }));
  assert.equal(w.count, 1);
  assert.deepEqual(w.unread, [1, 2, 3, 4].map((n) => `elements/character/${n}.json`));
  assert.equal(w.folder.byId.get("5").element.name, "Text");
});

test("a blank or missing name, and a name that is no text, still make a page Foundry takes", () => {
  const [j] = built(file({ character: [el(1, "   "), el(2, undefined), el(3, 7)] }));
  assert.deepEqual(j.pages.map((p) => p.name).sort(), ["7", "Unnamed", "Unnamed"]);
});

test("a journal is the GM's to open, and a page shows its title", () => {
  const [j] = built(file({ character: [el(1, "A")] }));
  assert.deepEqual(j.ownership, { default: 0 });
  assert.deepEqual(j.pages[0].ownership, { default: -1 });
  assert.deepEqual(j.pages[0].title, { show: true, level: 1 });
});

/** Plan a file against a compendium as the module does: with the pages it does not hold left, or removed. */
function planOf(bytes, there, remove = false) {
  const w = readWorld(bytes);
  return planImport(buildWorld(remove ? w.folder : withKnown(w.folder, there, w.worldId), w.worldId, PACK), there, w.worldId, { remove });
}
const flagOf = (journals, n) => journals.flatMap((j) => j.pages).find((p) => p._id === pageId(id(n))).flags["ow-foundry"];

test("the hidden mark stays with the page, and a mark that changes rewrites it", () => {
  const open = file({ character: [el(1, "A"), el(2, "B", { hidden: false })] });
  const shut = file({ character: [el(1, "A", { hidden: true }), el(2, "B", { hidden: false })] });
  const there = after(planOf(open, []));
  assert.deepEqual([flagOf(there, 1).hidden, flagOf(there, 2).hidden], [false, false]);
  const plan = planOf(shut, there);
  assert.deepEqual([plan.counts.changed, plan.counts.hiddenIn, plan.counts.hidden], [1, 1, 1]);
  const now = after(plan, there);
  assert.equal(flagOf(now, 1).hidden, true);
  const back = planOf(open, now);
  assert.deepEqual([back.counts.changed, back.counts.hiddenIn, back.counts.hidden], [1, 0, 0]);
  assert.equal(flagOf(after(back, now), 1).hidden, false, "Foundry merges a flag, so the mark is written off, not left out");
  // The digest holds the mark itself, whatever the page's text says of it.
  const digest = (more) => built(file({ character: [el(1, "A", more)] }))[0].pages[0].flags["ow-foundry"].digest;
  assert.notEqual(digest({ hidden: "" }), digest({}), "a mark the page's text does not show");
});

test("the plan: new, changed, unchanged; a second run of the same file writes nothing", () => {
  const first = file({ character: [el(1, "Ana"), el(2, "Bo", { friends: [id(3)] }), el(3, "Cy"), el(4, "Di")], location: [{ id: id(5), name: "Quay" }] });
  const made = planOf(first, []);
  assert.deepEqual(made.counts, { new: 5, changed: 0, unchanged: 0, missing: 0, gone: 0, own: 0, hiddenIn: 0, hidden: 0 });
  assert.equal(made.create.length, 2);
  const there = after(made);
  const again = planOf(first, there);
  assert.equal(again.counts.unchanged, 5);
  assert.equal(hasWork(again), false);

  // Ana edited, Cy renamed (Bo links to Cy, so Bo's page changes too), Abe new; Di and Quay are not in the file.
  const second = file({ character: [el(1, "Ana", { description: "older" }), el(2, "Bo", { friends: [id(3)] }), el(3, "Zed"), el(6, "Abe")] });
  const plan = planOf(second, there, true);
  assert.deepEqual(plan.counts, { new: 1, changed: 3, unchanged: 0, missing: 2, gone: 2, own: 0, hiddenIn: 0, hidden: 0 });
  assert.deepEqual(plan.remove, [{ journalId: journalId(WID, "character"), ids: [pageId(id(4))] }]);
  assert.deepEqual(plan.removeJournals, [journalId(WID, "location")]);
  assert.equal(plan.update[0].updates.every((u) => !("ownership" in u)), true, "who can see a page is never rewritten");
  const now = after(plan, there);
  assert.equal(now.length, 1);
  assert.deepEqual(names(now[0]), ["Abe", "Ana", "Bo", "Zed"]);
  assert.equal(hasWork(planOf(second, now)), false);
});

test("what is not in the file stays unless it is asked to go, and links to it keep working", () => {
  const whole = file({ character: [el(1, "A", { friends: [id(2)] }), el(2, "B", { hidden: true }), el(3, "C")], location: [{ id: id(5), name: "Quay" }] });
  const part = file({ character: [el(1, "A", { friends: [id(2)] }), el(3, "C")] });
  const there = after(planOf(whole, []));
  const left = planOf(part, there);
  assert.equal(hasWork(left), false, "nothing to do: A's page still links to B's");
  assert.deepEqual([left.counts.missing, left.counts.gone, left.counts.unchanged, left.counts.hidden], [2, 0, 2, 1]);
  const gone = planOf(part, there, true);
  assert.deepEqual([gone.counts.missing, gone.counts.gone, gone.counts.changed, gone.counts.unchanged, gone.counts.hidden], [2, 2, 1, 1, 0]);
  assert.match(after(gone, there)[0].pages[0].text.content, /\(unlinked: 00000002\)/);
});

test("a link leads to a page of ours, not to one that is only in the GM's copy of a journal", () => {
  const there = after(planOf(file({ character: [el(1, "A", { friends: [id(5)] })], location: [{ id: id(5), name: "Quay" }] }), []));
  const places = there.find((j) => j._id === journalId(WID, "location"));
  places._id = "dddddddddddddddd"; // the GM keeps a copy, and has deleted ours
  const now = after(planOf(file({ character: [el(1, "A", { friends: [id(5)] })] }), there), there);
  assert.match(now[0].pages[0].text.content, /\(unlinked: 00000005\)/);
});

test("the file's own word for an element wins over the page the compendium has", () => {
  const there = after(planOf(file({ character: [el(1, "A", { friends: [id(2)] }), el(2, "Old name")] }), []));
  const now = after(planOf(file({ character: [el(1, "A", { friends: [id(2)] }), el(2, "New name")] }), there), there);
  assert.match(now[0].pages.find((p) => p.name === "A").text.content, /\{New name\}/);
});

test("an element that changed its type moves: one page, in its new journal, without a tick", () => {
  const there = after(planOf(file({ character: [el(1, "A", { friends: [id(2)] }), el(2, "Sword")] }), []));
  const second = file({ character: [el(1, "A", { friends: [id(2)] })], object: [el(2, "Sword")] });
  const plan = planOf(second, there);
  assert.deepEqual([plan.counts.new, plan.counts.changed, plan.counts.missing, plan.counts.gone], [0, 2, 0, 0]);
  const now = after(plan, there);
  assert.deepEqual(now.map((j) => names(j)), [["A"], ["Sword"]]);
  assert.equal(hasWork(planOf(second, now)), false);
  // The only page of its type: the journal goes with it.
  const third = file({ location: [el(1, "A", { friends: [id(2)] })], object: [el(2, "Sword")] });
  assert.deepEqual(after(planOf(third, now), now).map((j) => j.name).sort(), ["Locations", "Objects"]);
});

test("a new page takes a place between its neighbours, and no unchanged page is written for it", () => {
  const there = after(planOf(file({ character: [el(1, "A"), el(2, "M"), el(3, "Z")] }), []));
  const plan = planOf(file({ character: [el(1, "A"), el(4, "B"), el(5, "C"), el(2, "M"), el(6, "ZZ"), el(3, "Z")] }), there);
  assert.equal(plan.update.length, 0);
  assert.equal(plan.counts.unchanged, 3);
  assert.deepEqual(names(after(plan, there)[0]), ["A", "B", "C", "M", "Z", "ZZ"]);
});

test("what the GM made is counted and never touched: a page, a copy of our page, a journal, a copied journal", () => {
  const there = after(planOf(file({ character: [el(1, "A"), el(2, "B")], location: [{ id: id(5), name: "Quay" }] }), []));
  const chars = there.find((j) => j._id === journalId(WID, "character"));
  const places = there.find((j) => j._id === journalId(WID, "location"));
  chars.pages.push({ ...chars.pages[1], _id: "aaaaaaaaaaaaaaaa", name: "B (Copy)" });
  places.pages.push({ _id: "bbbbbbbbbbbbbbbb", name: "GM notes", sort: 5, flags: {} });
  there.push({ _id: "cccccccccccccccc", flags: {}, pages: [] });
  there.push({ ...structuredClone(chars), _id: "dddddddddddddddd" });
  there.push({ ...structuredClone(chars), _id: "eeeeeeeeeeeeeeee", pages: [] }); // a copy, emptied
  // B and Quay leave the world.
  const plan = planOf(file({ character: [el(1, "A")] }), there, true);
  assert.equal(plan.counts.gone, 2);
  assert.equal(plan.counts.own, 2 + 1 + 3 + 1);
  assert.deepEqual(plan.removeJournals, [], "a journal that holds a page of the GM's own stays");
  assert.deepEqual(plan.remove.flatMap((r) => r.ids).sort(), [pageId(id(2)), pageId(id(5))].sort());
  assert.deepEqual([...plan.add, ...plan.update, ...plan.create], []);
  const now = after(plan, there);
  assert.deepEqual(now.map((j) => j.pages.length), [2, 1, 0, 3, 0]);
});

test("a page is ours by its own id in our flag: a copy is not, whatever else its flag says", () => {
  const there = after(planOf(file({ character: [el(1, "A")] }), []));
  const [page] = there[0].pages;
  assert.equal(page.flags["ow-foundry"].id, page._id);
  assert.equal(there[0].flags["ow-foundry"].id, there[0]._id);
  // A copy whose flag names no element: nothing but the page's own id tells it apart.
  there[0].pages.push({ ...structuredClone(page), _id: foundryId("copy"), flags: { "ow-foundry": { ...page.flags["ow-foundry"], uuid: null } } });
  const plan = planOf(file({ character: [el(1, "A")] }), there, true);
  assert.deepEqual([plan.counts.own, plan.counts.gone, hasWork(plan)], [1, 0, false]);
});

test("a page the GM dragged into another of our journals is theirs, though it keeps its id", () => {
  const world = [el(1, "Ana"), el(2, "Bo")];
  const bytes = file({ character: world, creature: [{ id: id(5), name: "Eel" }] });
  const there = after(planOf(bytes, []));
  const [chars, beasts] = ["character", "creature"].map((t) => there.find((j) => j._id === journalId(WID, t)));
  beasts.pages.push({ ...structuredClone(chars.pages[0]), name: "Ana, for the hunt", text: { content: "<p>GM notes</p>" } });
  for (const remove of [false, true]) {
    const plan = planOf(bytes, there, remove);
    assert.equal(hasWork(plan), false);
    assert.deepEqual([plan.counts.own, plan.counts.new, plan.counts.changed, plan.counts.missing, plan.counts.unchanged], [1, 0, 0, 0, 3]);
  }
  // Ana leaves the file: our page goes on the tick, the GM's stays.
  const gone = planOf(file({ character: [world[1]], creature: [{ id: id(5), name: "Eel" }] }), there, true);
  assert.deepEqual(gone.remove, [{ journalId: chars._id, ids: [pageId(id(1))] }]);
  // Ana becomes a creature, where the GM's page holds her place: neither page is touched.
  const turned = planOf(file({ character: [world[1]], creature: [world[0], { id: id(5), name: "Eel" }] }), there, true);
  assert.equal(hasWork(turned), false);
});

test("a whole journal dragged in from another imported world is the GM's, though it keeps its ids", () => {
  const there = after(planOf(file({ character: [el(1, "Ana")] }), []));
  // The same journal as another world's import makes it: ids of its own type and page, not this world's.
  const other = structuredClone(there[0]);
  other._id = journalId("9b7d1c1e-0000-4000-8000-000000000009", "character");
  other.flags["ow-foundry"].id = other._id;
  for (const page of other.pages) page.flags["ow-foundry"].journal = other._id;
  other.pages[0]._id = pageId(id(7));
  Object.assign(other.pages[0].flags["ow-foundry"], { id: pageId(id(7)), uuid: id(7) });
  there.push(other);
  for (const remove of [false, true]) {
    const plan = planOf(file({ character: [el(1, "Ana")] }), there, remove);
    assert.equal(hasWork(plan), false);
    assert.deepEqual([plan.counts.own, plan.counts.missing, plan.counts.unchanged], [1, 0, 1]);
  }
  // Its elements are not this world's: a link to one is not led to a page of the wrong journal.
  assert.equal(withKnown({ byId: new Map() }, there, WID).byId.has(id(7)), false);
});

test("a type change that stopped half way is finished, in numbers that are true", () => {
  const there = after(planOf(file({ character: [el(1, "A"), el(2, "Sword")] }), []));
  const second = file({ character: [el(1, "A")], object: [el(2, "Sword")] });
  const whole = planOf(second, there);
  const half = after({ ...whole, remove: [] }, there);
  const rest = planOf(second, half);
  assert.deepEqual([rest.counts.new, rest.counts.changed, rest.counts.gone, rest.counts.missing, rest.counts.unchanged], [0, 0, 1, 0, 2]);
  const now = after(rest, half);
  assert.deepEqual(now.map((j) => names(j)), [["A"], ["Sword"]]);
  assert.equal(hasWork(planOf(second, now)), false);
});

test("a page of the GM's own that stands at an element's place is left, and no page is made over it", () => {
  const there = after(planOf(file({ character: [el(1, "A"), el(2, "B")] }), []));
  there[0].pages[1].flags = {};
  const plan = planOf(file({ character: [el(1, "A"), el(2, "B", { description: "new" })] }), there, true);
  assert.equal(hasWork(plan), false);
  assert.equal(plan.counts.own, 1);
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
