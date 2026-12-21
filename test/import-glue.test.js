// The import's one file that touches Foundry, against a fake game: the compendium is closed to
// players before the first journal is written, a GM's own choice is never changed, and a
// refused file, a cancel or a player's client writes nothing.
import { test } from "node:test";
import assert from "node:assert/strict";
import { zipSync, strToU8 } from "fflate";

const WID = "0190a000-0000-7000-8000-0000000000bb";
const id = (n) => `0190a000-0000-7000-8000-${String(n).padStart(12, "0")}`;
const LEVELS = { INHERIT: -1, NONE: 0, LIMITED: 1, OBSERVER: 2, OWNER: 3 };

function worldFile(elements, name = "Tidelands") {
  const entries = { "w/world.json": strToU8(JSON.stringify({ id: WID, name })) };
  elements.forEach((e, i) => { entries[`w/elements/character/${i}${e.file ?? ""}.json`] = strToU8(e.text ?? JSON.stringify(e)); });
  return new Blob([zipSync(entries)]);
}

/** A fake Foundry. log holds every write, in order, with the players' level at that moment. */
function fakeFoundry({ isGM = true, userLevel = LEVELS.OWNER, configureWorks = true, serverOwnership = (o) => o, configured = {}, breakAt = Infinity } = {}) {
  const log = [];
  const said = [];
  const packs = new Map();
  let writes = 0;

  const journalIn = (pack, data) => {
    const pages = new Map((data.pages ?? []).map((p) => [p._id, { ...p, id: p._id }]));
    const journal = { id: data._id, name: data.name, flags: data.flags, pages: { get contents() { return [...pages.values()]; } } };
    const write = (what, n, options) => {
      options.parent = journal; // as Foundry does to the object it is handed
      if (++writes > breakAt) throw new Error("the socket closed");
      log.push([what, n, pack.playerLevel()]);
    };
    journal.createEmbeddedDocuments = async (_t, list, options) => { assert.equal(options.keepId, true); write("add", list.length, options); for (const p of list) pages.set(p._id, { ...p, id: p._id }); };
    journal.updateEmbeddedDocuments = async (_t, list, options) => { write("update", list.length, options); for (const p of list) { const old = pages.get(p._id); Object.assign(old, p, { flags: { "ow-foundry": { ...old.flags["ow-foundry"], ...p.flags["ow-foundry"] } } }); } };
    journal.deleteEmbeddedDocuments = async (_t, ids, options) => { write("delete", ids.length, options); for (const p of ids) pages.delete(p); };
    return journal;
  };

  const makePack = (meta) => {
    const docs = new Map();
    const pack = {
      collection: `world.${meta.name}`, title: meta.label, metadata: meta, locked: false, rendered: 0,
      get config() { return configured[meta.name] ?? {}; },
      get ownership() { return this.config.ownership ?? meta.ownership ?? { PLAYER: "OBSERVER", ASSISTANT: "OWNER" }; },
      playerLevel() { return Math.max(LEVELS[this.ownership.PLAYER] ?? 0, LEVELS[this.ownership.TRUSTED] ?? 0); },
      getUserLevel: () => userLevel,
      async configure(c) { log.push(["configure", c]); if (configureWorks) configured[meta.name] = { ...this.config, ...c }; },
      getIndex: async () => new Map([...docs.keys()].map((k) => [k, {}])),
      getDocument: async (k) => docs.get(k),
      render() { this.rendered++; },
      docs,
    };
    pack.documentClass = {
      createDocuments: async (list, options) => {
        assert.equal(options.keepId, true);
        assert.equal(options.pack, pack.collection, "into the compendium, never the sidebar's own list");
        assert.equal(options.parent, undefined);
        return list.map((data) => {
          if (++writes > breakAt) throw new Error("the socket closed");
          log.push(["create", data.pages.length, pack.playerLevel()]);
          const j = journalIn(pack, data);
          docs.set(j.id, j);
          return j;
        });
      },
      deleteDocuments: async (ids, options) => { assert.equal(options.pack, pack.collection); if (options.parent) throw new Error("not a valid embedded Document"); log.push(["deleteJournals", ids.length]); for (const k of ids) docs.delete(k); },
    };
    return pack;
  };

  const element = () => {
    let text = "";
    return { innerHTML: "", dataset: {}, set textContent(v) { text = String(v); this.innerHTML = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); } };
  };
  globalThis.document = { createElement: element };
  globalThis.CONST = { DOCUMENT_OWNERSHIP_LEVELS: LEVELS };
  globalThis.ui = { notifications: {
    info: (m) => { said.push(m); return { update: (u) => said.push(u.message), remove() {} }; },
    warn: (m) => said.push(m), error: (m) => said.push(`ERROR ${m}`),
  } };
  globalThis.game = { user: { isGM }, i18n: { localize: (k) => k }, packs: { get: (k) => packs.get(k) } };

  // The person: chooses the file, waits for the plan, then presses what the test says.
  const dialogs = [];
  let hand = { file: null, press: "import" };
  const wait = async (config) => {
    if (!config.render) { dialogs.push(config.content.innerHTML); return "done"; }
    const button = { disabled: false };
    const box = { innerHTML: "" };
    const show = { get html() { return box.innerHTML; }, get off() { return button.disabled; } };
    let change;
    config.render(null, { element: { dataset: {}, querySelector: (q) => (q.startsWith("button") ? button : box), addEventListener: (_t, f) => { change = f; } } });
    assert.equal(button.disabled, true, "Import is off until a file is read");
    show.pick = (file) => change({ target: { files: [file], dataset: {} } });
    show.tick = (checked) => change({ target: { checked, dataset: { remove: "" } } });
    if (hand.act) await hand.act(show);
    else await show.pick(hand.file);
    dialogs.push(box.innerHTML);
    return hand.press === "import" && button.disabled ? null : hand.press;
  };
  globalThis.foundry = {
    applications: { api: { DialogV2: { wait } } },
    documents: { collections: { CompendiumCollection: { createCompendium: async (meta) => {
      log.push(["pack", meta]);
      const pack = makePack({ ...meta, ownership: serverOwnership(meta.ownership) });
      packs.set(pack.collection, pack);
      return pack;
    } } } },
  };
  return {
    log, said, dialogs, packs,
    /** file: the file to choose, or what the person does in the dialog. */
    async run(file, press = "import") {
      hand = { file, press, act: typeof file === "function" ? file : null };
      const { openImport } = await import("../module/src/import-glue.js");
      await openImport();
    },
    restore() { for (const k of ["document", "CONST", "ui", "game", "foundry"]) delete globalThis[k]; },
  };
}

const three = [{ id: id(1), name: "Ana" }, { id: id(2), name: "Bo" }, { id: id(3), name: "Cy", hidden: true }];

test("a new world: the compendium is made closed to players, and only then written into", async () => {
  const f = fakeFoundry();
  try {
    await f.run(worldFile(three));
    assert.deepEqual(f.log[0], ["pack", { name: `onlyworlds-${WID}`, label: "Tidelands", type: "JournalEntry", ownership: { PLAYER: "NONE", ASSISTANT: "OWNER" } }]);
    assert.deepEqual(f.log.slice(1), [["create", 3, LEVELS.NONE]]);
    assert.match(f.dialogs[0], /new compendium: 3 pages in 1 journal\./);
    assert.match(f.dialogs[1], /3 pages added/);
    assert.match(f.dialogs[1], /Your players cannot open it.*Configure Ownership.*Player.*Observer/s);
    assert.match(f.dialogs[1], /1 page in it is of an element marked hidden/);
  } finally { f.restore(); }
});

test("a setting left by a deleted compendium, or a server that ignores the ownership, is closed before the first write", async () => {
  const open = { ownership: { PLAYER: "OBSERVER", ASSISTANT: "OWNER" } };
  for (const options of [{ configured: { [`onlyworlds-${WID}`]: open } }, { serverOwnership: () => undefined }]) {
    const f = fakeFoundry(options);
    try {
      await f.run(worldFile(three));
      assert.deepEqual(f.log.map((l) => l[0]), ["pack", "configure", "create"]);
      assert.equal(f.log[2][2], LEVELS.NONE);
    } finally { f.restore(); }
  }
});

test("the same world again: counts first, only the difference written, the GM's ownership left as set", async () => {
  const f = fakeFoundry();
  try {
    await f.run(worldFile(three));
    const pack = [...f.packs.values()][0];
    await pack.configure({ ownership: { PLAYER: "OBSERVER", ASSISTANT: "OWNER" } });
    f.log.length = 0;
    await f.run(worldFile([three[0], { ...three[1], description: "new" }, { id: id(4), name: "Di" }], "Renamed World"));
    assert.deepEqual(f.log.map((l) => l.slice(0, 2)), [["add", 1], ["update", 1]], "Cy is not in the file, and stays");
    assert.match(f.dialogs[2], /1 page will be added.*1 page will be rewritten.*1 page will be left as it is/s);
    assert.match(f.dialogs[2], /rewritten or removed loses anything you wrote on it/);
    assert.match(f.dialogs[2], /named <strong>Renamed World<\/strong>.*your compendium <strong>Tidelands<\/strong>/s);
    assert.match(f.dialogs[2], /1 page in the compendium is of an element that is not in this file\. It stays unless you tick/);
    assert.match(f.dialogs[3], /Your players can open it, as you have set it/);
    assert.equal(f.packs.size, 1);
    f.log.length = 0;
    await f.run(worldFile([three[0], { ...three[1], description: "new" }, { id: id(4), name: "Di" }]));
    assert.match(f.dialogs[4], /already matches what is in this file/);
    assert.deepEqual(f.log, []);
  } finally { f.restore(); }
});

test("a stop half way says so, and pressing again with the same file finishes it", async () => {
  const many = Array.from({ length: 250 }, (_, i) => ({ id: id(i + 1), name: `N${i}` }));
  const options = { breakAt: 2 };
  const f = fakeFoundry(options);
  const error = console.error;
  console.error = () => {};
  try {
    await f.run(worldFile(many));
    assert.match(f.said.at(-1), /ERROR The import stopped part way\. Press the button again/);
    assert.equal(f.dialogs.length, 1, "no closing dialog");
    const pack = [...f.packs.values()][0];
    const [journal] = pack.docs.values();
    assert.equal(journal.pages.contents.length, 200);
  } finally { console.error = error; f.restore(); }
  // The rest is the plan's: what is there is unchanged, what is missing is new (import-plan.test.js).
});

test("nothing is written on a refused file, a cancel, a locked compendium or a player's client", async () => {
  const f = fakeFoundry();
  try {
    await f.run(new Blob(["just words"]));
    assert.match(f.dialogs[0], /not a world file/);
    await f.run(worldFile(three), "cancel");
    assert.deepEqual(f.log, []);
    await f.run(worldFile(three));
    [...f.packs.values()][0].locked = true;
    f.log.length = 0;
    await f.run(worldFile([three[0]]));
    assert.match(f.dialogs.at(-1), /is locked/);
    assert.deepEqual(f.log, []);
  } finally { f.restore(); }
  const p = fakeFoundry({ isGM: false });
  try {
    await p.run(worldFile(three));
    assert.deepEqual([p.log, p.dialogs], [[], []]);
  } finally { p.restore(); }
});

test("a world's name is text wherever it is shown", async () => {
  const f = fakeFoundry();
  try {
    await f.run(worldFile(three, "<img src=x onerror=1>"));
    assert.ok(f.dialogs.length === 2 && f.said.length >= 2);
    for (const text of [...f.dialogs, ...f.said]) assert.ok(!text.includes("<img"), text);
  } finally { f.restore(); }
});

test("pages the file does not hold: they go only on a tick, and the plan shown is the plan that runs", async () => {
  const f = fakeFoundry();
  try {
    const linked = [{ ...three[0], friends: [id(2)] }, three[1], three[2]];
    await f.run(worldFile(linked));
    const part = worldFile([linked[0], three[2]]);
    f.log.length = 0;
    await f.run(async (d) => {
      await d.pick(part);
      assert.equal(d.off, true, "unticked there is nothing to do");
      assert.match(d.html, /<input type="checkbox" data-remove>/);
      await d.tick(true);
      assert.equal(d.off, false);
      assert.match(d.html, /1 page will be rewritten.*1 page will be removed/s);
      assert.match(d.html, /data-remove checked/);
      await d.tick(false);
      assert.equal(d.off, true);
      assert.doesNotMatch(d.html, /will be removed/);
    });
    assert.deepEqual(f.log, []);
    await f.run(async (d) => { await d.pick(part); await d.tick(true); });
    assert.deepEqual(f.log.map((l) => l.slice(0, 2)), [["update", 1], ["delete", 1]]);
  } finally { f.restore(); }
});

test("a type that leaves the world takes its journal with it, on the tick", async () => {
  const f = fakeFoundry();
  try {
    const bytes = (byType) => new Blob([zipSync({
      "w/world.json": strToU8(JSON.stringify({ id: WID, name: "T" })),
      ...Object.fromEntries(Object.entries(byType).flatMap(([type, list]) => list.map((e) => [`w/elements/${type}/${e.id}.json`, strToU8(JSON.stringify(e))]))),
    })]);
    await f.run(bytes({ location: [three[0]], character: [three[1], three[2]] }));
    // A page goes from one journal, and then a whole journal.
    await f.run(async (d) => { await d.pick(bytes({ character: [three[1]] })); await d.tick(true); });
    assert.deepEqual(f.said.filter((m) => m.startsWith("ERROR")), []);
    assert.deepEqual(f.log.slice(-2).map((l) => l.slice(0, 2)), [["delete", 1], ["deleteJournals", 1]]);
    assert.equal([...f.packs.values()][0].docs.size, 1);
  } finally { f.restore(); }
});

test("with a file that cannot be read: it is named as text, nothing is offered to go, and no link is lost", async () => {
  const f = fakeFoundry();
  try {
    const linked = [{ ...three[0], friends: [id(2)] }, three[1]];
    await f.run(worldFile(linked));
    f.log.length = 0;
    await f.run(async (d) => {
      await d.pick(worldFile([linked[0], { file: "&amp;", text: "{cut" }]));
      assert.match(d.html, /1 file in it cannot be used and will be left out: 1&amp;amp;\.json\./);
      assert.match(d.html, /1 page in the compendium is of an element that is not in this file\. It stays\./);
      assert.doesNotMatch(d.html, /data-remove|rewritten|removed/);
      assert.equal(d.off, true);
    });
    assert.deepEqual(f.log, []);
  } finally { f.restore(); }
});

test("players who can already open the compendium: said before the press, with the hidden pages counted", async () => {
  for (const level of ["OBSERVER", "LIMITED"]) {
    const f = fakeFoundry();
    try {
      await f.run(worldFile(three.slice(0, 1)));
      const pack = [...f.packs.values()][0];
      const next = worldFile([...three, { id: id(4), name: "Di", hidden: true }]);
      await f.run(next, "cancel");
      assert.doesNotMatch(f.dialogs.at(-1), /players/i, "closed: nothing to say before the press");
      await pack.configure({ ownership: { PLAYER: "NONE", TRUSTED: level, ASSISTANT: "OWNER" } });
      await f.run(next, "cancel");
      assert.match(f.dialogs.at(-1), /<strong>Your players can open this compendium, so they can read what comes in at once\. 2 of those pages are of elements marked hidden in your world\.<\/strong>/);
      await f.run(worldFile(three.slice(0, 1)), "cancel");
      assert.doesNotMatch(f.dialogs.at(-1), /players/i, "nothing comes in");
    } finally { f.restore(); }
  }
});

test("a compendium that cannot be closed to players is not written into", async () => {
  const f = fakeFoundry({ serverOwnership: () => undefined, configureWorks: false });
  const error = console.error;
  console.error = () => {};
  try {
    await f.run(worldFile(three));
    assert.deepEqual(f.log.map((l) => l[0]), ["pack", "configure"]);
    assert.match(f.said.at(-1), /ERROR/);
  } finally { console.error = error; f.restore(); }
});

test("a compendium this user does not own is refused before anything is planned", async () => {
  const f = fakeFoundry({ userLevel: LEVELS.OBSERVER });
  try {
    await f.run(worldFile(three));
    f.log.length = 0;
    await f.run(worldFile(three.slice(0, 1)));
    assert.match(f.dialogs.at(-1), /You may not change the compendium/);
    assert.deepEqual(f.log, []);
  } finally { f.restore(); }
});

test("the last file chosen is the one that counts, also when an earlier one is slower to read", async () => {
  for (const first of [worldFile([three[0]], "The First"), new Blob(["just words"])]) {
    const f = fakeFoundry();
    let release;
    const gate = new Promise((r) => { release = r; });
    const slow = { size: first.size, arrayBuffer: async () => { await gate; return first.arrayBuffer(); } };
    try {
      await f.run(async (d) => {
        const reading = d.pick(slow);
        await d.pick(worldFile(three, "The Second"));
        release();
        await reading;
        assert.match(d.html, /The Second/);
      });
      assert.deepEqual(f.log.map((l) => l.slice(0, 2)).slice(1), [["create", 3]]);
    } finally { f.restore(); }
  }
});

test("a second import is not opened beside one that is open or running, and one that ended is no bar", async () => {
  const f = fakeFoundry();
  try {
    const { openImport } = await import("../module/src/import-glue.js");
    let once = false;
    await f.run(async (d) => {
      await d.pick(worldFile(three));
      if (!once) { once = true; await openImport(); }
    });
    assert.equal(f.said.filter((s) => /already open/.test(s)).length, 1);
    assert.deepEqual(f.log.map((l) => l[0]), ["pack", "create"]);
    await f.run(worldFile(three));
    assert.equal(f.dialogs.length, 3);
  } finally { f.restore(); }
});

test("what a refusal quotes from a file is text", async () => {
  const f = fakeFoundry();
  try {
    await f.run(worldFile([], "<img src=x onerror=1>"));
    assert.match(f.dialogs[0], /has no elements/);
    assert.ok(f.dialogs[0].includes("&lt;img") && !f.dialogs[0].includes("<img"), f.dialogs[0]);
  } finally { f.restore(); }
});
