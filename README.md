# foundry-converter

Converts an OnlyWorlds world folder into the source of a Foundry VTT module: a journal compendium with one page per element and every link as a clickable `@UUID` reference. Pack the source to install it in Foundry.

The converter runs one way, out of OnlyWorlds. Every element becomes a journal page; Foundry Actors and Items (character sheets, gear) are not made, since those depend on the game system. For the other way, from a Foundry campaign into OnlyWorlds, see [Export a campaign from Foundry](#export-a-campaign-from-foundry) below.

## Install

```
git clone https://github.com/OnlyWorlds/foundry-converter
cd foundry-converter
npm install
```

Needs Node.js 18 or later. The converter itself has no dependencies; `npm install` fetches Foundry's official [foundryvtt-cli](https://github.com/foundryvtt/foundryvtt-cli), used only to pack the compendium.

The input is an OnlyWorlds world folder (`world.json` plus `elements/<type>/*.json`): an [Atlas](https://atlas.onlyworlds.com) world, the Obsidian plugin's **Export as OnlyWorlds folder**, or the output of [azgaar-converter](https://github.com/OnlyWorlds/azgaar-converter).

## Use

For a world named My World:

```
node src/cli.js ./my-world                        # writes ./ow-my-world/ (module.json + packs-source/)
npm run pack -- --module ./ow-my-world            # compiles packs-source/lore into packs/lore
```

Then, in Foundry:

1. Copy `ow-my-world/` into your Foundry user data folder, under `Data/modules/`.
2. Launch a world, open **Settings → Manage Modules**, enable **My World (OnlyWorlds)** and reload.
3. Open the **My World Lore** compendium: one journal per element type, one page per element.

The module declares Foundry 11 as its minimum and is verified on Foundry 14.

| Option | Default |
|---|---|
| `--out <dir>` | `./<module-id>/` |
| `--module-id <id>` | `ow-<world name as a slug>` |
| `--version <ver>` | this converter's version |
| `--repo-url <url>` | `https://github.com/OnlyWorlds/foundry-converter` |
| `--author <name>` | OnlyWorlds |
| `--license <spec>` | MIT |

## What it makes

| OnlyWorlds | Foundry VTT |
|---|---|
| world folder | a module (`module.json`) with one compendium pack, `lore` |
| element type (Character, Location, …) | one JournalEntry, such as "Characters" |
| element | one JournalEntryPage: the description, the text and number fields, a Connections section with its links |
| link field | `@UUID[Compendium.<module>.lore.JournalEntry.….JournalEntryPage.…]{Name}`, clickable in Foundry |
| extension field (`x_`, `atlas_`, `shadow_`) | an "Import metadata" block on the page |

A link to an element that is not in the folder shows as `(unlinked: <id tail>)`. Element types the converter doesn't know still get their own journal, and unknown fields are kept.

Foundry ids are derived from the OnlyWorlds ids, so converting the same world again gives the same ids, and links and re-imports stay stable.

## Not converted

- Maps, pins, zones and markers (the folder's `spatial/` directory).
- Images: an element's `image_url` appears as a text field, not as a picture.
- Formatting inside descriptions: Markdown and in-text links show as plain text.

## Host the module

To let others install your converted world from a manifest URL, host it as a GitHub Release. Build with `--version` and `--repo-url` pointing at your own repository, pack it, then:

```
npm run build:zip -- --module ./ow-my-world      # module.zip, with module.json at its root
```

Attach `module.json` and `module.zip` to a release tagged `v<version>`. Users install with **Setup → Add-on Modules → Install Module**, pasting `https://github.com/<you>/<repo>/releases/latest/download/module.json`. [RELEASING.md](RELEASING.md) has the steps.

## Export a campaign from Foundry

OnlyWorlds Export is a separate Foundry module. It turns the journals and actors you select into two files you can open in Atlas. Each opens as a new world. Nothing is sent anywhere, and your journals and actors stay unchanged.

### Two files

Only a GM sees **OnlyWorlds export** at the top of the Journal sidebar. Press it and choose what to include in the dialog.

- **For me** (`<campaign>-for-me.owworld`) includes hidden details. Keep this file private.
- **For my players** (`<campaign>-for-my-players.owworld`) leaves out hidden elements. This is the file to review and share with the group.

### What your players can read

Journal access is checked page by page. A page visible to only some players stays out of the group file. Before sharing, check the text everyone can see, including link labels, and your choice for **Player characters visible**.

In detail, the way Foundry shows journals to players:

- A page goes into the players' file when its level for All Players is Observer or higher and no single player is set lower. A page you have shown to some players but not to others stays with you.
- An entry with some pages players can read becomes one element holding those pages. Its other pages, and its secret sections you have not revealed, go into one hidden element of their own ("<name> (hidden details)"). A secret you have revealed in play crosses.
- An entry players cannot open, with a page you have opened to them: the page crosses under its own name, and the entry's name stays in its hidden details. Foundry does not list that entry for your players; the export keeps its name back too.
- An entry players cannot read at all becomes one hidden element.
- In a compendium, the pack's setting for players decides.
- A journal entry a player owns is their own writing: it is left out unless you tick it in the dialog.
- Links to something players can read stay links; any other link keeps only its label (an `@Embed` is treated as a link, never expanded; the dialog counts the ones whose page is not in the players' file).
- Text a page does not show (under a `hidden` attribute or `display: none`) is left out.
- On D&D 5e, a check or save written to hide its DC from players (`hideDC`) crosses without the DC. A roll with a label crosses as its label, as the page shows it; a roll without one stays as you typed it.
- Only pictures with an `https` address cross. Pictures stored in your Foundry data folder and pictures pasted into the text stay behind; the dialog counts them.

### Types and actors

The dialog lists your folders. Choose an OnlyWorlds type for each, or leave it out; a folder named NPCs, Characters, Locations, Places, Monsters or Bestiary starts with a guess. The compendiums that came with your game system or a module are listed apart, closed, and stay out unless you choose a type there. Entries made by the OnlyWorlds import module keep their types and ids.

Actors are exported from folders you type Character or Creature. On D&D 5e:

- an actor players can see only at Limited goes into the players' file with its name, its portrait and its public biography; the rest of its biography and its numbers go to its hidden details;
- at Observer or above, its biography crosses (unrevealed secrets held back), with its ability scores, level and hit points on a Character, or its challenge rating on a Creature;
- below Limited, it is hidden whole.

On another game system, an actor crosses with its name and portrait only. The party's own characters follow the same rules; the dialog names the ones other players cannot see, and the tick **Player characters visible** shows them to everyone.

### What it writes in Foundry

Two settings of its own, in your world: a random value the element ids are made from (created at your first export, so a second export gives the same ids) and your folder choices. Nothing else. A world copied from another after that first export keeps the same value, so both make the same ids.

### Not in this version

Scenes, maps and pins; items; sending to onlyworlds.com; anything written back into your journals; Monk's Enhanced Journal's own page types; mapping an imported page's links back through its compendium. A second export does not update the world you opened before: Atlas opens each file as a new world.

### Install

In Foundry, open **Add-on Modules → Install Module**, paste this manifest address and install:

```
https://github.com/OnlyWorlds/foundry-converter/releases/latest/download/onlyworlds-export.json
```

Or copy the `export-module/` folder into your Foundry user data folder as `Data/modules/onlyworlds-export/`. Either way, enable **OnlyWorlds Export** in **Manage Modules** and reload. It is made for and tried on Foundry 14. Its manifest lets Foundry 13 install it too; it has not been tried there.

## Development

```
npm run fixtures   # regenerate the synthetic test world
npm test           # run npm install first: the pack test needs foundryvtt-cli
npm run build:export-sdk   # rebuild export-module/lib/ow-sdk.js from the pinned @onlyworlds/sdk
```

## Links

- [Docs](https://docs.onlyworlds.com) · [The OnlyWorlds schema](https://github.com/OnlyWorlds/OnlyWorlds)
- [Discord](https://discord.gg/twCjqvVBwb) · [Issues](https://github.com/OnlyWorlds/foundry-converter/issues)

## Licence

MIT. See [LICENSE](LICENSE). What we ask at the door, and what you can expect: the [code of conduct](https://github.com/OnlyWorlds/OnlyWorlds/blob/main/CODE_OF_CONDUCT.md).
