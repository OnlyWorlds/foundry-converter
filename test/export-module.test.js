// The module's folder and manifest; no Foundry global in the export's pure files; the
// glue's button is a GM's only.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { buildModule } from "../src/module.js";

const root = new URL("../export-module/", import.meta.url);

test("module.json: id onlyworlds-export, minimum 13, verified 14, its release addresses", () => {
  const m = JSON.parse(readFileSync(new URL("module.json", root), "utf8"));
  assert.equal(m.id, "onlyworlds-export");
  assert.deepEqual(m.compatibility, { minimum: "13", verified: "14" });
  assert.deepEqual(m.esmodules, ["src/glue.js"]);
  for (const f of m.esmodules) assert.ok(existsSync(new URL(f, root)), f);
  // Releases of the export module are tagged export-v<version>: the download address
  // names the tag, and its version is the manifest's. Its two files have names of their
  // own: a world module the converter builds with no --repo-url points its manifest at
  // this repository's releases/latest/download/module.json (src/module.js), and must
  // never be handed the export module there.
  assert.equal(m.manifest, "https://github.com/OnlyWorlds/foundry-converter/releases/latest/download/onlyworlds-export.json");
  assert.equal(m.download, "https://github.com/OnlyWorlds/foundry-converter/releases/download/export-v0.1.0/onlyworlds-export.zip");
  assert.equal(m.download.match(/\/releases\/download\/export-v([^/]+)\/onlyworlds-export\.zip$/)?.[1], m.version);
  const converted = buildModule({ world: { name: "W" }, types: [], byId: new Map() }, "ow-w").manifest;
  assert.equal(converted.manifest, "https://github.com/OnlyWorlds/foundry-converter/releases/latest/download/module.json");
  assert.notEqual(converted.manifest, m.manifest);
  assert.notEqual(converted.download.split("/").pop(), m.download.split("/").pop());
});

test("no Foundry or DOM global in src/export/ (only the glue touches them)", () => {
  const dir = new URL("src/export/", root);
  let checked = 0;
  for (const name of readdirSync(dir)) {
    const code = readFileSync(new URL(name, dir), "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
    for (const word of ["game", "ui", "Hooks", "CONFIG", "foundry", "document", "window", "fromUuid", "DOMParser", "TextEditor"]) {
      assert.ok(!new RegExp(`\\b${word}\\s*[.(\\[]`).test(code), `${name} uses ${word}`);
    }
    checked++;
  }
  assert.equal(checked, 8); // actors, build, enrichers, folders, html, ids, visibility, write
});

test("the glue registers its two settings and adds the button for a GM only", async () => {
  const hooks = {};
  const registered = [];
  globalThis.Hooks = { once: (n, f) => { hooks[n] = f; }, on: (n, f) => { hooks[n] = f; } };
  globalThis.game = { settings: { register: (m, k, o) => registered.push([m, k, o.scope, o.config]) }, user: { isGM: false } };
  try {
    await import("../export-module/src/glue.js");
    hooks.init();
    assert.deepEqual(registered, [
      ["onlyworlds-export", "salt", "world", false],
      ["onlyworlds-export", "folderChoices", "world", false],
    ]);
    // A player's client: the render hook reads nothing and adds nothing.
    let touched = false;
    const html = { querySelector: () => { touched = true; return null; } };
    hooks.renderJournalDirectory({}, [html]);
    assert.equal(touched, false);
  } finally {
    delete globalThis.Hooks;
    delete globalThis.game;
  }
});
