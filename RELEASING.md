# Releasing a converted module (GitHub Releases flow)

Foundry never hosts your files — it only follows a pointer (`module.json`) to
wherever you host the ZIP. The idiomatic, approval-free distribution path is a
**GitHub Release** whose assets are the manifest + a packaged `module.zip`, with
the manifest advertised via the `releases/latest/download/module.json` URL so
Foundry can auto-update. This doc is the exact flow for a single converted world.

## 0. Prerequisites

- The GitHub repo that will host the release. By default the emitted manifest
  points at `https://github.com/OnlyWorlds/foundry-converter` (placeholder).
  Point it at the real repo with `--repo-url` at build time (see below).
- `@foundryvtt/foundryvtt-cli` installed (`npm install` pulls it as a devDep) —
  needed to compile the LevelDB pack.

## 1. Build the module source

Pick the version for this release (it templates the `download` URL). If omitted,
it falls back to this converter's own `package.json` version.

```
node src/cli.js <world-folder> \
  --out ./ow-<slug> \
  --version 1.0.0 \
  --repo-url https://github.com/<you>/<repo>
```

This writes `ow-<slug>/module.json` + `ow-<slug>/packs-source/lore/*.json`.

The emitted `module.json` already contains, for this version:

- `version: "1.0.0"`
- `manifest: ".../releases/latest/download/module.json"` — stable, always-latest;
  this is the URL users paste and the one the package registry follows for updates.
- `download: ".../releases/download/v1.0.0/module.zip"` — **version-pinned**, so a
  version bump is detectable and old versions stay installable.
- `url`, `readme`, `license`, `authors` — discovery/listing fields.

> **Compatibility** is `{minimum: "11", verified: "14"}`, set in `src/module.js`.
> Version 14 was checked by loading a converted module in a licensed Foundry.
> Raise `verified` only after the same check on a newer version.

## 2. Compile the LevelDB pack

```
node scripts/pack.js --module ./ow-<slug>
```

Produces `ow-<slug>/packs/lore/` (LevelDB), the distributable pack form.

## 3. Build the release ZIP

```
node scripts/release-zip.js --module ./ow-<slug>
```

Produces `ow-<slug>/module.zip` with the **internal layout Foundry expects**:
`module.json` at the ZIP **root**, alongside the `packs/` directory — NOT nested
under a top-level folder. The zip is deterministic (fixed timestamps), so
re-running on identical inputs yields a byte-identical archive.

```
module.zip
├── module.json
└── packs/
    └── lore/        (compiled LevelDB)
```

## 4. Create the GitHub Release

1. Tag the release `v1.0.0` (tag must match the `version` in `module.json`).
2. Attach **two** assets to the release:
   - `module.json`   (the bare manifest — this is what the manifest URL serves)
   - `module.zip`    (the packaged module from step 3)
3. Publish.

Because the manifest's `manifest` field points at
`.../releases/latest/download/module.json`, GitHub resolves that to the newest
release automatically. The manifest's `download` field points at
`.../releases/download/v1.0.0/module.zip` — the pinned asset for this version.

## 5. Install / distribute

Users install with **Setup → Add-on Modules → Install Module → Manifest URL**,
pasting:

```
https://github.com/<you>/<repo>/releases/latest/download/module.json
```

No registry submission or Foundry-license approval is needed for this path —
listing on `foundryvtt.com/packages` is a separate, discoverability-only step
(requires a Foundry license to submit).

## Cutting a new version

Bump `--version` (e.g. `1.1.0`), repeat steps 1–4 with the new tag. Foundry
detects the newer `version` in the always-latest manifest and offers the update;
the pinned `download` URL for the new tag serves the new ZIP.

## Releasing the Foundry module

The Foundry module (`module/`, id `onlyworlds`) has releases of its own, tagged `module-v<version>`.

1. In `module/module.json`, raise `version` and change the version in the `download` address to match: `https://github.com/OnlyWorlds/foundry-converter/releases/download/module-v<version>/onlyworlds.zip`. Change both together; a test checks that they agree.
2. Run `npm run build:module-zip`. It writes `onlyworlds.zip` at the repository root, with `module.json` at the zip's root and the module's `src/` and `lib/` beside it. The zip holds the repository's own bytes: `.gitattributes` checks text files out with LF on every machine, and the script refuses a working tree whose files hold Windows line endings (a checkout made before that file existed: check the files out again, then rerun).
3. Create a release tagged `module-v<version>` and attach two files: `module/module.json` under the name `onlyworlds.json`, and `onlyworlds.zip`. Never attach a file named `module.json` or `module.zip` to a release of this repository: a world module built by the converter with no `--repo-url` looks for its updates under those names here.

Users install from `https://github.com/OnlyWorlds/foundry-converter/releases/latest/download/onlyworlds.json`, which serves that file from the repository's newest release. So any release of this repository that does not carry those two files is created with `--latest=false` (`gh release create <tag> --latest=false`), or that address stops answering.

### The old id

Until 0.1.0 the module only exported: its id was `onlyworlds-export`, its tag `export-v0.1.0`, its files `onlyworlds-export.json` and `.zip`. To Foundry the new id is another module, so an installed 0.1.0 is not updated to this one: people install the new address and remove the old module. Its latest address stops answering once a newer release is the latest; the pinned files of `export-v0.1.0` stay.

What the old module kept in a game: the value its element ids come from is read under the old id and carried over at the next export, so the ids stay the same. The choices of folders are not carried over; they are made again.
