/**
 * dnd5e's inline enrichers, as far as they hide something from players.
 *
 * Read in dnd5e release-6.1.2, module/enrichers.mjs. The one option there that hides
 * anything from a player is `hideDC`: a check, skill, tool, save or concentration
 * enricher shows its DC only when `config.dc && !config.hideDC` (l.611, l.810, l.1602).
 * Every other enricher (attack, damage, heal, award, item, lookup, language, &Reference)
 * renders the same for a player as for the GM, apart from the GM's extra request button
 * (createRequestLink, l.1675). The raw `[[…]]` text crosses as written; for this one
 * option the DC is taken out of what players get.
 */

// The enricher's own pattern (enrichers.mjs l.28-29), for the five commands that read hideDC.
const PATTERN = /\[\[\/(check|skill|tool|save|concentration)( .*?)?\]\](?!\])/gi;
// parseConfig's token split (l.119).
const TOKEN = /(?:[^\s"]+|"[^"]*")+/g;

/** Foundry's Number.isNumeric (common/primitives/number.mjs l.113-118). */
const isNumeric = (n) => !Array.isArray(n) && n !== null && n !== "" && +n === +n;
const unquote = (s) => s.replace(/(^"|"$)/g, "");

/** How parseConfig (l.115-128) reads one key=value's value. */
function readValue(value) {
  const lower = value.toLowerCase();
  if (lower === "true" || lower === "false") return lower === "true";
  if (isNumeric(value)) return Number(value);
  return unquote(value);
}

/**
 * Take the DC out of every check, skill, tool, save or concentration enricher that hides
 * it: `hideDC` bare (parseCheckConfig / parseSaveConfig set a bare word true, l.702, l.864),
 * or `hideDC=` any value parseConfig reads as truthy (the last such wins; a bare one wins
 * over all). The DC is `dc=…` or a bare number (l.701, l.863).
 */
export function stripHiddenDcs(text) {
  return String(text).replace(PATTERN, (all, type, config = "") => {
    const tokens = config.match(TOKEN) ?? [];
    // parseConfig sets key=value options in order (the last wins), then parseCheckConfig and
    // parseSaveConfig set every bare word true (l.702, l.864): a bare hideDC always wins.
    let bare = false;
    let keyed = false;
    for (const token of tokens) {
      const [key, value] = token.split("=");
      if (value === undefined) { if (unquote(key) === "hideDC") bare = true; }
      else if (key === "hideDC") keyed = !!readValue(value);
    }
    if (!bare && !keyed) return all;
    const kept = tokens.filter((token) => {
      const [key, value] = token.split("=");
      if (value === undefined) return !isNumeric(unquote(key));
      return key !== "dc";
    });
    return `[[/${type}${kept.length ? ` ${kept.join(" ")}` : ""}]]`;
  });
}

// Foundry's inline roll pattern (client/applications/ux/text-editor.mjs): the label is optional,
// so a roll without one is matched too and never runs on into the next roll's label.
const ROLL = /\[\[(?:\/[a-zA-Z]+\s)?.*?\]{2,3}(?:\{([^}]+)\})?/g;

/** `[[/check dex dc=12]]{pick it}` reads "pick it" on the page; a roll with no label stays as written. */
export function rollLabels(text) {
  return String(text).replace(ROLL, (all, label) => label ?? all);
}
