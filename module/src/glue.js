/**
 * OnlyWorlds: the module's settings and its two buttons, and the export. This file and
 * ./import-glue.js are the only code that touches Foundry (game, ui, settings, the dialogs,
 * saveDataToFile). Everything that decides what reaches a file is in ./export/, and what an
 * import writes in ./import/ and ./convert/: pure functions over plain data, tested under
 * node on fixtures.
 *
 * The export's only writes in Foundry are two world settings of its own: the salt the ids
 * are derived from (made at the first export) and the GM's folder choices.
 */
import { buildExport } from "./export/build.js";
import { writeBoth, checkFiles } from "./export/write.js";
import { newSalt } from "./export/ids.js";
import { folderRows, initialChoices, JOURNAL_TYPES, ACTOR_TYPES, IMPORTED } from "./export/folders.js";
import { openImport } from "./import-glue.js";

const MODULE = "onlyworlds";
/** This module's id up to 0.1.0, when it only exported: a game it exported from keeps its salt, so its ids. */
const OLD_MODULE = "onlyworlds-export";

/**
 * Every HTML string the build reads is first parsed and serialized by the browser itself,
 * so the build sees the same tree Foundry hides secrets in. DOMParser's
 * document is inert: it runs no script, loads no image and fires no handler.
 */
const normalizeHtml = (html) => new DOMParser().parseFromString(String(html ?? ""), "text/html").body.innerHTML;
const KINDS = ["JournalEntry", "Actor"];

Hooks.once("init", () => {
  game.settings.register(MODULE, "salt", { scope: "world", config: false, type: String, default: "" });
  game.settings.register(MODULE, "folderChoices", { scope: "world", config: false, type: Object, default: {} });
  game.settings.register(OLD_MODULE, "salt", { scope: "world", config: false, type: String, default: "" });
});

/** One of the two buttons. It stays off until its dialog is up: a big game takes seconds to read. */
function makeButton({ name, icon, label, tooltip, open, failed }) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `${MODULE}-${name}`;
  button.dataset.tooltip = tooltip;
  button.innerHTML = `<i class="fa-solid ${icon}" inert></i> <span>${label}</span>`;
  button.addEventListener("click", () => {
    button.disabled = true;
    open(() => { button.disabled = false; }).catch((err) => {
      console.error(`${MODULE} |`, err);
      ui.notifications.error(`${failed}: ${err.message}`);
    }).finally(() => { button.disabled = false; });
  });
  return button;
}

// The two buttons, in a row of their own in the Journal sidebar's header, for a GM only. A
// player's client renders nothing and runs nothing of the module.
Hooks.on("renderJournalDirectory", (app, html) => {
  if (!game.user?.isGM) return;
  const root = html instanceof HTMLElement ? html : html?.[0];
  const actions = root?.querySelector(".header-actions");
  if (!actions || root.querySelector(`.${MODULE}-row`)) return;
  const row = document.createElement("div");
  row.className = `header-actions action-buttons flexrow ${MODULE}-row`;
  row.append(
    makeButton({
      name: "import", icon: "fa-file-import", label: "Import OnlyWorlds", failed: "OnlyWorlds import failed", open: openImport,
      tooltip: "Bring in an OnlyWorlds world file as a compendium of linked journals",
    }),
    makeButton({
      name: "export", icon: "fa-file-export", label: "Export OnlyWorlds", failed: "OnlyWorlds export failed", open: openExport,
      tooltip: "Save your journals and actors as an OnlyWorlds world file",
    }),
  );
  actions.after(row);
});

/** An actor as plain data: toObject(), plus its prepared level and hit points (dnd5e computes them, it does not store them). */
function plainActor(actor) {
  const sys = actor.system ?? {};
  return {
    ...actor.toObject(),
    prepared: { level: sys.details?.level, hpMax: sys.attributes?.hp?.max },
  };
}

async function gather() {
  // The index is enough for the rows; documents load only for a pack the GM types.
  const packs = await Promise.all(game.packs.contents.filter((p) => KINDS.includes(p.documentName)).map(async (pack) => {
    const index = await pack.getIndex({ fields: ["folder", "flags.ow-foundry.type"] });
    return {
      collection: pack.collection,
      label: pack.title ?? pack.metadata.label,
      documentName: pack.documentName,
      // The GM's own compendium, or one the game system or a module brought.
      own: pack.metadata.packageType === "world",
      ownership: pack.ownership,
      folders: pack.folders?.contents?.map((f) => f.toObject()) ?? [],
      documents: [...index.values()].map((i) => ({ _id: i._id, name: i.name, folder: i.folder ?? null, flags: i.flags ?? {} })),
      loaded: false,
      source: pack,
    };
  }));
  return {
    campaign: { title: game.world.title },
    producer: { tool: "onlyworlds-export", version: game.modules.get(MODULE)?.version ?? "" },
    systemId: game.system.id,
    users: game.users.contents.map((u) => ({ _id: u.id, name: u.name, role: u.role })),
    folders: game.folders.contents.filter((f) => KINDS.includes(f.type)).map((f) => f.toObject()),
    journals: game.journal.contents.map((j) => j.toObject()),
    actors: game.actors.contents.map(plainActor),
    packs,
  };
}

/** Load the documents of every pack a row of which the GM has typed. */
async function loadChosenPacks(data, choices) {
  for (const pack of data.packs) {
    if (pack.loaded) continue;
    const prefix = `pack:${pack.collection}`;
    const chosen = Object.entries(choices).some(([key, type]) => type && (key === prefix || key.startsWith(`${prefix}:`)));
    if (!chosen) continue;
    const docs = await pack.source.getDocuments();
    pack.documents = docs.map((d) => (pack.documentName === "Actor" ? plainActor(d) : d.toObject()));
    pack.loaded = true;
  }
}

/** Plain packs for the pure build: only loaded ones, without the live handle. */
const packsFor = (data) => data.packs.filter((p) => p.loaded).map(({ source, loaded, ...p }) => p);

function esc(s) {
  const div = document.createElement("div");
  div.textContent = String(s ?? "");
  return div.innerHTML;
}

function optionsFor(row, chosen) {
  const types = row.documentName === "Actor" ? ACTOR_TYPES : JOURNAL_TYPES;
  const opts = [`<option value="">(leave out)</option>`];
  if (row.imported) opts.push(`<option value="${IMPORTED}" ${chosen === IMPORTED ? "selected" : ""}>as imported from OnlyWorlds</option>`);
  for (const t of types) opts.push(`<option value="${t}" ${chosen === t ? "selected" : ""}>${t[0].toUpperCase()}${t.slice(1)}</option>`);
  return opts.join("");
}

function countsHtml(summary) {
  const s = summary;
  const hidden = s.journals.hidden + s.actors.hidden;
  const lines = [
    `<li>${s.elements} elements; ${s.hiddenElements} of them are yours alone and are marked hidden (${hidden} entries and actors, ${s.hiddenNarratives} sets of hidden details).</li>`,
    `<li>Left out: ${s.journals.leftOut} journal entries and ${s.actors.leftOut} actors.</li>`,
  ];
  if (s.journals.unknownOwner) lines.push(`<li>${s.journals.unknownOwner} entries are owned by a user this world no longer has (counted as yours).</li>`);
  if (s.published) lines.push(`<li>${s.published} documents come from a published adventure or compendium.</li>`);
  if (s.actors.hiddenPlayerCharacters.length) {
    lines.push(`<li>Player characters the other players cannot see: ${s.actors.hiddenPlayerCharacters.map(esc).join(", ")}.</li>`);
  }
  const others = Object.entries(s.actors.otherSystems);
  if (others.length) lines.push(`<li>Actors of ${others.map(([k, n]) => `${esc(k)} (${n})`).join(", ")} cross with their name and portrait only.</li>`);
  const pics = s.pictures.localPictures + s.pictures.dataPictures;
  if (s.pictures.embedsLeftOut) {
    lines.push(`<li>${s.pictures.embedsLeftOut} embeds show text from a page that is not in the players' file: that text is not copied in.</li>`);
  }
  if (pics) lines.push(`<li>${s.pictures.localPictures} pictures stored in Foundry and ${s.pictures.dataPictures} embedded pictures stay behind (only https addresses cross).</li>`);
  return `<ul>${lines.join("")}</ul>`;
}

export async function openExport(onReady = () => {}) {
  const data = await gather();
  const kept = game.settings.get(MODULE, "salt");
  let salt = kept || game.settings.get(OLD_MODULE, "salt");
  const rows = folderRows(data);
  const saved = game.settings.get(MODULE, "folderChoices") ?? {};
  const choices = { ...initialChoices(rows), ...saved };
  let playerJournals = new Set();
  let pcVisible = false;
  await loadChosenPacks(data, choices);

  // A first pass for the list of player-owned entries and the counts.
  const preview = () => buildExport({
    ...data, packs: packsFor(data), salt: salt || "preview", normalizeHtml,
    choices: { folders: choices, playerJournals: [...playerJournals], playerCharactersVisible: pcVisible },
  });

  const first = preview().summary;
  const table = (some) => `<table><thead><tr><th>Folder</th><th>Documents</th><th>Type</th></tr></thead><tbody>
    ${some.map((r) => `<tr><td>${esc(r.label)}</td><td>${r.count}</td>
      <td><select data-row="${esc(r.key)}">${optionsFor(r, choices[r.key])}</select></td></tr>`).join("")}
    </tbody></table>`;
  const own = rows.filter((r) => r.own);
  const brought = rows.filter((r) => !r.own);
  // DialogV2 refuses a content element with any attribute and copies its innerHTML as a
  // string (client/applications/api/dialog.mjs l.161-163, 14.364): the root stays bare,
  // and every listener is wired in DialogV2.wait's render callback (l.378-398), on the
  // dialog's own element.
  const content = document.createElement("div");
  content.innerHTML = `<div class="${MODULE}-dialog">
    <p>Two files: <strong>For me</strong> holds everything, with what your players cannot read marked hidden.
    <strong>For my players</strong> is the same world without the hidden elements, and is the one that is safe to share.</p>
    ${table(own)}
    ${brought.length ? `<details ${brought.some((r) => choices[r.key]) ? "open" : ""}><summary>Compendiums of the game system and modules (${brought.length} folders, left out unless you choose a type)</summary>${table(brought)}</details>` : ""}
    ${first.journals.playerOwned.length ? `<p>Journal entries a player owns are that player's writing, left out unless you tick them:</p>
      ${first.journals.playerOwned.map((p) => `<label><input type="checkbox" data-player-journal="${esc(p.uuid)}"> ${esc(p.name)}</label><br>`).join("")}` : ""}
    <p><label><input type="checkbox" data-pc-visible> Player characters visible</label><br>
    Ticked, each player character's whole biography and numbers go to every player, in the file that is safe to share.</p>
    <div data-counts>${countsHtml(first)}</div></div>`;

  /** The GM's choices, read from the rendered dialog: the form is the truth. */
  const readForm = (root) => {
    for (const el of root.querySelectorAll("select[data-row]")) choices[el.dataset.row] = el.value;
    playerJournals = new Set([...root.querySelectorAll("input[data-player-journal]")].filter((el) => el.checked).map((el) => el.dataset.playerJournal));
    pcVisible = !!root.querySelector("input[data-pc-visible]")?.checked;
  };

  const render = (_event, dialog) => {
    const root = dialog.element;
    if (!root || root.dataset?.owWired) return;
    if (root.dataset) root.dataset.owWired = "1";
    root.addEventListener("change", () => {
      readForm(root);
      loadChosenPacks(data, choices)
        .then(() => {
          const counts = root.querySelector("[data-counts]");
          if (counts) counts.innerHTML = countsHtml(preview().summary);
        })
        .catch((err) => ui.notifications.error(err.message));
    });
  };

  onReady();
  const go = await foundry.applications.api.DialogV2.wait({
    window: { title: "OnlyWorlds export" },
    position: { width: 640 },
    content,
    render,
    buttons: [
      { action: "export", label: "Export", default: true, callback: (_event, _button, dialog) => { readForm(dialog.element); return "export"; } },
      { action: "cancel", label: "Cancel" },
    ],
  });
  if (go !== "export") return;

  // The export's only writes: the salt, made once, and the folder choices.
  salt ||= newSalt();
  if (salt !== kept) await game.settings.set(MODULE, "salt", salt);
  await game.settings.set(MODULE, "folderChoices", choices);
  await loadChosenPacks(data, choices);
  const result = buildExport({
    ...data, packs: packsFor(data), salt, normalizeHtml,
    choices: { folders: choices, playerJournals: [...playerJournals], playerCharactersVisible: pcVisible },
  });
  const files = writeBoth(result);
  // The players' file must be the GM's file less exactly the hidden elements: checked here
  // at run time, and on any mismatch no file is offered.
  const check = checkFiles(result, files);
  if (!check.ok) {
    ui.notifications.error(`OnlyWorlds export stopped: ${check.reason} No file was made.`, { permanent: true });
    return;
  }
  await offerFiles(files, result.summary);
}

/** One button per file: a browser may refuse a second download that no click started. */
async function offerFiles(files, summary) {
  const content = document.createElement("div");
  content.innerHTML = `
    ${countsHtml(summary)}
    <p><button type="button" data-file="gm">Download "For me" (${esc(files.gm.name)})</button></p>
    <p>This one is safe to share:</p>
    <p><button type="button" data-file="players">Download "For my players" (${esc(files.players.name)})</button></p>`;
  const render = (_event, dialog) => {
    const root = dialog.element;
    if (!root || root.dataset?.owWired) return;
    if (root.dataset) root.dataset.owWired = "1";
    root.addEventListener("click", (event) => {
      const which = event.target.closest?.("[data-file]")?.dataset.file;
      if (!which) return;
      const file = files[which];
      foundry.utils.saveDataToFile(file.bytes, "application/zip", file.name);
    });
  };
  await foundry.applications.api.DialogV2.wait({
    window: { title: "OnlyWorlds export: your two files" },
    position: { width: 560 },
    content,
    render,
    buttons: [{ action: "done", label: "Done", default: true }],
  });
}
