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

/**
 * Whether any player can read a compendium, trusted players included. Limited counts: Foundry
 * leaves such a compendium out of their list, and a link still opens its pages.
 */
function playersCanRead(pack) {
  const levels = CONST.DOCUMENT_OWNERSHIP_LEVELS;
  return ["PLAYER", "TRUSTED"].some((role) => (levels[pack.ownership?.[role]] ?? 0) > levels.NONE);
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
  if (playersCanRead(pack)) {
    await pack.configure({ ownership: { GAMEMASTER: "OWNER", ASSISTANT: "OWNER", TRUSTED: "NONE", PLAYER: "NONE" } });
  }
  if (playersCanRead(pack)) throw new Error("The compendium could not be closed to players, so nothing was written into it.");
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

/**
 * The plan for a file that was read, with the pages it does not hold left (the default) or
 * removed. The two are built apart: a page that links to a removed one changes with it.
 */
export function planFor({ world, pack, existing }, remove = false) {
  const folder = remove ? world.folder : withKnown(world.folder, existing, world.worldId);
  const built = buildWorld(folder, world.worldId, `world.${packName(world.worldId)}`);
  return { world, pack, existing, remove, plan: planImport(built, existing, world.worldId, { remove }) };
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
  return planFor({ world, pack, existing });
}

/** What will happen, for the GM to read before pressing Import. */
export function planHtml({ world, pack, plan, remove }) {
  const c = plan.counts;
  const out = [];
  const name = world.folder.world.name;
  if (!pack) {
    out.push(`<p><strong>${esc(name)}</strong> becomes a new compendium: ${pages(c.new)} in ${plan.create.length} ${plan.create.length === 1 ? "journal" : "journals"}. Players cannot open it until you let them.</p>`);
  } else {
    if (name !== pack.title) {
      out.push(`<p>The world in this file is named <strong>${esc(name)}</strong>. It is the same world as your compendium <strong>${esc(pack.title)}</strong>, which keeps its name.</p>`);
    }
    if (!hasWork(plan)) {
      out.push(`<p>The compendium <strong>${esc(pack.title)}</strong> already matches ${c.missing ? "what is in this file" : "this file"}. There is nothing to bring in.</p>`);
    } else {
      const rows = [
        c.new && `${pages(c.new)} will be added.`,
        c.changed && `${pages(c.changed)} will be rewritten: the element changed, or the name of something it links to.`,
        c.gone && `${pages(c.gone)} will be removed.`,
        c.unchanged && `${pages(c.unchanged)} will be left as ${c.unchanged === 1 ? "it is" : "they are"}.`,
        c.own && `${pages(c.own)} of your own will not be touched.`,
      ].filter(Boolean);
      out.push(`<p>The compendium <strong>${esc(pack.title)}</strong> will be brought up to date:</p><ul>${rows.map((r) => `<li>${r}</li>`).join("")}</ul>`);
      if (c.changed || c.gone) out.push("<p>A page that is rewritten or removed loses anything you wrote on it.</p>");
    }
    if (playersCanRead(pack) && (c.new || c.changed)) {
      const hidden = c.hiddenIn ? ` ${c.hiddenIn} of those pages ${c.hiddenIn === 1 ? "is of an element" : "are of elements"} marked hidden in your world.` : "";
      out.push(`<p><strong>Your players can open this compendium, so they can read what comes in at once.${hidden}</strong></p>`);
    }
  }
  const bad = world.unread;
  if (bad.length) {
    const names = bad.slice(0, 3).map((p) => esc(p.split("/").pop())).join(", ");
    out.push(`<p>${bad.length} ${bad.length === 1 ? "file" : "files"} in it cannot be used and will be left out: ${names}${bad.length > 3 ? ", ..." : ""}.</p>`);
  }
  if (c.missing) {
    const one = c.missing === 1;
    const what = `${pages(c.missing)} in the compendium ${one ? "is of an element that is" : "are of elements that are"} not in this file.`;
    // With a file that cannot be read, an element may be in the world and missing here: nothing to offer.
    out.push(bad.length
      ? `<p>${what} ${one ? "It stays" : "They stay"}.</p>`
      : `<p>${what} ${one ? "It stays" : "They stay"} unless you tick this:</p>
        <p><label><input type="checkbox" data-remove${remove ? " checked" : ""}> Remove ${one ? "it" : "them"}</label></p>`);
  }
  return out.join("");
}

/** The first dialog: choose the file, read what will happen, press Import. Resolves to the plan or null. */
async function choose(onReady) {
  let chosen = null;
  let turn = 0;
  const content = document.createElement("div");
  content.innerHTML = `<p>Choose your world file: an .owworld file, or the .zip that Atlas downloads. It becomes a compendium in this game: a journal for each kind of element, a page for each element, and links between the pages.</p>
    <p><input type="file" name="world" accept=".owworld,.zip,.json"></p>
    <div data-plan style="max-height: 50vh; overflow-y: auto"></div>`;
  const render = (_event, dialog) => {
    const root = dialog.element;
    if (!root || root.dataset?.owWired) return;
    if (root.dataset) root.dataset.owWired = "1";
    const button = root.querySelector('button[data-action="import"]');
    const box = root.querySelector("[data-plan]");
    if (button) button.disabled = true;
    /** Put text in the dialog, and keep its buttons on the screen as it grows. */
    const draw = (html) => {
      if (box) box.innerHTML = html;
      dialog.setPosition?.({ height: "auto" });
    };
    /** The plan on the screen is the plan that will run. */
    const settle = (result) => {
      chosen = result;
      draw(planHtml(result));
      if (button) button.disabled = !hasWork(result.plan);
    };
    root.addEventListener("change", async (event) => {
      if (event.target?.dataset?.remove !== undefined) {
        if (chosen) settle(planFor(chosen, event.target.checked));
        box?.querySelector?.("[data-remove]")?.focus();
        return;
      }
      const file = event.target?.files?.[0];
      if (!file) return;
      const mine = ++turn;
      chosen = null;
      if (button) button.disabled = true;
      const show = (html) => { if (mine === turn) draw(html); };
      try {
        const result = await prepare(file, (text) => show(`<p>${esc(text)}...</p>`));
        if (mine === turn) settle(result);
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
  return go === "import" && chosen && hasWork(chosen.plan) ? chosen : null;
}

/** Carry the plan out: what is new, then what changed, then what goes. */
export async function carryOut(pack, plan, onProgress = () => {}) {
  const size = (list, key) => list.reduce((n, x) => n + x[key].length, 0);
  const total = Math.max(1, size(plan.create, "pages") + size(plan.add, "pages") + size(plan.update, "updates") + size(plan.remove, "ids"));
  let done = 0;
  const step = (n) => { done += n; onProgress(done, total); };
  const PAGE = "JournalEntryPage";
  // A new object for each call: Foundry writes the parent journal into the one it is handed.
  const quiet = (more) => ({ render: false, ...more });

  const add = async (journal, list) => {
    for (const piece of chunks(list)) {
      await journal.createEmbeddedDocuments(PAGE, piece, quiet({ keepId: true }));
      step(piece.length);
    }
  };
  for (const journal of plan.create) {
    const [first = [], ...rest] = chunks(journal.pages);
    const [made] = await pack.documentClass.createDocuments([{ ...journal, pages: first }], quiet({ pack: pack.collection, keepId: true }));
    if (!made) throw new Error(`Foundry did not make the journal ${journal.name}.`);
    step(first.length);
    await add(made, rest.flat());
  }
  for (const { journalId, pages: list } of plan.add) await add(await pack.getDocument(journalId), list);
  for (const { journalId, updates } of plan.update) {
    const journal = await pack.getDocument(journalId);
    for (const piece of chunks(updates)) {
      await journal.updateEmbeddedDocuments(PAGE, piece, quiet());
      step(piece.length);
    }
  }
  for (const { journalId, ids } of plan.remove) {
    await (await pack.getDocument(journalId)).deleteEmbeddedDocuments(PAGE, ids, quiet());
    step(ids.length);
  }
  if (plan.removeJournals.length) await pack.documentClass.deleteDocuments(plan.removeJournals, quiet({ pack: pack.collection }));
  onProgress(total, total);
}

/** Who can open the compendium, and how to show it, in the words of Foundry's own menu. */
export function whoHtml(pack, plan) {
  const b = (key, english) => `<strong>${esc(word(key, english))}</strong>`;
  const n = plan.counts.hidden;
  const hidden = n
    ? ` ${pages(n)} in it ${n === 1 ? "is of an element" : "are of elements"} marked hidden in your world: a player who can open the compendium can read ${n === 1 ? "that one" : "those"} too.`
    : "";
  if (playersCanRead(pack)) return `<p>Your players can open it, as you have set it.${hidden}</p>`;
  return `<p>Your players cannot open it. To show it to them, right-click it under ${b("COMPENDIUM.SidebarTitle", "Compendium Packs")}, choose ${b("OWNERSHIP.Configure", "Configure Ownership")} and set ${b("USER.RolePlayer", "Player")} to ${b("OWNERSHIP.OBSERVER", "Observer")}.${hidden}</p>`;
}

/** The second dialog: what was done, and who can open it. */
async function report(pack, plan) {
  const c = plan.counts;
  const did = [c.new && `${pages(c.new)} added`, c.changed && `${pages(c.changed)} rewritten`, c.gone && `${pages(c.gone)} removed`].filter(Boolean).join(", ");
  const content = document.createElement("div");
  content.innerHTML = `<p><strong>${esc(pack.title)}</strong> is in your compendiums${did ? `: ${did}` : ""}.</p>${whoHtml(pack, plan)}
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

/** One import at a time, from the first dialog to the last: a plan made beside another would be out of date. */
let busy = false;

export async function openImport(onReady = () => {}) {
  if (!game.user?.isGM) return;
  if (busy) {
    ui.notifications.warn("An import is already open, or still running. Finish that one first.");
    return;
  }
  busy = true;
  try {
    await runImport(onReady);
  } finally {
    busy = false;
  }
}

async function runImport(onReady) {
  const chosen = await choose(onReady);
  if (!chosen) return;
  const { world, plan } = chosen;
  // A notification reads its message as HTML: a world's name is only ever text.
  const name = esc(chosen.pack?.title ?? world.folder.world.name);
  const note = ui.notifications.info(`Bringing in ${name}`, { progress: true, console: false });
  let pack = chosen.pack;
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
  }
  pack.render(false);
  await report(pack, plan);
}
