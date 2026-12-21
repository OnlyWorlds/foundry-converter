/**
 * What players can read, decided by this code over plain
 * document data, as Foundry decides it, never by asking Foundry as a user.
 *
 * Foundry 14.364, common/abstract/document.mjs l.392-401 (getUserLevel):
 *   in a compendium the pack's role level; else ownership[user.id] ?? ownership.default,
 *   and INHERIT (-1) defers to the parent; a root document with nothing is NONE.
 * client/documents/collections/compendium-collection.mjs l.433 (a pack's level is the
 * highest of the roles the user has); common/packages/base-package.mjs l.120 (a pack's
 * ownership defaults to {PLAYER: "OBSERVER", ASSISTANT: "OWNER"}).
 */

export const LEVELS = { INHERIT: -1, NONE: 0, LIMITED: 1, OBSERVER: 2, OWNER: 3 };
export const ROLES = { NONE: 0, PLAYER: 1, TRUSTED: 2, ASSISTANT: 3, GAMEMASTER: 4 };
const PACK_DEFAULT = { PLAYER: "OBSERVER", ASSISTANT: "OWNER" };

/** A user who is not a GM or an assistant GM. */
export function isPlayer(user) {
  return (user?.role ?? 0) < ROLES.ASSISTANT;
}

function levelOf(value) {
  if (typeof value === "number") return value;
  if (typeof value === "string" && value in LEVELS) return LEVELS[value];
  return undefined;
}

/**
 * A document's level for one user id (or for "a player" with no entry of their own,
 * when userId is null), walking INHERIT up the chain of parents given.
 * chain: [doc, parent, grandparent…], each with an `ownership` object.
 */
export function userLevel(chain, userId) {
  for (const doc of chain) {
    const own = doc?.ownership;
    // No ownership object at all: a page's schema initial is {default: INHERIT}
    // (common/documents/journal-entry-page.mjs l.74), so it defers to its parent;
    // a root document with none falls through to NONE below.
    if (!own || typeof own !== "object") continue;
    // document.mjs l.396: ownership[user.id] ?? ownership.default ?? NONE. An object
    // that names neither is NONE, not a deferral to the parent.
    const level = levelOf((userId != null ? own[userId] : undefined) ?? own.default) ?? LEVELS.NONE;
    if (level !== LEVELS.INHERIT) return level;
  }
  return LEVELS.NONE;
}

/** A pack's level for the player role: in a compendium, this decides what players can read. */
export function packPlayerLevel(pack) {
  const own = pack?.ownership ?? PACK_DEFAULT;
  // base-package.mjs l.571: a string is the PLAYER role's level. A world's own pack
  // configuration starts PLAYER at "INHERIT" (compendium-collection.mjs l.105), which
  // getUserLevel's Math.max over roles leaves at NONE (l.433-440).
  const raw = typeof own === "string" ? own : own.PLAYER;
  return Math.max(LEVELS.NONE, LEVELS[raw] ?? LEVELS.NONE);
}

/**
 * The level players hold over a document: the default path, and no existing player
 * held below it by an entry of their own. A page shown to some players and kept from
 * one is a secret from that one, so the players' file, which every player may get,
 * takes the lowest (this is stricter than "default" alone).
 */
export function playersLevel(chain, users, pack = null) {
  if (pack) return packPlayerLevel(pack);
  let level = userLevel(chain, null);
  for (const u of users) {
    if (!isPlayer(u)) continue;
    level = Math.min(level, userLevel(chain, u._id));
  }
  return level;
}

/**
 * An entry a player owns (their own writing). A player is a user that exists and is not a GM or
 * assistant; an id that names no user counts as the GM's (an adventure keeps its old
 * GM's id) and is reported. Default OWNER makes every player an owner.
 */
export function playerOwnership(entry, users) {
  const byId = new Map(users.map((u) => [u._id, u]));
  const own = entry?.ownership ?? {};
  let playerOwned = levelOf(own.default) === LEVELS.OWNER && users.some(isPlayer);
  let unknownOwner = false;
  for (const [key, value] of Object.entries(own)) {
    if (key === "default") continue;
    if (levelOf(value) !== LEVELS.OWNER) continue;
    const user = byId.get(key);
    if (!user) unknownOwner = true;
    else if (isPlayer(user)) playerOwned = true;
  }
  return { playerOwned, unknownOwner };
}

/** Foundry's hasPlayerOwner (client-document.mjs l.163): a non-GM user with OWNER over it. */
export function hasPlayerOwner(doc, users) {
  return users.some((u) => isPlayer(u) && userLevel([doc], u._id) >= LEVELS.OWNER);
}

/**
 * A document that came in from a compendium or an Adventure: its _stats name a source,
 * or the last hand on it is a user this world does not have (an adventure keeps ids and
 * stats; adventure.mjs l.165-185 creates with keepId). A count for the dialog, never a rule.
 */
export function fromPublished(doc, users) {
  const stats = doc?._stats ?? {};
  if (typeof stats.compendiumSource === "string" && stats.compendiumSource.startsWith("Compendium.")) return true;
  if (stats.exportSource && (stats.exportSource.worldId || stats.exportSource.uuid)) return true;
  if (stats.lastModifiedBy && !users.some((u) => u._id === stats.lastModifiedBy)) return true;
  return false;
}
