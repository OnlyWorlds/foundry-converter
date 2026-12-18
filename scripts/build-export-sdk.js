#!/usr/bin/env node
/**
 * Builds export-module/lib/ow-sdk.js: one ESM file holding only what the export
 * module imports from the published @onlyworlds/sdk (the version pinned in
 * package.json), bundled with esbuild. The SDK's code is bundled as published:
 * since 4.260.0, "./convert" exports htmlToMarkdown, parseHtml and
 * htmlTreeToMarkdown, which 4.258.0 kept internal.
 *
 *   node scripts/build-export-sdk.js        # writes export-module/lib/ow-sdk.js
 */
import { build } from "esbuild";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "export-module", "lib", "ow-sdk.js");
const WANTED_SDK = "4.260.0";

const sdkPkg = JSON.parse(readFileSync(join(ROOT, "node_modules", "@onlyworlds", "sdk", "package.json"), "utf8"));
if (sdkPkg.version !== WANTED_SDK) {
  console.error(`@onlyworlds/sdk is ${sdkPkg.version} in node_modules; this build is for ${WANTED_SDK}. Run npm install.`);
  process.exit(1);
}

const entry = [
  `export { writeWorldFile, escapeLinkLabel, ELEMENT_TYPES } from "@onlyworlds/sdk";`,
  `export { worldFolderFiles, htmlToMarkdown, parseHtml, htmlTreeToMarkdown } from "@onlyworlds/sdk/convert";`,
  `export const SDK_VERSION = ${JSON.stringify(sdkPkg.version)};`,
].join("\n");

const result = await build({
  stdin: { contents: entry, resolveDir: ROOT, sourcefile: "ow-sdk-entry.js", loader: "js" },
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  outfile: OUT,
  legalComments: "eof",
  banner: {
    js: `// @onlyworlds/sdk ${sdkPkg.version} (MIT, https://github.com/OnlyWorlds/sdk), bundled by scripts/build-export-sdk.js. Do not edit.`,
  },
  metafile: true,
  logLevel: "warning",
});

const bytes = Object.values(result.metafile.outputs)[0].bytes;
console.log(`wrote ${OUT} (${bytes} bytes, @onlyworlds/sdk ${sdkPkg.version})`);
