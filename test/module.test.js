// The module's folder and manifest; no Foundry global in the export's pure files; the
// glue's button is a GM's only.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { buildModule } from "../src/module.js";

const root = new URL("../module/", import.meta.url);

test("module.json: id onlyworlds, minimum 13, verified 14, its release addresses", () => {
  const m = JSON.parse(readFileSync(new URL("module.json", root), "utf8"));
  assert.equal(m.id, "onlyworlds");
  assert.equal(m.title, "OnlyWorlds");
  assert.deepEqual(m.compatibility, { minimum: "13", verified: "14" });
  assert.deepEqual(m.esmodules, ["src/glue.js"]);
  for (const f of m.esmodules) assert.ok(existsSync(new URL(f, root)), f);
  // Releases of the module are tagged module-v<version>: the download address
  // names the tag, and its version is the manifest's. Its two files have names of their
  // own: a world module the converter builds with no --repo-url points its manifest at
  // this repository's releases/latest/download/module.json (src/module.js), and must
  // never be handed this module there.
  assert.equal(m.manifest, "https://github.com/OnlyWorlds/foundry-converter/releases/latest/download/onlyworlds.json");
  assert.equal(m.download, `https://github.com/OnlyWorlds/foundry-converter/releases/download/module-v${m.version}/onlyworlds.zip`);
  const converted = buildModule({ world: { name: "W" }, types: [], byId: new Map() }, "ow-w").manifest;
  assert.equal(converted.manifest, "https://github.com/OnlyWorlds/foundry-converter/releases/latest/download/module.json");
  assert.notEqual(converted.manifest, m.manifest);
  assert.notEqual(converted.download.split("/").pop(), m.download.split("/").pop());
});

test("no Foundry or DOM global in the pure folders (only the two glue files touch them)", () => {
  const checked = {};
  for (const folder of ["export", "import", "convert"]) {
    const dir = new URL(`src/${folder}/`, root);
    for (const name of readdirSync(dir)) {
      const code = readFileSync(new URL(name, dir), "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
      for (const word of ["game", "ui", "Hooks", "CONFIG", "foundry", "document", "window", "fromUuid", "DOMParser", "TextEditor"]) {
        assert.ok(!new RegExp(`\\b${word}\\s*[.(\\[]`).test(code), `${folder}/${name} uses ${word}`);
      }
      assert.ok(!/from "node:/.test(code), `${folder}/${name} runs in a browser`);
      checked[folder] = (checked[folder] ?? 0) + 1;
    }
  }
  assert.deepEqual(checked, { export: 8, import: 2, convert: 3 });
});

test("the glue registers its settings and adds the two buttons for a GM only", async () => {
  const hooks = {};
  const registered = [];
  globalThis.Hooks = { once: (n, f) => { hooks[n] = f; }, on: (n, f) => { hooks[n] = f; } };
  globalThis.HTMLElement = class {};
  globalThis.game = { settings: { register: (m, k, o) => registered.push([m, k, o.scope, o.config]) }, user: { isGM: false } };
  try {
    await import("../module/src/glue.js");
    hooks.init();
    assert.deepEqual(registered, [
      ["onlyworlds", "salt", "world", false],
      ["onlyworlds", "folderChoices", "world", false],
      ["onlyworlds-export", "salt", "world", false],
    ]);
    // A player's client: the render hook reads nothing and adds nothing.
    let touched = false;
    const player = { querySelector: () => { touched = true; return null; } };
    hooks.renderJournalDirectory({}, [player]);
    assert.equal(touched, false);

    // A GM's: one row with the two buttons, after Foundry's own.
    globalThis.game.user.isGM = true;
    const element = () => ({ dataset: {}, children: [], addEventListener() {}, append(...c) { this.children.push(...c); } });
    globalThis.document = { createElement: element };
    const after = [];
    const gm = { querySelector: (q) => (q === ".header-actions" ? { after: (row) => after.push(row) } : after[0] ?? null) };
    hooks.renderJournalDirectory({}, [gm]);
    hooks.renderJournalDirectory({}, [gm]);
    assert.equal(after.length, 1, "a second render adds no second row");
    assert.deepEqual(after[0].children.map((c) => c.className), ["onlyworlds-import", "onlyworlds-export"]);
  } finally {
    for (const k of ["Hooks", "game", "document", "HTMLElement"]) delete globalThis[k];
  }
});
