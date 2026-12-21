/**
 * The two files, both by the SDK's writeWorldFile: "For me" is the
 * whole world, hidden elements marked; "For my players" is the same files written
 * with includeHidden: false. Nothing else differs between them.
 */
import { worldFolderFiles, writeWorldFile } from "../../lib/ow-sdk.js";

/** A safe top folder and file stem from the campaign's name. */
export function slug(name) {
  const s = String(name ?? "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
  return s || "campaign";
}

/** The world's folder files (world.json and one file per element). */
export function worldFiles({ world, elements }) {
  return worldFolderFiles(world, elements);
}

/** Both world files as bytes, with their names and the players' file's report. */
export function writeBoth(result) {
  const files = worldFiles(result);
  const stem = slug(result.world.name);
  const gm = writeWorldFile(files, stem, { includeHidden: true });
  let report = null;
  const players = writeWorldFile(files, stem, { includeHidden: false, report: (r) => { report = r; } });
  return {
    gm: { name: `${stem}-for-me.owworld`, bytes: gm },
    players: { name: `${stem}-for-my-players.owworld`, bytes: players },
    report,
  };
}

/**
 * The two files' promise (the players' file is the GM's file less its hidden elements),
 * guarded at run time. The files are offered only
 * when the SDK left out of the players' file exactly the elements the build marked
 * hidden, and no file it could not read as an element. Anything else is drift between
 * the build's marks and the SDK's filter: offer nothing and say why.
 */
export function checkFiles(result, files) {
  const r = files?.report;
  const hidden = result?.summary?.hiddenElements;
  if (!r) return { ok: false, reason: "The SDK gave no report of what it left out of the players' file." };
  if (r.unreadLeftOut !== 0) {
    return { ok: false, reason: `The SDK could not read ${r.unreadLeftOut} file(s) as elements: ${(r.unreadPaths ?? []).join(", ")}.` };
  }
  if (r.hiddenLeftOut !== hidden) {
    return { ok: false, reason: `The players' file left out ${r.hiddenLeftOut} hidden elements, but the export marked ${hidden}.` };
  }
  return { ok: true, reason: "" };
}
