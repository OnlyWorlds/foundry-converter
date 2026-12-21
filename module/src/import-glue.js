/**
 * Import a world: the part that touches Foundry. A GM chooses a world file; the dialog says
 * what will happen; then the pages are written into one compendium of this game. What to
 * write is decided in ./import/ and ./convert/, pure functions over plain data.
 *
 * Its only writes: the world's own compendium, and the journals and pages in it that this
 * module made. Never a journal in the sidebar's own list, never a page of the GM's own.
 */
import { readWorld, checkSize, packName, RefusedFile } from "./import/read.js";
import { buildWorld, planImport, withKnown, hasWork, chunks } from "./import/plan.js";

const TITLE = "Bring in an OnlyWorlds world";

function esc(s) {
  const div = document.createElement("div");
  div.textContent = String(s ?? "");
  return div.innerHTML;
}

/** Foundry's own words for its own menus, in the language the GM plays in. */
const word = (key, english) => {
  const said = game.i18n?.localize(key);
  return said && said !== key ? said : english;
};
const pages = (n) => `${n} ${n === 1 ? "page" : "pages"}`;
/** Let the browser draw before the next long step. */
const breathe = () => new Promise((resolve) => setTimeout(resolve, 20));

/** The highest level a player holds on a compendium, trusted players included. */
function playerLevel(pack) {
  const levels = CONST.DOCUMENT_OWNERSHIP_LEVELS;
  return Math.max(levels[pack.ownership?.PLAYER] ?? 0, levels[pack.ownership?.TRUSTED] ?? 0);
}

/**
 * The compendium, made closed to players: Foundry's default lets every player read one, and a
 * world file can hold what they must not know. Checked before anything is written into it.
 */
async function makePack(worldId, label) {
  const Packs = foundry.documents.collections.CompendiumCollection;
  const pack = await Packs.createCompendium({
    name: packName(worldId), label, type: "JournalEntry", ownership: { PLAYER: "NONE", ASSISTANT: "OWNER" },
  });
  if (playerLevel(pack) > 0) {
    await pack.configure({ ownership: { GAMEMASTER: "OWNER", ASSISTANT: "OWNER", TRUSTED: "NONE", PLAYER: "NONE" } });
  }
  if (playerLevel(pack) > 0) throw new Error("The compendium could not be closed to players, so nothing was written into it.");
  return pack;
}

/** The compendium's journals as plain data, one journal at a time: a big one takes a moment to load. */
async function readPack(pack, say) {
  const ids = [...(await pack.getIndex()).keys()];
  const out = [];
  for (const [i, id] of ids.entries()) {
    say(`Comparing with the compendium: journal ${i + 1} of ${ids.length}`);
    const journal = await pack.getDocument(id);
    if (!journal) continue;
    out.push({
      _id: journal.id,
      flags: journal.flags,
      pages: journal.pages.contents.map((p) => ({ _id: p.id, name: p.name, sort: p.sort, flags: p.flags })),
    });
  }
  return out;
}

/** Read the chosen file and plan the import. Writes nothing. Throws RefusedFile. */
async function prepare(file, say) {
  say("Reading the file");
  await breathe();
  checkSize(file.size);
  const world = readWorld(new Uint8Array(await file.arrayBuffer()));
  const pack = game.packs.get(`world.${packName(world.worldId)}`) ?? null;
  if (pack?.locked) {
    throw new RefusedFile(`The compendium "${pack.title}" is locked. Right-click it under ${word("COMPENDIUM.SidebarTitle", "Compendium Packs")}, choose ${word("COMPENDIUM.ToggleLocked.Unlock", "Unlock")}, then choose the file again.`);
  }
  if (pack && pack.getUserLevel() !== CONST.DOCUMENT_OWNERSHIP_LEVELS.OWNER) {
    throw new RefusedFile(`You may not change the compendium "${pack.title}". Ask the Gamemaster to bring the file in.`);
  }
  const existing = pack ? await readPack(pack, say) : [];
  await breathe();
  const folder = world.unread.length ? withKnown(world.folder, existing) : world.folder;
  const built = buildWorld(folder, world.worldId, `world.${packName(world.worldId)}`);
  const plan = planImport(built, existing, world.worldId, { keepAll: world.unread.length > 0 });
  return { world, pack, plan };
}

/** What will happen, for the GM to read before pressing Import. */
export function planHtml({ world, pack, plan }) {
  const c = plan.counts;
  const out = [];
  if (!pack) {
    out.push(`<p><strong>${esc(world.folder.world.name)}</strong> becomes a new compendium: ${pages(c.new)} in ${plan.create.length} ${plan.create.length === 1 ? "journal" : "journals"}. Players cannot open it until you let them.</p>`);
  } else if (!hasWork(plan)) {
    out.push(`<p>The compendium <strong>${esc(pack.title)}</strong> already matches this file. There is nothing to bring in.</p>`);
  } else {
    const rows = [
      c.new && `${pages(c.new)} will be added.`,
      c.changed && `${pages(c.changed)} will be rewritten: the element changed, or the name of something it links to.`,
      c.gone && `${pages(c.gone)} will be removed: the world no longer has ${c.gone === 1 ? "that element" : "those elements"}.`,
      c.unchanged && `${pages(c.unchanged)} will be left as ${c.unchanged === 1 ? "it is" : "they are"}.`,
      c.own && `${pages(c.own)} of your own will not be touched.`,
    ].filter(Boolean);
    out.push(`<p>The compendium <strong>${esc(pack.title)}</strong> will be brought up to date:</p><ul>${rows.map((r) => `<li>${r}</li>`).join("")}</ul>`);
    if (c.changed || c.gone) out.push("<p>A page that is rewritten or removed loses anything you wrote on it.</p>");
  }
  const bad = world.unread;
  if (bad.length) {
    const names = bad.slice(0, 3).map((p) => esc(p.split("/").pop())).join(", ");
    out.push(`<p>${bad.length} ${bad.length === 1 ? "file" : "files"} in it cannot be used and will be left out: ${names}${bad.length > 3 ? ", ..." : ""}.${pack ? " So no page is removed this time." : ""}</p>`);
  }
  return out.join("");
}

/** The first dialog: choose the file, read what will happen, press Import. Resolves to the plan or null. */
async function choose(onReady) {
  let ready = null;
  let turn = 0;
  const content = document.createElement("div");
  content.innerHTML = `<p>Choose your world file: an .owworld file, or the .zip that Atlas downloads. It becomes a compendium in this game: a journal for each kind of element, a page for each element, and links between the pages.</p>
    <p><input type="file" name="world" accept=".owworld,.zip,.json"></p>
    <div data-plan></div>`;
  const render = (_event, dialog) => {
    const root = dialog.element;
    if (!root || root.dataset?.owWired) return;
    if (root.dataset) root.dataset.owWired = "1";
    const button = root.querySelector('button[data-action="import"]');
    const box = root.querySelector("[data-plan]");
    if (button) button.disabled = true;
    root.addEventListener("change", async (event) => {
      const file = event.target?.files?.[0];
      if (!file) return;
      const mine = ++turn;
      ready = null;
      if (button) button.disabled = true;
      const show = (html) => { if (mine === turn && box) box.innerHTML = html; };
      try {
        const result = await prepare(file, (text) => show(`<p>${esc(text)}...</p>`));
        if (mine !== turn) return;
        show(planHtml(result));
        if (hasWork(result.plan)) {
          ready = result;
          if (button) button.disabled = false;
        }
      } catch (err) {
        if (!(err instanceof RefusedFile)) console.error("onlyworlds |", err);
        const why = err instanceof RefusedFile ? err.message : "This file could not be read, and nothing was written. The browser's console (F12) says more.";
        show(`<p><strong>${esc(why)}</strong></p>`);
      }
    });
  };
  onReady();
  const go = await foundry.applications.api.DialogV2.wait({
    window: { title: TITLE },
    position: { width: 520 },
    content,
    render,
    buttons: [
      { action: "import", label: "Import", default: true },
      { action: "cancel", label: "Cancel" },
    ],
  });
  return go === "import" ? ready : null;
}

/** Carry the plan out: what is new, then what changed, then what goes. */
export async function carryOut(pack, plan, onProgress = () => {}) {
  const c = plan.counts;
  const total = Math.max(1, c.new + c.changed + c.gone);
  let done = 0;
  const step = (n) => { done += n; onProgress(done, total); };
  const PAGE = "JournalEntryPage";
  const quiet = { render: false };

  const add = async (journal, list) => {
    for (const piece of chunks(list)) {
      await journal.createEmbeddedDocuments(PAGE, piece, { ...quiet, keepId: true });
      step(piece.length);
    }
  };
  for (const journal of plan.create) {
    const [first = [], ...rest] = chunks(journal.pages);
    const [made] = await pack.documentClass.createDocuments([{ ...journal, pages: first }], { ...quiet, pack: pack.collection, keepId: true });
    if (!made) throw new Error(`Foundry did not make the journal ${journal.name}.`);
    step(first.length);
    await add(made, rest.flat());
  }
  for (const { journalId, pages: list } of plan.add) await add(await pack.getDocument(journalId), list);
  for (const { journalId, updates } of plan.update) {
    const journal = await pack.getDocument(journalId);
    for (const piece of chunks(updates)) {
      await journal.updateEmbeddedDocuments(PAGE, piece, quiet);
      step(piece.length);
    }
  }
  for (const { journalId, ids } of plan.remove) {
    await (await pack.getDocument(journalId)).deleteEmbeddedDocuments(PAGE, ids, quiet);
    step(ids.length);
  }
  if (plan.removeJournals.length) await pack.documentClass.deleteDocuments(plan.removeJournals, { ...quiet, pack: pack.collection });
  onProgress(total, total);
}

/** Who can open the compendium, and how to show it, in the words of Foundry's own menu. */
export function whoHtml(pack, world) {
  const b = (key, english) => `<strong>${esc(word(key, english))}</strong>`;
  const observer = CONST.DOCUMENT_OWNERSHIP_LEVELS.OBSERVER;
  const hidden = world.hidden
    ? ` ${world.hidden} of its elements ${world.hidden === 1 ? "is" : "are"} marked hidden in your world: a player who can open the compendium can read ${world.hidden === 1 ? "that one" : "those"} too.`
    : "";
  if (playerLevel(pack) >= observer) return `<p>Your players can open it, as you have set it.${hidden}</p>`;
  return `<p>Your players cannot open it. To show it to them, right-click it under ${b("COMPENDIUM.SidebarTitle", "Compendium Packs")}, choose ${b("OWNERSHIP.Configure", "Configure Ownership")} and set ${b("USER.RolePlayer", "Player")} to ${b("OWNERSHIP.OBSERVER", "Observer")}.${hidden}</p>`;
}

/** The second dialog: what was done, and who can open it. */
async function report(pack, plan, world) {
  const c = plan.counts;
  const did = [c.new && `${pages(c.new)} added`, c.changed && `${pages(c.changed)} rewritten`, c.gone && `${pages(c.gone)} removed`].filter(Boolean).join(", ");
  const content = document.createElement("div");
  content.innerHTML = `<p><strong>${esc(pack.title)}</strong> is in your compendiums${did ? `: ${did}` : ""}.</p>${whoHtml(pack, world)}
    <p>When the world changes, press the same button and choose the new file.</p>`;
  const go = await foundry.applications.api.DialogV2.wait({
    window: { title: TITLE },
    position: { width: 520 },
    content,
    buttons: [
      { action: "open", label: "Open it", default: true },
      { action: "done", label: "Done" },
    ],
  });
  if (go === "open") pack.render(true);
}

let writing = false;

export async function openImport(onReady = () => {}) {
  if (!game.user?.isGM) return;
  if (writing) {
    ui.notifications.warn("A world is still being brought in. Wait until it is done.");
    return;
  }
  const ready = await choose(onReady);
  if (!ready) return;
  const { world, plan } = ready;
  // A notification reads its message as HTML: a world's name is only ever text.
  const name = esc(ready.pack?.title ?? world.folder.world.name);
  const note = ui.notifications.info(`Bringing in ${name}`, { progress: true, console: false });
  let pack = ready.pack;
  writing = true;
  try {
    pack ??= await makePack(world.worldId, world.folder.world.name);
    await carryOut(pack, plan, (done, total) => {
      note?.update?.({ pct: done / total, message: `Bringing in ${name}: ${done} of ${total} pages` });
    });
  } catch (err) {
    console.error("onlyworlds |", err);
    note?.remove?.();
    ui.notifications.error("The import stopped part way. Press the button again and choose the same file: it goes on from where it stopped.", { permanent: true });
    return;
  } finally {
    writing = false;
  }
  pack.render(false);
  await report(pack, plan, world);
}
