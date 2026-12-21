/**
 * OnlyWorlds Folder Format reader (R3).
 *
 * Input layout:
 *   <world-folder>/
 *     world.json                      { name, ... }
 *     elements/<type>/<slug>--<tail>.json   one element per file
 *
 * Each element JSON has: id (UUID), name, description, type-specific fields,
 * link fields as UUID arrays (multi) or UUID strings (single), and possible
 * extension fields (x_*, atlas_*, shadow_*).
 *
 * Forward-compatible: any directory under elements/ is read as a type, even
 * unknown ones — its files still become pages under a Journal named for the dir.
 * Unknown fields are preserved; nothing is dropped.
 */

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { groupElements } from "../module/src/convert/journals.js";

/**
 * Read a world folder into a normalized structure:
 *   { world: {name, ...}, types: [{ type, elements: [el, ...] }, ...], byId: Map<uuid, {type, element}> }
 * Types are sorted by name; elements within a type sorted by name.
 */
export function readWorldFolder(dir) {
  if (!existsSync(dir) || !statSync(dir).isDirectory()) {
    throw new Error(`Not a directory: ${dir}`);
  }

  const worldPath = join(dir, "world.json");
  let world = {};
  if (existsSync(worldPath)) {
    world = JSON.parse(readFileSync(worldPath, "utf8"));
  }

  const elementsDir = join(dir, "elements");
  const read = [];

  if (existsSync(elementsDir) && statSync(elementsDir).isDirectory()) {
    const typeDirs = readdirSync(elementsDir)
      .filter((d) => {
        const p = join(elementsDir, d);
        return existsSync(p) && statSync(p).isDirectory();
      })
      .sort();

    for (const type of typeDirs) {
      const typeDir = join(elementsDir, type);
      for (const f of readdirSync(typeDir).sort()) {
        if (!f.endsWith(".json")) continue;
        read.push({ type, element: JSON.parse(readFileSync(join(typeDir, f), "utf8")) });
      }
    }
  }

  // A type folder with no element in it is no group, so no Journal (R5).
  return groupElements(world, read);
}
