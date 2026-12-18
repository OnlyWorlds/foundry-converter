// Hardening: ways a page's HTML or links could carry the GM's text past the export,
// each as a test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { unzipSync, strFromU8 } from "fflate";
import { buildExport } from "../export-module/src/export/build.js";
import * as write from "../export-module/src/export/write.js";
import { parse, takeSecrets, toMarkdown } from "../export-module/src/export/html.js";

// Loaded indirectly so that on a version without checkFiles or enrichers.js, each test
// fails on its own instead of the whole file failing to load.
const { writeBoth } = write;
const checkFiles = (...a) => write.checkFiles(...a);
const { stripHiddenDcs = () => { throw new Error("no enrichers.js"); } } =
  await import("../export-module/src/export/enrichers.js").catch(() => ({}));
import { normalizeHtml } from "./export-fixtures/normalize.js";

const SALT = "0123456789abcdef0123456789abcdef";
const USERS = [{ _id: "gm00000000000001", name: "GM", role: 4 }, { _id: "kit0000000000001", name: "Kit", role: 1 }];

/** One entry per body, each one page at default Observer; both files unzipped as text. */
function exportBodies(bodies, extra = {}) {
  const journals = Object.entries(bodies).map(([k, html], i) => ({
    _id: `j${String(i).padStart(15, "0")}`, name: `Entry ${k}`, folder: null, ownership: { default: 2 }, flags: {}, _stats: {},
    pages: [{ _id: `p${String(i).padStart(15, "0")}`, name: `Page ${k}`, type: "text", sort: 1, ownership: { default: -1 }, text: { content: html, format: 1 }, flags: {}, _stats: {} }],
  }));
  const result = buildExport({
    campaign: { title: "Probe" }, salt: SALT, users: USERS, folders: [], journals, actors: [], packs: [],
    choices: { folders: { "root:JournalEntry": "location" } }, normalizeHtml, ...extra,
  });
  const files = writeBoth(result);
  const text = (bytes) => Object.entries(unzipSync(bytes)).map(([p, b]) => `${p}\n${strFromU8(b)}`).join("\n");
  return { result, files, players: text(files.players.bytes), gm: text(files.gm.bytes) };
}

// ---- Secrets decided on an HTML5-spec parse ------------------------------------------

const MALFORMED_SECRETS = {
  duplicateAttribute: `<p>pub</p><section class="secret" class="revealed">GM_DUPATTR</section>`,
  selfClosingSection: `<p>pub</p><section class="secret"/><p>GM_SELFCLOSE</p></section>`,
  sectionEndInCell: `<section class="secret"><table><tr><td>a</section>GM_TDSCOPE</td></tr></table>GM_TDSCOPE2</section><p>pub</p>`,
  revealedInOtherCase: `<p>pub</p><section class="secret Revealed">GM_REVEALEDCASE</section>`,
};

test("four malformed secret sections are absent from the players' file and held in the GM's", () => {
  const { players, gm } = exportBodies(MALFORMED_SECRETS);
  let checked = 0;
  for (const marker of ["GM_DUPATTR", "GM_SELFCLOSE", "GM_TDSCOPE", "GM_TDSCOPE2", "GM_REVEALEDCASE"]) {
    assert.ok(!players.includes(marker), `${marker} is not in the players' file`);
    assert.ok(gm.includes(marker), `${marker} is held in the GM's file`);
    checked++;
  }
  assert.equal(checked, 5);
  assert.ok(players.includes("pub"));
});

test("the build refuses to run without an HTML normalizer", () => {
  assert.throws(
    () => buildExport({ campaign: { title: "x" }, salt: SALT, users: USERS, journals: [], actors: [], packs: [], choices: {} }),
    /normali[sz]e/i,
  );
});

test("'revealed' is matched case-sensitively, as Foundry's selector is", () => {
  const tree = parse(`<section class="secret Revealed">a</section><section class="secret revealed">b</section>`);
  const taken = takeSecrets(tree);
  assert.equal(taken.length, 1);
  assert.equal(toMarkdown(tree), "b");
});

// ---- dnd5e enrichers that hide a DC ----------------------------------------------------

test("a DC under hideDC is taken out, in each spelling dnd5e 6.1.2 reads as true", () => {
  const cases = [
    ["[[/check dex dc=15 hideDC=true]]", "[[/check dex hideDC=true]]"],
    ["[[/save wis 14 hideDC]]", "[[/save wis hideDC]]"],
    ["[[/skill perception dc=13 passive hideDC=1]]", "[[/skill perception passive hideDC=1]]"],
    ['[[/Check str dc=12 hideDC="yes"]]{Lift it}', '[[/Check str hideDC="yes"]]{Lift it}'],
    ["[[/concentration dc=10 hideDC=TRUE]]", "[[/concentration hideDC=TRUE]]"],
    ["[[/tool thieves-tools dc=@abilities.dex.dc hideDC]]", "[[/tool thieves-tools hideDC]]"],
    // Not hidden: the DC stays.
    ["[[/check dex dc=15]]", "[[/check dex dc=15]]"],
    ["[[/save con dc=11 hideDC=false]]", "[[/save con dc=11 hideDC=false]]"],
    ["[[/save con dc=11 hideDC=0]]", "[[/save con dc=11 hideDC=0]]"],
    ["[[/damage 2d6 fire]]", "[[/damage 2d6 fire]]"],
  ];
  let checked = 0;
  for (const [input, want] of cases) { assert.equal(stripHiddenDcs(input), want, input); checked++; }
  assert.equal(checked, cases.length);
});

test("end to end, a hidden DC is absent from the players' file", () => {
  const { players } = exportBodies({ dc: `<p>Climb: [[/check str dc=17 hideDC=true]] and [[/save dex 19 hideDC]].</p>` });
  assert.ok(!/dc=17|\b19\b/.test(players), players);
  assert.ok(players.includes("[[/check str hideDC=true]]"));
});

// ---- The two files' equation, guarded at run time -------------------------------------------

test("files are offered only when the SDK left out exactly the hidden elements and nothing unread", () => {
  const { result, files } = exportBodies({ a: "<p>pub</p><section class=\"secret\">GM</section>" });
  assert.deepEqual(checkFiles(result, files), { ok: true, reason: "" });
  const drift = { ...files, report: { ...files.report, hiddenLeftOut: files.report.hiddenLeftOut - 1 } };
  assert.equal(checkFiles(result, drift).ok, false);
  const unread = { ...files, report: { ...files.report, unreadLeftOut: 1, unreadPaths: ["elements/x/y.txt"] } };
  assert.equal(checkFiles(result, unread).ok, false);
  assert.equal(checkFiles(result, { ...files, report: null }).ok, false);
});

// ---- The ow:// scrub ---------------------------------------------------------------------

test("ow:// links to nothing players can read go, in any case, with a title, by reference, as autolinks", () => {
  const ghost = "11111111-2222-5333-8444-555555555555";
  const { players } = exportBodies({
    upper: `<p>see <a href="OW://Character/${ghost}">Hidden one</a></p>`,
    title: `<p>[Titled](ow://character/${ghost} "a title") and [Angle](<ow://character/${ghost}>)</p>`,
    reference: `<p>[By ref][r1] and [Bare][]</p><p>[r1]: ow://character/${ghost}</p><p>[bare]: OW://Character/${ghost} "t"</p>`,
    autolink: `<p>auto &lt;ow://character/${ghost}&gt; done</p>`,
  });
  assert.ok(!players.toLowerCase().includes(ghost), players);
  for (const label of ["Hidden one", "Titled", "Angle", "By ref", "Bare"]) assert.ok(players.includes(label), label);
});

// ---- Text Foundry sends but does not show ----------------------------------------------------

test("text under a hidden attribute or display:none is dropped before conversion", () => {
  const { players, gm } = exportBodies({
    hidden: `<p>pub<span hidden>GM_HIDDEN_ATTR</span></p><div hidden="hidden"><p>GM_HIDDEN_DIV</p></div>`,
    style: `<p>pub<span style="color:red; DISPLAY : none">GM_DISPLAY_NONE</span></p><p style="display:block">SHOWN_BLOCK</p>`,
  });
  for (const m of ["GM_HIDDEN_ATTR", "GM_HIDDEN_DIV", "GM_DISPLAY_NONE"]) assert.ok(!players.includes(m) && !gm.includes(m), m);
  assert.ok(players.includes("SHOWN_BLOCK"));
});

// ---- Tags that parse differently with scripting on and off; hideDC's precedence --------------

test("a page holding <noscript>, <noembed> or <noframes> is held whole as the GM's", () => {
  const { players, gm, result } = exportBodies({
    noscript: `<section class="secret">GM_A<noscript></section>GM_NOSCRIPT</noscript>GM_NOSCRIPT2</section><p>GM_PUB_NOSCRIPT</p>`,
    noembed: `<p>GM_PUB_NOEMBED</p><NoEmbed>GM_NOEMBED</NoEmbed>`,
    noframes: `<p>GM_PUB_NOFRAMES</p><noframes>GM_NOFRAMES</noframes>`,
    plain: `<p>SHOWN_PLAIN</p>`,
  });
  for (const m of ["GM_A", "GM_NOSCRIPT", "GM_NOSCRIPT2", "GM_PUB_NOSCRIPT", "GM_PUB_NOEMBED", "GM_NOEMBED", "GM_PUB_NOFRAMES", "GM_NOFRAMES"]) {
    assert.ok(!players.includes(m), `${m} is not in the players' file`);
  }
  for (const m of ["GM_A", "GM_PUB_NOSCRIPT", "GM_PUB_NOEMBED", "GM_PUB_NOFRAMES"]) assert.ok(gm.includes(m), `${m} is held in the GM's file`);
  assert.ok(players.includes("SHOWN_PLAIN"));
  assert.equal(result.summary.journals.hidden, 3);
});

test("a bare hideDC wins over any hideDC=… in the same enricher, as dnd5e applies it", () => {
  assert.equal(stripHiddenDcs("[[/check dex dc=15 hideDC hideDC=false]]"), "[[/check dex hideDC hideDC=false]]");
  assert.equal(stripHiddenDcs("[[/save con hideDC=0 14 hideDC]]"), "[[/save con hideDC=0 hideDC]]");
  assert.equal(stripHiddenDcs("[[/save con dc=14 hideDC=false]]"), "[[/save con dc=14 hideDC=false]]");
});

test("a biography holding <noscript> is held whole in the hidden details", () => {
  const actor = (_id, ownership) => ({
    _id, name: `Actor ${_id}`, type: "npc", folder: null, img: "", ownership, items: [], effects: [], flags: {}, _stats: { systemId: "dnd5e" },
    system: { abilities: { str: { value: 11 } }, attributes: { hp: { max: 9 } }, details: { cr: 1, biography: {
      value: `<section class="secret">GM_BIO_A<noscript></section>GM_BIO_B</noscript></section><p>GM_BIO_PUB</p>`, public: "<p>GM_BIO_PUBLIC</p>" } } },
    prepared: { hpMax: 9 },
  });
  const result = buildExport({
    campaign: { title: "Probe" }, salt: SALT, users: USERS, folders: [], journals: [], packs: [], normalizeHtml,
    actors: [actor("a000000000000001", { default: 1 }), actor("a000000000000002", { default: 2 })],
    choices: { folders: { "root:Actor": "character" } },
  });
  const files = writeBoth(result);
  const text = (bytes) => Object.values(unzipSync(bytes)).map((b) => strFromU8(b)).join("\n");
  const players = text(files.players.bytes);
  for (const m of ["GM_BIO_A", "GM_BIO_B", "GM_BIO_PUB", "GM_BIO_PUBLIC"]) assert.ok(!players.includes(m), m);
  assert.ok(text(files.gm.bytes).includes("GM_BIO_PUB"));
  assert.ok(checkFiles(result, files).ok);
});
