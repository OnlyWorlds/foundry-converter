/**
 * Actors on dnd5e: the numbers that cross, read from plain data.
 *
 * Paths, read in dnd5e's source at release-6.1.2 and release-5.3.3 (the same in both):
 *   system.abilities.<str|dex|con|int|wis|cha>.value   module/data/actor/templates/common.mjs l.33-34
 *   system.attributes.hp.max   nullable, null when computed from class levels
 *                              (character.mjs l.64 "HitPointsOverride"; attributes.mjs l.77)
 *   system.details.level       derived: persisted:false in 6.1.2 (templates/details.mjs l.35),
 *                              set only in prepare in 5.3.3 (character.mjs l.162-166)
 *   system.details.biography.{value, public}   templates/details.mjs l.18-20 (both versions)
 *   system.details.cr          npc.mjs l.103 (6.1.2), l.97 (5.3.3)
 * So the level and the prepared hp.max come from the prepared actor, which the glue reads
 * into `prepared` beside the source object; nothing else of `system` crosses.
 */

const ABILITIES = [["str", "STR"], ["dex", "DEX"], ["con", "CON"], ["int", "INT"], ["wis", "WIS"], ["cha", "CHA"]];

const int = (v) => (Number.isInteger(v) ? v : undefined);

/** The numbers that may cross (ability scores, level, hit points, challenge rating), by name; absent ones are left out. */
export function dnd5eNumbers(actor) {
  const sys = actor?.system ?? {};
  const out = {};
  for (const [key, field] of ABILITIES) {
    const v = int(sys.abilities?.[key]?.value);
    if (v !== undefined) out[field] = v;
  }
  const level = int(actor?.prepared?.level);
  if (level !== undefined && level > 0) out.level = level;
  const hp = int(actor?.prepared?.hpMax) ?? int(sys.attributes?.hp?.max);
  if (hp !== undefined) out.hit_points = hp;
  const cr = sys.details?.cr;
  if (typeof cr === "number" && Number.isFinite(cr)) out.cr = cr;
  return out;
}

/** "1/4" for 0.25, as dnd5e writes a fractional challenge rating. */
export function formatCr(cr) {
  const fractions = { 0.125: "1/8", 0.25: "1/4", 0.5: "1/2" };
  return fractions[cr] ?? String(cr);
}

/** The fields an element of `type` takes from the numbers. */
export function numberFields(numbers, type) {
  const out = {};
  if (type === "character") {
    for (const [, field] of ABILITIES) if (numbers[field] !== undefined) out[field] = numbers[field];
    if (numbers.level !== undefined) out.level = numbers.level;
    if (numbers.hit_points !== undefined) out.hit_points = numbers.hit_points;
  } else if (type === "creature") {
    // challenge_rating is an integer field: a fractional rating stays out of it and is
    // said in the text instead (numberNote).
    if (Number.isInteger(numbers.cr)) out.challenge_rating = numbers.cr;
  }
  return out;
}

/** What numberFields could not hold, as a line of text (a fractional challenge rating). */
export function numberNote(numbers, type) {
  if (type === "creature" && numbers.cr !== undefined && !Number.isInteger(numbers.cr)) {
    return `Challenge rating ${formatCr(numbers.cr)}.`;
  }
  return "";
}

/** The numbers as one line of text, for a Limited actor's hidden details. */
export function numbersLine(numbers, type) {
  const parts = [];
  if (type === "character") {
    const scores = ABILITIES.filter(([, f]) => numbers[f] !== undefined).map(([, f]) => `${f} ${numbers[f]}`);
    if (scores.length) parts.push(scores.join(", "));
    if (numbers.level !== undefined) parts.push(`Level ${numbers.level}`);
    if (numbers.hit_points !== undefined) parts.push(`Hit points ${numbers.hit_points}`);
  } else if (type === "creature" && numbers.cr !== undefined) {
    parts.push(`Challenge rating ${formatCr(numbers.cr)}`);
  }
  return parts.join(" · ");
}
