// The glue's dialog under stubs. DialogV2 (dialog.mjs l.161-163, 14.364)
// throws on a content element with any attribute and copies its innerHTML as a string, so
// every listener must be wired in DialogV2.wait's render callback, on dialog.element.
import { test } from "node:test";
import assert from "node:assert/strict";

/** A stub element: records attributes and listeners, answers queries from a table. */
function stubElement(tag = "div") {
  const el = {
    tagName: tag.toUpperCase(), attributes: [], listeners: [], innerHTML: "",
    setAttribute(name, value) { this.attributes.push([name, value]); },
    addEventListener(type, fn) { this.listeners.push([type, fn]); },
    querySelector: () => null, querySelectorAll: () => [],
    append() {}, dataset: {},
  };
  Object.defineProperty(el, "className", { set(v) { el.attributes.push(["class", v]); }, get() { return ""; } });
  Object.defineProperty(el, "textContent", { set(v) { el.innerHTML = String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }, get() { return ""; } });
  return el;
}

function stubFoundry(waits) {
  const settings = new Map([["onlyworlds-export.salt", ""], ["onlyworlds-export.folderChoices", {}]]);
  globalThis.Hooks = { once() {}, on() {} };
  globalThis.document = { createElement: (t) => stubElement(t) };
  globalThis.HTMLElement = class {};
  globalThis.ui = { notifications: { info() {}, warn() {}, error() {} } };
  globalThis.foundry = {
    applications: { api: { DialogV2: { wait: async (config) => { waits.push(config); return "cancel"; } } } },
    utils: { saveDataToFile() {} },
  };
  const doc = (o) => ({ ...o, toObject: () => ({ ...o }) });
  globalThis.game = {
    user: { isGM: true },
    world: { title: "Stub World" }, system: { id: "dnd5e" },
    modules: new Map([["onlyworlds-export", { version: "0.1.0" }]]),
    settings: { get: (m, k) => settings.get(`${m}.${k}`), set: async (m, k, v) => settings.set(`${m}.${k}`, v), register() {} },
    packs: { contents: [] },
    users: { contents: [{ id: "gm00000000000001", name: "GM", role: 4 }, { id: "kit0000000000001", name: "Kit", role: 1 }] },
    folders: { contents: [] },
    journal: { contents: [doc({ _id: "j000000000000001", name: "Kit's notes", folder: null, ownership: { default: 0, kit0000000000001: 3 }, pages: [], flags: {}, _stats: {} })] },
    actors: { contents: [] },
  };
  return () => { for (const k of ["Hooks", "document", "HTMLElement", "ui", "foundry", "game"]) delete globalThis[k]; };
}

test("the dialog's content root has no attribute and no listener; everything is wired in render", async () => {
  const waits = [];
  const restore = stubFoundry(waits);
  try {
    const { openExport } = await import("../export-module/src/glue.js");
    await openExport();
    assert.equal(waits.length, 1);
    const config = waits[0];
    assert.equal(config.content.tagName, "DIV");
    assert.deepEqual(config.content.attributes, [], "DialogV2 refuses an attributed content div");
    assert.deepEqual(config.content.listeners, [], "listeners on the content div are lost when DialogV2 copies its innerHTML");
    assert.equal(typeof config.render, "function");
    // The render callback wires onto the dialog's own element.
    const element = stubElement("dialog");
    config.render(new Event("render"), { element });
    assert.ok(element.listeners.some(([t]) => t === "change"), "change listener on dialog.element");
    // The Export button reads the GM's choices from the rendered form, not from a closure.
    const exportButton = config.buttons.find((b) => b.action === "export");
    assert.equal(typeof exportButton.callback, "function");
    // The tick says what it sends.
    assert.match(config.content.innerHTML, /Player characters visible/);
    assert.match(config.content.innerHTML, /whole biography and (their )?numbers/i);
  } finally {
    restore();
  }
});
