/**
 * A world file (.owworld) as a person chose it, read into the shape the journals are built
 * from. The SDK opens the archive and checks it whole before it returns anything; what it
 * refuses is said here in a sentence a person can act on. Nothing in this file writes.
 */
import { readWorldFile } from "../../lib/ow-sdk.js";
import { groupElements } from "../convert/journals.js";
import { sha256Hex } from "../convert/ids.js";

/** Unpacked size and file count a browser tab can hold; the SDK checks both before it unpacks. */
export const MAX_BYTES = 1024 ** 3;
export const MAX_FILES = 200_000;

/** A file already past the budget is refused by its size, before it is loaded. */
export function checkSize(size, maxBytes = MAX_BYTES) {
  if (size > maxBytes) throw new RefusedFile(TOO_BIG);
}

/** A file that is not brought in. Its message is for the person who chose it. */
export class RefusedFile extends Error {}

const AGAIN = "Save the world file again from the tool that made it, and choose the new one.";
const TOO_BIG = "This world is too big to bring in here: the limit is 1 GB unpacked, or 200,000 files. If it carries pictures, save it without them and try again.";
const JSON_FILE = "This is a .json file, and it does not come in here. Choose your world file instead: on onlyworlds.com it is \"Download world file\", under Access on the world's page; in Atlas it is \"Download the whole world\".";
const SENTENCES = {
  not_openable: "This is not a world file, or it is damaged. A world file ends in .owworld, or in .zip when Atlas saved it. If this is one, save or download it again: the copy may be incomplete.",
  not_a_world: "There is no OnlyWorlds world in this file. Choose a world's .owworld file, or the .zip that Atlas downloads.",
  more_than_one: "This file holds more than one world. Save each world as a file of its own, and choose one.",
  too_big: TOO_BIG,
  too_many: TOO_BIG,
};

const decoder = new TextDecoder("utf-8", { fatal: true });

/**
 * One element file, or null when it cannot be read as an element. An id that is not text is no
 * id, and without one nothing tells the element's page from another at the next import.
 */
function readElement(data) {
  try {
    const element = JSON.parse(decoder.decode(data));
    if (!element || typeof element !== "object" || Array.isArray(element)) return null;
    if (typeof element.id !== "string" || !element.id.trim()) return null;
    // A value nested too deep to be written on a page fails here, before anything is planned.
    JSON.stringify(element);
    return element;
  } catch {
    return null;
  }
}

/**
 * Read the file's bytes. Throws RefusedFile. Returns
 *   { worldId, folder: {world, types, byId}, count, unread: [path] }
 * An element file that cannot be read is left out and named in `unread`; the rest comes in.
 */
export function readWorld(bytes, { maxBytes = MAX_BYTES, maxEntries = MAX_FILES } = {}) {
  checkSize(bytes.length, maxBytes);
  // A world saved as one JSON file: its first character is a brace, after a byte order mark at most.
  if (/^\s*\{/.test(new TextDecoder().decode(bytes.subarray(0, 64)))) throw new RefusedFile(JSON_FILE);
  let file;
  try {
    // Only the elements are used: pictures and records are checked, and not kept.
    file = readWorldFile(bytes, { maxBytes, maxEntries, skip: (path) => !path.startsWith("elements/") });
  } catch (err) {
    if (err?.name !== "OwWorldFileError") throw err;
    throw new RefusedFile(SENTENCES[err.reason] ?? `This world file cannot be opened safely. ${AGAIN}`);
  }

  const read = [];
  const unread = [];
  const seen = new Set();
  for (const { path, data } of file.files) {
    const parts = path.split("/");
    if (parts.length !== 3 || !parts[2].endsWith(".json") || parts.some((p) => p.startsWith("."))) continue;
    const element = readElement(data);
    // Two files with one id cannot both be its page: the first is read, as the folder format has it.
    if (!element || seen.has(element.id)) {
      unread.push(path);
      continue;
    }
    seen.add(element.id);
    read.push({ type: parts[1], element });
  }
  const name = String(file.name || "").trim() || "Untitled World";
  if (!read.length) {
    throw new RefusedFile(unread.length
      ? `None of the ${unread.length} elements in "${name}" can be read. ${AGAIN}`
      : `The world "${name}" has no elements in it, so there is nothing to bring in.`);
  }
  return { worldId: file.worldId, folder: groupElements({ ...file.world, name }, read), count: read.length, unread };
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The compendium's name, from the world's id and never its name: a renamed world is the same compendium. */
export function packName(worldId) {
  return `onlyworlds-${UUID_RE.test(worldId) ? worldId.toLowerCase() : sha256Hex(worldId, 32)}`;
}
