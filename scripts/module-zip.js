#!/usr/bin/env node
/**
 * module-zip.js: package the Foundry module (module/) into a zip a GitHub Release
 * can attach, with the layout Foundry expects: module.json at the zip's root, and the
 * module's src/ and lib/ beside it. Nothing else goes in.
 *
 * Usage:
 *   npm run build:module-zip                    # writes onlyworlds.zip at the repository root
 *   node scripts/module-zip.js --out <zip-path>
 *
 * The zip is deterministic (fixed timestamps and sorted entries, via scripts/zip.js), so
 * two runs over the same files give the same bytes. Attach it to the release beside
 * module/module.json as onlyworlds.json: RELEASING.md, "Releasing the Foundry module".
 */

import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { zipBuffer } from "./zip.js";

const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const moduleDir = join(repo, "module");

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--out") args.out = argv[++i];
  }
  return args;
}

/** Recursively collect files under `dir`, returning [{ name (zip path), data }], sorted. */
function collect(dir, prefix, entries) {
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    const zipName = `${prefix}/${name}`;
    if (statSync(full).isDirectory()) collect(full, zipName, entries);
    else entries.push({ name: zipName, data: readFileSync(full) });
  }
}

const args = parseArgs(process.argv.slice(2));
const manifestPath = join(moduleDir, "module.json");
const entries = [{ name: "module.json", data: readFileSync(manifestPath) }];
collect(join(moduleDir, "lib"), "lib", entries);
collect(join(moduleDir, "src"), "src", entries);
if (entries.length < 3) {
  console.error(`error: expected module.json, lib/ and src/ under ${moduleDir}`);
  process.exit(1);
}
// The zip holds the repository's bytes: a working tree whose text files were checked out
// with Windows line endings is refused, never zipped as it stands.
const crlf = entries.filter((e) => e.data.includes("\r\n")).map((e) => e.name);
if (crlf.length) {
  console.error(`error: ${crlf.length} file(s) hold Windows line endings (${crlf[0]}, ...).`);
  console.error("Check the files out again with LF (git rm --cached -r -q . && git reset --hard), then rerun.");
  process.exit(1);
}

const zip = zipBuffer(entries);
const outPath = args.out ? resolve(args.out) : join(repo, "onlyworlds.zip");
writeFileSync(outPath, zip);

const version = JSON.parse(readFileSync(manifestPath, "utf8")).version;
console.log(`zipped: ${entries.length} entries -> ${outPath} (${zip.length} bytes, v${version})`);
console.log(`attach to a release tagged module-v${version}: ${outPath} as onlyworlds.zip, and ${manifestPath} as onlyworlds.json`);
