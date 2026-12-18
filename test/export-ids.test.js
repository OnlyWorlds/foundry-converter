// Ids: UUIDv5 by a plain-script SHA-1, against known vectors.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import {
  sha1, uuid5, NAMESPACE_URL, FOUNDRY_NAMESPACE, worldId, elementId, hiddenId, newSalt, isUuid,
} from "../export-module/src/export/ids.js";

const hex = (b) => Buffer.from(b).toString("hex");
const enc = (s) => new TextEncoder().encode(s);

test("SHA-1 matches FIPS 180 vectors", () => {
  assert.equal(hex(sha1(enc(""))), "da39a3ee5e6b4b0d3255bfef95601890afd80709");
  assert.equal(hex(sha1(enc("abc"))), "a9993e364706816aba3e25717850c26c9cd0d89d");
  assert.equal(
    hex(sha1(enc("abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq"))),
    "84983e441c3bd26ebaae4aa1f95129e5e54670f1",
  );
});

test("SHA-1 matches node's crypto across block boundaries (0 to 200 bytes)", () => {
  let checked = 0;
  for (let n = 0; n <= 200; n++) {
    const bytes = new Uint8Array(n).map((_, i) => (i * 31 + n) & 0xff);
    assert.equal(hex(sha1(bytes)), createHash("sha1").update(bytes).digest("hex"), `length ${n}`);
    checked++;
  }
  assert.equal(checked, 201);
});

test("UUIDv5 matches Python's uuid.uuid5 (computed outside this code)", () => {
  // uuid.uuid5(uuid.NAMESPACE_DNS, 'python.org'), the Python documentation's example.
  assert.equal(uuid5("6ba7b810-9dad-11d1-80b4-00c04fd430c8", "python.org"), "886313e1-3b8a-5372-9b90-0c9aee199e5d");
  assert.equal(NAMESPACE_URL, "6ba7b811-9dad-11d1-80b4-00c04fd430c8");
  // uuid.uuid5(uuid.NAMESPACE_URL, 'https://onlyworlds.com/ns/foundry')
  assert.equal(FOUNDRY_NAMESPACE, "a4a2360f-be54-5164-a3fb-a9efc4c44e87");
  assert.equal(uuid5(FOUNDRY_NAMESPACE, "Ærøskøbing · 東京 · \u{1F409}"), "db160cef-c919-5e20-a37b-11d1d583fd43");
  assert.equal(uuid5(FOUNDRY_NAMESPACE, "x".repeat(200)), "0fc56872-e3ac-5fa9-a7a1-fa374df84660");
});

test("the world, element and hidden ids are fixed UUIDv5 strings of the salt and the document's uuid", () => {
  const salt = "0123456789abcdef0123456789abcdef";
  assert.equal(worldId(salt), "bdc29586-d22d-5a5f-8cba-767a70e3947c");
  assert.equal(elementId(salt, "JournalEntry.jrnHarbour000001"), "00a227c3-2719-5ed9-ac90-58187e7aaac5");
  assert.equal(hiddenId(salt, "JournalEntry.jrnHarbour000001"), "35937d24-5695-513c-811b-5cd217c107ed");
  // Another world's salt, the same document uuid: another id.
  assert.equal(elementId("fedcba9876543210fedcba9876543210", "JournalEntry.jrnHarbour000001"), "d9c435b3-d0bc-53b6-bf80-f7b66d40ba0e");
});

test("ids.js uses no crypto.subtle and no randomUUID (an http:// LAN page has neither)", async () => {
  const { readFileSync } = await import("node:fs");
  const src = readFileSync(new URL("../export-module/src/export/ids.js", import.meta.url), "utf8");
  const code = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
  assert.ok(!/subtle|randomUUID/.test(code));
});

test("the salt is 32 hex characters from getRandomValues, and refuses without it", () => {
  const s = newSalt();
  assert.match(s, /^[0-9a-f]{32}$/);
  assert.notEqual(newSalt(), s);
  assert.throws(() => newSalt({}), /getRandomValues/);
  assert.ok(isUuid(elementId(s, "Actor.abc")));
});
