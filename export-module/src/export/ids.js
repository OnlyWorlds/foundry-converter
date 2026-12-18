/**
 * Ids: UUIDv5 by a plain-script SHA-1, derived from the world's salt and the Foundry
 * document's uuid, so a second export of the same world gives the same ids.
 *
 * No crypto.subtle and no crypto.randomUUID: a Foundry page served over plain
 * http on a LAN address is not a secure context and has neither.
 * Everything here is pure script over bytes, the same in a browser and in node.
 */

/** RFC 4122's URL namespace. */
export const NAMESPACE_URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8";

/** SHA-1 of a byte array, as 20 bytes (FIPS 180-4). */
export function sha1(bytes) {
  const ml = bytes.length;
  const withOne = ml + 1;
  const total = Math.ceil((withOne + 8) / 64) * 64;
  const msg = new Uint8Array(total);
  msg.set(bytes);
  msg[ml] = 0x80;
  const view = new DataView(msg.buffer);
  // Bit length as a 64-bit big-endian integer (inputs here are far below 2^32 bytes).
  const bits = ml * 8;
  view.setUint32(total - 8, Math.floor(bits / 0x100000000));
  view.setUint32(total - 4, bits >>> 0);

  let h0 = 0x67452301, h1 = 0xefcdab89, h2 = 0x98badcfe, h3 = 0x10325476, h4 = 0xc3d2e1f0;
  const w = new Uint32Array(80);
  for (let off = 0; off < total; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4);
    for (let i = 16; i < 80; i++) {
      const x = w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16];
      w[i] = (x << 1) | (x >>> 31);
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4;
    for (let i = 0; i < 80; i++) {
      let f, k;
      if (i < 20) { f = (b & c) | (~b & d); k = 0x5a827999; }
      else if (i < 40) { f = b ^ c ^ d; k = 0x6ed9eba1; }
      else if (i < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8f1bbcdc; }
      else { f = b ^ c ^ d; k = 0xca62c1d6; }
      const t = (((a << 5) | (a >>> 27)) + f + e + k + w[i]) >>> 0;
      e = d; d = c; c = (b << 30) | (b >>> 2); b = a; a = t;
    }
    h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0; h4 = (h4 + e) >>> 0;
  }
  const out = new Uint8Array(20);
  const ov = new DataView(out.buffer);
  [h0, h1, h2, h3, h4].forEach((h, i) => ov.setUint32(i * 4, h));
  return out;
}

function uuidBytes(uuid) {
  const hex = uuid.replace(/-/g, "");
  if (!/^[0-9a-f]{32}$/i.test(hex)) throw new TypeError(`not a UUID: ${uuid}`);
  const out = new Uint8Array(16);
  for (let i = 0; i < 16; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

function hex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

/** RFC 4122 UUIDv5 of `name` (UTF-8) in the namespace `ns`. */
export function uuid5(ns, name) {
  const nameBytes = new TextEncoder().encode(String(name));
  const nsBytes = uuidBytes(ns);
  const input = new Uint8Array(16 + nameBytes.length);
  input.set(nsBytes);
  input.set(nameBytes, 16);
  const b = sha1(input).slice(0, 16);
  b[6] = (b[6] & 0x0f) | 0x50;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = hex(b);
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/** The namespace every id this export mints is UUIDv5 in (its own URL under onlyworlds.com/ns/). */
export const FOUNDRY_NAMESPACE = uuid5(NAMESPACE_URL, "https://onlyworlds.com/ns/foundry");

/** The world's id: from the salt alone. */
export function worldId(salt) {
  return uuid5(FOUNDRY_NAMESPACE, `foundry:${salt}`);
}

/** An element's id: from the salt and the Foundry document's uuid. */
export function elementId(salt, docUuid) {
  return uuid5(FOUNDRY_NAMESPACE, `foundry:${salt}:${docUuid}`);
}

/** The id of an element's hidden-details Narrative. */
export function hiddenId(salt, docUuid) {
  return uuid5(FOUNDRY_NAMESPACE, `foundry:${salt}:${docUuid}:hidden`);
}

/** A fresh salt: 128 bits from crypto.getRandomValues (present in insecure contexts too), as hex. */
export function newSalt(random = globalThis.crypto) {
  if (!random || typeof random.getRandomValues !== "function") {
    throw new Error("No crypto.getRandomValues in this browser: the export cannot make its salt.");
  }
  return hex(random.getRandomValues(new Uint8Array(16)));
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function isUuid(v) {
  return typeof v === "string" && UUID_RE.test(v);
}
