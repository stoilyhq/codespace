# Working in a terminal

The terminal is optional: everything a store needs can be said in a side chat ([Every day](every-day.md#every-day)). This page is
for people who like to type. You open one in VS Code with ☰ → Terminal → New Terminal.

## A new terminal

- **It shows a list, and opens nothing by itself** (only the first one of a new or rebuilt Codespace can: below):

  ```
  Stoily
    1  Antigravity (agy) · asks for your Google account first
    2  Claude (claude) · asks for your Claude account first
    3  Codex (codex) · signed in (Enter)
    s  plain shell
  ```

  Type a number or a name, and a store folder if you like (`claude acme`). Enter takes the marked row; `s` is
  a plain shell. When the assistant ends, the list shows again. GitHub Copilot has a row where the org offers it.
- **The first terminal of a new Codespace** first sets the Codespace up and checks it. Then it shows the list. It asks for
  no sign-in at all: your side chat signs you in to Stoily at its first message, and so does a `go` you type (kit 3.62.0).
  When you are signed in to Stoily already (after a Rebuild, for example), it opens an assistant by itself instead: the one
  you picked last, if you are still signed in there, else the only one you are signed in to. With none, or with several
  and no pick, it shows the list. A ChatGPT login your org shares counts as signed in.
- **Which one opens.** The one you name (`agy`, `claude`, `codex`, or its row in the list). A plain `go` opens the one
  you last picked in that list or with `go --agent`, while you are still signed in there; else the only one you are
  signed in to; else it shows the list and asks. It never puts one assistant in another's place: one that cannot open
  says why in one line (`⛔ <why>`) and nothing opens.
- **A `go` typed in a store folder opens that store**, as `go <store folder>` would.
- **Several at once.** Nothing moves from one terminal to another. `work` (every store) or `work <folder>` opens
  a tmux session with one window per store folder.
- Copy out of the terminal (an answer, a link): hold Shift and drag across the text; it is
  selected and copied.
- In a `work` window: `Ctrl-b w` lists the windows, `Ctrl-b <n>` switches, `Ctrl-b d` detaches.
- In a store window of `work`: type your assistant's command and ask. Then run `save "what changed"`
  (auto mode runs it for you). With auto off, a `save` Codex
  runs after your approval has no GitHub token (kit 3.26): type it in a terminal yourself, or, in a
  member's Codespace, end Codex (`/quit`): the save that runs then is `go`'s own. The kit also saves by itself.
- `sync` refreshes them by hand: it clones new store repos and pulls every store (another person or
  desktop may have pushed). When GitHub's list of the org's repos cannot be read it says so in one
  line and pulls the stores already cloned.

## The programs

An assistant runs most of these for you. In a side chat of Antigravity, Claude or Codex it runs them by itself, with no
question. GitHub Copilot's chat runs none of them and does not start the automatic save: ask in one of the other three.
"Auto mode" in the table is about a Codex that `go` started ([below](#auto-mode-on-by-default)).

| Program | Does |
|---|---|
| `go` | the whole first run in order (pull → setup → store → check → logins → check → the assistant); stops at the first ❌. Runs by itself in a new Codespace's first terminal, there with no Stoily sign-in (kit 3.62.0); with no store named, Codex opens in the start folder (the lobby), Antigravity and Claude in the main folder: say "open a store" there. `go --agent antigravity`, `claude`, `codex` or, where the org offers it, `copilot` picks the assistant, and a `go` typed in a store folder opens that store folder (kit 3.46.0; [The org's AI assistants](org-settings.md#the-orgs-ai-assistants-agents)) |
| `check` | prove the lock (no AI, no sign-in) |
| `copilot` | GitHub Copilot, unless the org's `agents` leaves it out (there: `Copilot is not one of this team's assistants.`): the kit's one way to start it, with its sandbox, its locked settings and the kit's Stoily server; it refuses the flags that would loosen them (`--no-sandbox`, `--allow-all`, `--yolo`, …) |
| `copilot-probe` | Copilot's rails seen from inside it, names and counts only: "run copilot-probe" in Copilot; `copilot-probe --plant`, then `--verify`, in your own terminal test Copilot's own read tool; `copilot-probe --run` (kit 3.46.0) does all three in one step |
| `work [<folder>]` | a window per store folder (or just that one) inside its own tmux session `stoily`; `Ctrl-b w` switches window |
| `sync` | clone / pull every store: each `<org>/store-<storeId>` repo, and each older `<org>/stoily-store-<storeId>` or `<org>/client-<name>` repo, this Codespace can see (a store kept in this Codespace only is neither pulled nor an error) |
| `save "<what>"` | commit `stoily/` + `AGENTS.md`, push the store's repo (as you; the kit also does it by itself, about 3 minutes after the last change; a store kept in this Codespace only is committed here and pushed nowhere, with one ℹ line); after a conflict, your version goes to a `conflict/…` branch on GitHub and an admin settles it there ([Who changed what](every-day.md#who-changed-what-and-undo)). With auto off, a `save` Codex runs after your approval has no GitHub token (kit 3.26): type it in a terminal |
| `save --repo-link` | in a store kept in this Codespace only: checks GitHub for both of the store's repo names and the folder's own, then prints ONE line, the GitHub link to create its repo only when none of them exists (kit 3.19). It commits, pushes and writes nothing; the assistant runs it when you say "create the repo" |
| `save --design <name>` | publish the design the assistant wrote to `stoily/designs/<name>/` into the org's gallery repo (validated, only that directory) |
| `open-store <storeId> <host> --repo yes` (or `--repo no`) | open a store here (`new-client`, its older name, runs the same program). `--repo yes`: create its private repo `<org>/store-<storeId>` (an older `<org>/stoily-store-<storeId>` is used instead, never a second repo); `--repo no`: the store's work stays in this Codespace only. A store that already has a repo, or a folder here, re-opens as it is. A store with no repo and no `--repo` gets its repo by default (kit 3.21), unless you said no to it in this Codespace before. With auto mode on, Codex asks `go` to run it after the store card's yes when you say "open a store"; type it yourself only with `"auto": "off"` (`<host>` = the store's main domain) |
| `open-store --pending --name "<name>" --repo yes` (or `--repo no`) | the same, with no store yet: Codex creates the store under that name (`create_store`, asked first) and the kit links the folder to it; its repo is made unless `--repo no` (kit 3.21: no `--repo` = its private repo) |
| `move <storeId>` | give an older repo, `<org>/client-<name>` or `<org>/stoily-store-<storeId>`, the current name `<org>/store-<storeId>` (GitHub forwards the old address). Say "move `<store>`" in the lobby, a Codex that `go` started with no store |
| `fetch-site <url> [--images [--image-host <host>]…]` | download a page for the assistant to rebuild → `source/`; `--image-host` also takes that host's images (a site builder's photo CDN), once the rights are settled |
| `drive get <link>` | bring the files behind a Google Drive link shared as "Anyone with the link" into `stoily/inputs/drive/`, read-only, with no Google sign-in. A Google Doc or Slides deck lands as PDF and a Sheet as CSV; a folder link brings the files one level down; 25 MiB a file, 100 MiB and 30 files a run (a folder of more than 30 files fetches nothing). Auto mode only (kit 3.27), in a side chat too: the assistant runs it only with a link from your own message; with auto off it prints `ℹ drive needs auto mode, which this org turned off: drop the files into stoily/inputs/ instead`. Private files: drop them into `stoily/inputs/` |
| `photos fetch <plan.json>` / `photos finish <picks.json>` | licence-safe photos from Wikimedia Commons: previews + contact sheets in `source/photos/`, then crops in `stoily/assets/` + credits in `stoily/assets/sources.json` |
| `upload-images sizes` / `upload-images <host>` | `sizes` (offline, the assistant runs it): the re-encoded size of each `stoily/assets/` image, for `create_image_upload`. `<host>`: send each image, RE-ENCODED (never the file as read; metadata stripped, not a content guard), to the one-shot upload URLs in `stoily/assets/uploads.json` — only `…/uploads/<host>/<token>` URLs, `<host>` = this folder's COMMITTED HOST (no sign-in read) |
| `site-check <host> [--custom-domain]` | read the live storefront against `stoily/site-check.json`: `<host>` must be this folder's HOST (and on Stoily's store zone, else `--custom-domain`); a table, exit 1 on a ❌ |
| `logo <in.svg> <out.png>` | render an SVG wordmark (Chinese via Noto CJK TC or SC) to a PNG, offline — the assistant runs it in its sandbox |
| `setup` | re-apply the lock (the Feature runs it on create and on every start) |

## Auto mode (on by default)

Auto mode needs nothing in `stoily.json`: `"auto": ""` (or no `auto` line) means on. The whole job is
said in the chat. The mode is about **a Codex that `go` started in a terminal**: `go` runs the kit's programs for it.
A side chat needs no mode: it opens the store in the same chat, after the same yes, runs those programs by itself,
and nothing is started again (only `drive` needs auto mode there too).

This is how it goes in the terminal, with Codex:

```
 lobby Codex — you: "open a store"
   │ list_stores → your stores, numbered:
   │   1. Acme Clocks — clocks.example.com …
   │ you: "1"
   │ Codex shows the store card and waits:
   │   Acme Clocks
   │   Domains: clocks.example.com (main)
   │   Your role: Owner
   │   Store id ends …4f2a9c
   │   Is this the store? Say yes to open it.
   │ you: "yes"
   │ asks go: open-store <storeId> -b intake
   │   → no GitHub repo yet: the kit sets up
   │     its private repo (no question, 3.21)
   ▼
 go ends the lobby Codex and starts Codex in
   stores/<storeId> (repo <org>/store-<storeId>):
   "You are working on Acme Clocks — clocks.example.com"
   then the intake: it asks what you want, writes a
   plan, shows it, and builds after you approve (it asks
   go to run photos, upload-images, site-check, save;
   each LIVE change asks for your yes first)
```

- Say it in the lobby (what `go` opens when no store is named): **"open a store"**
  ("set up a store" means the same, and so do the older "set up a client" and "add a client").
  Codex lists your Stoily stores by number; answer with the number, the name or the domain. Codex shows that store's card and
  asks "Is this the store? Say yes to open it." Only a yes opens it — yes, y, yeah, yep, correct,
  that's it, ok, okay, 是, 對, 对, 好, 好的, 可以, 確定, 确定, 同意, 沒問題, 没问题 (the
  whole reply, in any case; a trailing 呀, 啊, 啦, !, ！, 。, . or ~ is fine, so 好呀 and OK! count;
  a reply with a negation or a question in it, such as 不確定 or 好不好？, never does; kit 3.24.0); a
  number or a name only shows a card. Codex takes the store's id from Stoily:
  you never type it, and you never name the store (Stoily does). A store with no GitHub repo yet gets
  its private repo `<org>/store-<storeId>` with no question (kit 3.21); say "no GitHub repo" to
  keep its work in this Codespace only. Then
  Codex opens the store: describe
  the site in your own words and approve the plan. You can also say it all at once ("open
  `<store>`: a shop for handmade clocks") or name a brief ("open `<store>`, build demo-store", a
  prompt in `prompts/`).
- **"set up a new store"** or **"create a store called `<name>`"** (optionally "…: `<what you
  want>`"): no list and no card; Codex asks the store's name (when you gave none), opens a new folder, and its first live change is creating the store, after your yes
  (see [A new store](stores.md#a-new-store)).
- When no repo can be made for the store (the org has no repo service, or it is not set up yet), the store
  opens anyway and its work stays in this Codespace for now ([A store kept in this Codespace
  only](stores.md#a-store-kept-in-this-codespace-only)).
- A store with no domain cannot be picked yet: one still being set up → Codex says to try again in a
  minute; one Stoily could not finish creating, or a ready one with no domain yet → pick another.
- A store already opened in this org: "continue `<store>`" (its name or domain). It shows the card
  too; after your yes the store opens as it is: say what you want built (or "build `<brief>`") there.
- **Every LIVE change asks, auto mode too.** Before each one (a price, a product, a category, the
  logo, an image, a store setting, creating a store, publishing) Codex says in plain words what will
  change on `<name>` — `<domain>` (before → after), ending "— yes to go ahead?", and waits for your
  yes; one yes covers the one list it showed you. Creating a store and publishing always get a yes of
  their own, and only those two also get Codex's own approval prompt (a click; kit 3.16.1): every other
  live change runs on your yes in the chat alone, the same with auto off. Some shop settings (and publishing, on a newer
  Stoily) ask for a sentence instead of a yes: the chat shows it, and you type it yourself. The one exception to the
  yes: while Codex follows the kit's demo brief on a store it created itself, it makes the demo's NEW
  products (prices included) with no yes and lists them after.
- Besides those (which store and its card's yes, a new store's name, which
  waiting store, the intake's plan, each live change's yes), Codex never asks: where something is
  not said, it picks the default and records each choice under "Choices" in `stoily/progress.md`.
  Read it afterwards.
- Codex works on Stoily stores only: anything else gets one line, "I only work on Stoily stores
  here.", and what it can do. Type "help" for a short list.
- What auto does NOT change: the sandbox (writes only in its folder, no shell network), no domains,
  DNS or members, other stores stay out of reach, page changes stay drafts, and publishing a store
  Codex did not create stays a click in Stoily admin.
- **Idle timeout: 60 minutes** (since kit 3.48; `check` says so when it is shorter). GitHub cannot change the timeout of
  an existing Codespace: set GitHub → Settings → Codespaces → **Default idle timeout** before
  you create it (or `gh codespace create --idle-timeout 1h`; 4 hours is the longest, and it bills that long). `go` keeps
  the Codespace awake only while the assistant it started is working (a sign of work in the last 10 minutes), only with
  a tab open, and for at most 6 hours in one stretch; after that it stops at its
  timeout as usual. A side chat alone is not kept awake.
- **Turning it off:** set `"auto": "off"` in `stoily.json`. Codex then also asks before every kit
  program (the Stoily tools ask exactly as in auto mode), and a store is opened in the terminal (`open-store`, see
  [A new store](stores.md#a-new-store)). Only this needs your org's copy of
  `.github/stoily-render.js` to be this version (the updater does not update it; an older one refuses
  `"off"`): copy it from this repo first.
