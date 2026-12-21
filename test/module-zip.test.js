// The release zip of the Foundry module: module.json at its root, the module's lib/ and src/
// under it and nothing else, and the same bytes on every run.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { unzipSync } from "fflate";

const script = fileURLToPath(new URL("../scripts/module-zip.js", import.meta.url));
const moduleDir = new URL("../module/", import.meta.url);

test("module-zip: module.json at the root, lib/ and src/ under it, two runs give the same bytes", () => {
  const dir = mkdtempSync(join(tmpdir(), "module-zip-"));
  try {
    const a = join(dir, "a.zip");
    const b = join(dir, "b.zip");
    execFileSync(process.execPath, [script, "--out", a]);
    execFileSync(process.execPath, [script, "--out", b]);
    const bytes = readFileSync(a);
    assert.deepEqual(bytes, readFileSync(b), "two runs give the same bytes");
    const files = unzipSync(bytes);
    assert.deepEqual(Object.keys(files), [
      "module.json",
      "lib/ow-sdk.js",
      "src/convert/html.js",
      "src/convert/ids.js",
      "src/convert/journals.js",
      "src/export/actors.js",
      "src/export/build.js",
      "src/export/enrichers.js",
      "src/export/folders.js",
      "src/export/html.js",
      "src/export/ids.js",
      "src/export/visibility.js",
      "src/export/write.js",
      "src/glue.js",
      "src/import/plan.js",
      "src/import/read.js",
      "src/import-glue.js",
    ]);
    for (const [name, data] of Object.entries(files)) {
      assert.equal(Buffer.from(data).includes("\r\n"), false, `${name} holds no Windows line ending`);
    }
    assert.deepEqual(Buffer.from(files["module.json"]), readFileSync(new URL("module.json", moduleDir)));
    assert.deepEqual(Buffer.from(files["src/glue.js"]), readFileSync(new URL("src/glue.js", moduleDir)));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
