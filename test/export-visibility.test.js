// What players can read, and who owns an entry, computed as Foundry 14.364 computes it
// (common/abstract/document.mjs l.392-401; compendium-collection.mjs l.433-440).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  LEVELS, userLevel, playersLevel, packPlayerLevel, playerOwnership, hasPlayerOwner, fromPublished, isPlayer,
} from "../export-module/src/export/visibility.js";

const users = [
  { _id: "gm", role: 4 }, { _id: "agm", role: 3 }, { _id: "kit", role: 1 }, { _id: "ash", role: 2 },
];

test("a page at INHERIT takes its entry's level; its own level wins otherwise", () => {
  const entry = { ownership: { default: 2 } };
  assert.equal(userLevel([{ ownership: { default: -1 } }, entry], null), LEVELS.OBSERVER);
  assert.equal(userLevel([{ ownership: { default: 0 } }, entry], null), LEVELS.NONE);
  assert.equal(userLevel([{ ownership: { default: 2 } }, { ownership: { default: 0 } }], null), LEVELS.OBSERVER);
  // No ownership on the page at all: its schema initial is INHERIT.
  assert.equal(userLevel([{}, entry], null), LEVELS.OBSERVER);
  // An ownership object naming neither the user nor default is NONE, not the parent's.
  assert.equal(userLevel([{ ownership: { kit: 3 } }, entry], "ash"), LEVELS.NONE);
  // A user's own INHERIT defers to the parent for that user (document.mjs l.396-397).
  assert.equal(userLevel([{ ownership: { default: 2, kit: -1 } }, { ownership: { default: 0, kit: 1 } }], "kit"), LEVELS.LIMITED);
  // A root with no ownership is NONE.
  assert.equal(userLevel([{}], null), LEVELS.NONE);
});

test("players' level: the default, and never above what any one player holds", () => {
  const page = { ownership: { default: -1 } };
  assert.equal(playersLevel([page, { ownership: { default: 2 } }], users), LEVELS.OBSERVER);
  assert.equal(playersLevel([page, { ownership: { default: 2, ash: 0 } }], users), LEVELS.NONE);
  // A grant to one player above the default does not make it the players'.
  assert.equal(playersLevel([page, { ownership: { default: 0, kit: 2, ash: 2 } }], users), LEVELS.NONE);
  // A GM or assistant held low changes nothing.
  assert.equal(playersLevel([page, { ownership: { default: 2, gm: 0, agm: 0 } }], users), LEVELS.OBSERVER);
});

test("in a compendium the pack's PLAYER level decides, the document's own ignored", () => {
  const doc = [{ ownership: { default: 0 } }];
  assert.equal(playersLevel(doc, users, { ownership: { PLAYER: "OBSERVER" } }), LEVELS.OBSERVER);
  assert.equal(playersLevel([{ ownership: { default: 3 } }], users, { ownership: { PLAYER: "NONE" } }), LEVELS.NONE);
  assert.equal(packPlayerLevel({ ownership: { PLAYER: "INHERIT", ASSISTANT: "OWNER" } }), LEVELS.NONE);
  assert.equal(packPlayerLevel({ ownership: "LIMITED" }), LEVELS.LIMITED);
  assert.equal(packPlayerLevel({}), LEVELS.OBSERVER); // the module default {PLAYER: OBSERVER}
});

test("who owns an entry: a player at Owner, never a GM; an unknown id counts as the GM's", () => {
  assert.ok(isPlayer({ role: 2 }) && !isPlayer({ role: 3 }));
  assert.deepEqual(playerOwnership({ ownership: { default: 0, kit: 3 } }, users), { playerOwned: true, unknownOwner: false });
  // A GM or assistant at Owner never makes it a player's.
  assert.deepEqual(playerOwnership({ ownership: { default: 2, gm: 3, agm: 3 } }, users), { playerOwned: false, unknownOwner: false });
  // An id that names no user counts as the GM's, and is reported.
  assert.deepEqual(playerOwnership({ ownership: { default: 0, gone: 3 } }, users), { playerOwned: false, unknownOwner: true });
  // A player below Owner does not own it.
  assert.equal(playerOwnership({ ownership: { default: 0, kit: 2 } }, users).playerOwned, false);
  // Everyone at Owner by default: the players own it.
  assert.equal(playerOwnership({ ownership: { default: 3 } }, users).playerOwned, true);
});

test("hasPlayerOwner and the published-adventure count", () => {
  assert.ok(hasPlayerOwner({ ownership: { default: 0, kit: 3 } }, users));
  assert.ok(!hasPlayerOwner({ ownership: { default: 0, gm: 3 } }, users));
  assert.ok(fromPublished({ _stats: { compendiumSource: "Compendium.a.b.JournalEntry.c" } }, users));
  assert.ok(fromPublished({ _stats: { lastModifiedBy: "someoneElse" } }, users));
  assert.ok(!fromPublished({ _stats: { lastModifiedBy: "gm" } }, users));
});
