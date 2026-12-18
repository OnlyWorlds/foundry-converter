// The bundled SDK imports in node, and writeWorldFile and htmlToMarkdown run from it.
// Also: htmlToMarkdown keeps a secret's text, so taking secrets out of the tree first is
// load-bearing.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { unzipSync, strFromU8 } from "fflate";
import * as sdk from "../export-module/lib/ow-sdk.js";
import { parse, toMarkdown, takeSecrets } from "../export-module/src/export/html.js";

test("the bundle is @onlyworlds/sdk 4.260.0 and exports what the module imports", () => {
  assert.equal(sdk.SDK_VERSION, "4.260.0");
  for (const name of ["writeWorldFile", "worldFolderFiles", "htmlToMarkdown", "parseHtml", "htmlTreeToMarkdown", "escapeLinkLabel", "ELEMENT_TYPES"]) {
    assert.ok(name in sdk, name);
  }
  assert.equal(sdk.ELEMENT_TYPES.length, 22);
  const head = readFileSync(new URL("../export-module/lib/ow-sdk.js", import.meta.url), "utf8").slice(0, 200);
  assert.match(head, /@onlyworlds\/sdk 4\.260\.0/);
});

test("writeWorldFile writes both files from the bundle; includeHidden:false leaves the hidden out", () => {
  const files = sdk.worldFolderFiles(
    { id: "11111111-1111-5111-8111-111111111111", name: "T", producer: { tool: "x", version: "1", input: "foundry-world" } },
    { character: [{ id: "22222222-2222-5222-8222-222222222222", name: "A" }, { id: "33333333-3333-5333-8333-333333333333", name: "B", hidden: true }] },
  );
  let report;
  const players = sdk.writeWorldFile(files, "t", { includeHidden: false, report: (r) => { report = r; } });
  const gm = sdk.writeWorldFile(files, "t", { includeHidden: true });
  assert.equal(report.hiddenLeftOut, 1);
  const p = Object.keys(unzipSync(players));
  const g = Object.keys(unzipSync(gm));
  assert.ok(g.some((k) => k.includes("b--33333333")));
  assert.ok(!p.some((k) => k.includes("b--33333333")));
  const world = JSON.parse(strFromU8(unzipSync(gm)["t/world.json"]));
  assert.deepEqual(world.producer, { tool: "x", version: "1", input: "foundry-world" });
});

test("toMarkdown(parse(x)) is htmlToMarkdown(x): the module writes Markdown exactly as the SDK does", () => {
  const samples = [
    "<p>Hi <strong>there</strong> &amp; <a href=\"ow://character/x\">Bob</a></p>",
    "<h2>Title</h2><ul><li>one</li><li><em>two</em></li></ul><blockquote><p>q</p></blockquote>",
    "<table><tr><th>a</th><th>b</th></tr><tr><td>1|2</td><td>3</td></tr></table><pre>code  here</pre>",
    "<p>line<br>break</p><hr><ol start=\"3\"><li>c</li></ol>",
  ];
  let checked = 0;
  for (const s of samples) { assert.equal(toMarkdown(parse(s)), sdk.htmlToMarkdown(s)); checked++; }
  assert.equal(checked, samples.length);
});

test("htmlToMarkdown keeps a secret's text; after takeSecrets the Markdown holds none of it", () => {
  const html = `<p>open</p><section class="secret"><p>GM_ONLY <strong>deep</strong></p><section class="secret"><p>GM_NESTED</p></section></section><div><section class="Secret Other"><p>GM_CASE</p></section></div>`;
  assert.match(sdk.htmlToMarkdown(html), /GM_ONLY/);
  const tree = parse(html);
  const taken = takeSecrets(tree);
  const md = toMarkdown(tree);
  assert.equal(md, "open");
  assert.ok(!/GM_/.test(md));
  assert.equal(taken.length, 2);
});
