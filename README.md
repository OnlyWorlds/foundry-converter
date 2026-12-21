# OnlyWorlds for Foundry VTT

A Foundry VTT module that works both ways:

- **Bring a world in.** Turns your OnlyWorlds world into a compendium of journals: one journal per element type, one page per element, with clickable links between pages.
- **Take a campaign out.** Exports your Foundry journals and actors as an OnlyWorlds world.

Everything stays inside your Foundry game: the module sends nothing over the network. Only the GM sees the module's two buttons.

## Install

In Foundry's setup screen, open **Add-on Modules → Install Module**, paste this address, and install:

```
https://github.com/OnlyWorlds/foundry-converter/releases/latest/download/onlyworlds.json
```

Next, open your game world as the GM. In the right sidebar, open the **Settings** tab (the cogs), press **Module Management**, tick **OnlyWorlds**, save, and click yes when Foundry asks to reload.

Made for Foundry 14 and tried on it. Foundry 13 can install it too, though nobody has tried it there yet.

If you have the older **OnlyWorlds Export** module installed, switch it off and uninstall it; this module replaces it. Any campaign you exported before keeps its ids; you will just need to pick your export folders again.

## Bring a world into Foundry

1. Get your world as a single file:
   - On [onlyworlds.com](https://www.onlyworlds.com): open your world's page and press **Download world file** under **Access** (saves an `.owworld` file).
   - In [Atlas](https://atlas.onlyworlds.com): press **Download the whole world** (saves a `.zip`).
2. In your game, open the Journal sidebar and press **Import OnlyWorlds**.
3. Pick the file. A dialog shows what will change before anything is written. Press **Import**.

Your world appears as a compendium in the **Compendium Packs** tab, under the world's name.

**Who can open it:** only the GM at first, in case your world holds secrets your players should not see. To share it with players, right-click the compendium in **Compendium Packs**, choose **Configure Ownership**, and set **Player** to **Observer**. That opens every page in the pack, including those of elements marked hidden in your world. (A GM-only compendium is as private as any GM-only journal in Foundry: players do not see it, though Foundry does not stop someone from digging into the data with their browser's developer tools.)

**When your world changes:** press **Import OnlyWorlds** again and pick the updated file. The dialog shows, in numbers of pages, what will happen before anything is written:

- If an element changed (or changed type), its page is rewritten, and anything you wrote on that page in Foundry is lost. A page is also rewritten if something it links to was renamed.
- Unchanged pages are left alone, along with anything you wrote on them.
- Pages whose elements are missing from the new file stay in the compendium, so links to them keep working. A file can hold just part of a world, so the module does not guess: tick **Remove them** if you want those pages deleted.
- Journals and pages you created yourself in the compendium are never touched, and neither is who can open it.

If players can already open the compendium, they will see newly imported pages right away. The dialog warns you first, and says how many of those pages belong to elements marked hidden.

If an import stops halfway, press **Import OnlyWorlds** again with the same file to pick up where it left off.

Large worlds take a moment: on the computer it was tried on, 5,000 elements took about 50 seconds on the first import, and about 30 seconds to compare on a re-import.

### What comes along

- Each element's description, text and number fields, and links to other elements. A link to an element missing from both the file and the compendium shows as `(unlinked: <id tail>)`.
- Maps, Pins, Zones and Markers stored as elements of the world come in as text pages, not as Foundry scenes. Older worlds that keep their maps in a separate `spatial/` folder: those are not imported.
- Element types and fields the module does not know come in too.
- A page lists the element's own fields only. What onlyworlds.com adds to an element in a file (such as who last changed it, when, or that it is marked hidden) is not shown on the page. A page of an element marked hidden keeps that mark, so an export still leaves it out of the file for your players.
- Foundry link commands inside your text (such as `@UUID[...]` or `@Macro[...]`) show as you typed them and do nothing. Inline rolls in double square brackets (like `[[/r 1d6]]`) stay live.

### What does not

- **Pictures:** a picture's address shows as text.
- **Formatting:** Markdown and links inside descriptions show as you typed them.
- **Character sheets and items:** these depend on your game system.
- **A world straight from your account:** the module reads a file and does not sign in to onlyworlds.com.
- **Broken files:** an element file without an id, or one that cannot be read, is skipped and named in the dialog.

A renamed world keeps using the same compendium, under its original name.

## Export a campaign from Foundry

You get two files you can open in Atlas, each as a new world. Your journals and actors stay unchanged.

### Two files

As the GM, press **Export OnlyWorlds** at the top of the Journal sidebar and choose what to include in the dialog.

- **For me** (`<campaign>-for-me.owworld`) includes hidden details. Keep this file private.
- **For my players** (`<campaign>-for-my-players.owworld`) leaves out hidden elements. This is the file to review and share with the group.

### What your players can read

Journal access is checked page by page. A page visible to only some players stays out of the group file. Before sharing, check the text everyone can see, including link labels, and your choice for **Player characters visible**.

In detail, the way Foundry shows journals to players:

- A page goes into the players' file when its level for All Players is Observer or higher and no single player is set lower. A page you have shown to some players but not to others stays with you.
- An entry with some pages players can read becomes one element holding those pages. Its other pages, and its secret sections you have not revealed, go into one hidden element of their own ("<name> (hidden details)"). A secret you have revealed in play crosses.
- An entry players cannot open, with a page you have opened to them: the page crosses under its own name, and the entry's name stays in its hidden details. Foundry does not list that entry for your players; the export keeps its name back too.
- An entry players cannot read at all becomes one hidden element.
- In a compendium, the setting for players in **Configure Ownership** decides, for all its pages. A page that **Import OnlyWorlds** made of an element marked hidden in its world is the exception: it stays out of the players' file and is marked hidden in yours, also when your players can open the compendium.
- A journal entry a player owns is their own writing: it is left out unless you tick it in the dialog.
- Links to something players can read stay links; any other link keeps only its label (an `@Embed` is treated as a link, never expanded; the dialog counts the ones whose page is not in the players' file).
- Text a page does not show (under a `hidden` attribute or `display: none`) is left out.
- On D&D 5e, a check or save written to hide its DC from players (`hideDC`) crosses without the DC. A roll with a label crosses as its label, as the page shows it; a roll without one stays as you typed it.
- Only pictures with an `https` address cross. Pictures stored in your Foundry data folder and pictures pasted into the text stay behind; the dialog counts them.

### Types and actors

The dialog lists your folders. Choose an OnlyWorlds type for each, or leave it out; a folder named NPCs, Characters, Locations, Places, Monsters or Bestiary starts with a guess. The compendiums that came with your game system or a module are listed apart, closed, and stay out unless you choose a type there. A compendium that **Import OnlyWorlds** made is listed as "as imported from OnlyWorlds": its pages keep their types and ids. It is chosen from the start, so an export after an import holds the imported world too: choose **(leave out)** for it if you want your campaign alone.

Actors are exported from folders you type Character or Creature. On D&D 5e:

- an actor players can see only at Limited goes into the players' file with its name, its portrait and its public biography; the rest of its biography and its numbers go to its hidden details;
- at Observer or above, its biography crosses (unrevealed secrets held back), with its ability scores, level and hit points on a Character, or its challenge rating on a Creature;
- below Limited, it is hidden whole.

On another game system, an actor crosses with its name and portrait only. The party's own characters follow the same rules; the dialog names the ones other players cannot see, and the tick **Player characters visible** shows them to everyone.

### What it writes in Foundry

Two settings of its own, in your world: a random value the element ids are made from (created at your first export, so a second export gives the same ids) and your folder choices. Nothing else. A world copied from another after that first export keeps the same value, so both make the same ids.

### Not in the export yet

Scenes, maps and pins; items; sending to onlyworlds.com; Monk's Enhanced Journal's own page types. A page that **Import OnlyWorlds** made goes out with its name, type and description, without its other fields and its links. A second export does not update the world you opened before: Atlas opens each file as a new world.

## Make a module of your own

For someone who wants to hand out a world as a Foundry module of its own, there is a command line. It turns a world folder into a module with one journal compendium, holding the same pages.

You need [Node.js](https://nodejs.org) 18 or later and [Git](https://git-scm.com).

```
git clone https://github.com/OnlyWorlds/foundry-converter
cd foundry-converter
npm install
```

The input is an OnlyWorlds world folder (`world.json` plus `elements/<type>/*.json`): an [Atlas](https://atlas.onlyworlds.com) world, the Obsidian plugin's **Export as OnlyWorlds folder**, or the output of [azgaar-converter](https://github.com/OnlyWorlds/azgaar-converter). For a world named My World:

```
node src/cli.js ./my-world                        # writes ./ow-my-world/ (module.json + packs-source/)
node scripts/pack.js --module ./ow-my-world       # compiles packs-source/lore into packs/lore
```

The converter itself has no dependencies; `npm install` fetches Foundry's official [foundryvtt-cli](https://github.com/foundryvtt/foundryvtt-cli), which packs the compendium.

Then copy `ow-my-world/` into your Foundry user data folder, under `Data/modules/`, switch on **My World (OnlyWorlds)** in **Module Management** and reload. The **My World Lore** compendium holds the world. Every player can open it, as with any module's compendium, until you change that in **Configure Ownership**.

The module it makes declares Foundry 11 as its minimum and is verified on Foundry 14.

| Option | Default |
|---|---|
| `--out <dir>` | `./<module-id>/` |
| `--module-id <id>` | `ow-<world name as a slug>` |
| `--version <ver>` | this converter's version |
| `--repo-url <url>` | `https://github.com/OnlyWorlds/foundry-converter` |
| `--author <name>` | OnlyWorlds |
| `--license <spec>` | MIT |

### What it makes

| OnlyWorlds | Foundry VTT |
|---|---|
| world folder | a module (`module.json`) with one compendium pack, `lore` |
| element type (Character, Location, …) | one JournalEntry, such as "Characters" |
| element | one JournalEntryPage: the description, the text and number fields, a Connections section with its links |
| link field | `@UUID[Compendium.<module>.lore.JournalEntry.….JournalEntryPage.…]{Name}`, clickable in Foundry |
| extension field (`x_`, `atlas_`, `shadow_`) | an "Import metadata" block on the page |

A link to an element that is not in the folder shows as `(unlinked: <id tail>)`. Element types the converter doesn't know still get their own journal, and unknown fields are kept.

Foundry ids are derived from the OnlyWorlds ids, so converting the same world again gives the same ids, and links stay stable.

### Host it

To let others install your converted world from a manifest URL, host it as a GitHub Release. Build with `--version` and `--repo-url` pointing at your own repository, pack it, then:

```
node scripts/release-zip.js --module ./ow-my-world   # module.zip, with module.json at its root
```

Attach `module.json` and `module.zip` to a release tagged `v<version>`. Users install with **Setup → Add-on Modules → Install Module**, pasting `https://github.com/<you>/<repo>/releases/latest/download/module.json`. [RELEASING.md](RELEASING.md) has the steps.

## Development

```
npm run fixtures           # regenerate the synthetic test world
npm test                   # run npm install first: the pack test needs foundryvtt-cli
npm run build:module-sdk   # rebuild module/lib/ow-sdk.js from the pinned @onlyworlds/sdk
npm run build:module-zip   # onlyworlds.zip, the Foundry module's release file
```

The Foundry module is `module/`; the command line is `src/`. Both make their pages with the same code, `module/src/convert/`.

## Links

- [Docs](https://docs.onlyworlds.com) · [The OnlyWorlds schema](https://github.com/OnlyWorlds/OnlyWorlds)
- [Discord](https://discord.gg/twCjqvVBwb) · [Issues](https://github.com/OnlyWorlds/foundry-converter/issues)

## Licence

MIT. See [LICENSE](LICENSE). What we ask at the door, and what you can expect: the [code of conduct](https://github.com/OnlyWorlds/OnlyWorlds/blob/main/CODE_OF_CONDUCT.md).
