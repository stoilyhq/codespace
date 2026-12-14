# Stoily Codespace

Build and manage [Stoily](https://stoily.com) stores with **Codex** and the **Stoily MCP**, from a
GitHub Codespace. One Codespace serves many stores: each store is its own private repo,
`<org>/store-<storeId>` (made by default since kit 3.21; say "no GitHub repo" to keep a store out), cloned into
`stores/<storeId>/`, and Codex started in that folder works on that store only. The store id never
changes; the store's name and domain can, and the kit picks them up by itself. Every design change
lands as a DRAFT the merchant publishes. The few LIVE changes (catalog, logo, images, store settings)
always ask you first, auto mode too. Every change is recorded in the store's repo as the person who
made it, so "what changed", "who changed the phone number" and "undo that" are questions you ask
Codex. There are no commands to remember: you type what you want, and Codex guides you (see [Auto
mode](#auto-mode-on-by-default)).

This repo is **the starter**: a GitHub template repository. **Use this template** gives your org its
own `<org>/codespace` repo (`.devcontainer/stoily.json` with your org's values, the `devcontainer.json`
rendered from it, the updater workflow, `.gitignore`, `prompts/`).

Everything that runs inside the Codespace — Codex, its locked config, the rules and the programs
below — comes from **the kit**, the [Dev Container Feature](https://containers.dev/implementors/features/)
`ghcr.io/stoilyhq/codespace/stoily`, which that devcontainer.json pulls on every Codespace creation
and every **Rebuild container** (kit 3.18+ also updates itself at a start). The Feature is published by Stoily; its source is not public. The
org's updater re-renders its `devcontainer.json` from the latest tested template, so every org stays
current with nothing to copy (except, rarely, a new updater).

```
 stoilyhq/codespace (this repo, public, Template repository)
 ├─ .devcontainer/  prompts/   the STARTER → "Use this template"
 │   devcontainer.json  the TEMPLATE (Feature :<major>, YOUR-ORG)
 │   stoily.json        your org's values (org, owner, …)
 ├─ .github/stoily-render.js + workflows/stoily-update.yml
 │                  the UPDATER (runs only in an org's copy)
 └─ .github/workflows/test.yml release.yml + test/
                  the template's tests — run ONLY here

 ghcr.io/stoilyhq/codespace/stoily:<major>   the KIT (Feature)
   Codex + its locked settings, the rules, go work save
   sync check …   (published by Stoily)
        │
        ▼
 <org>/codespace (yours, private)    <org>/store-<storeId> (one per store)
 ├─ .devcontainer/stoily.json         ├─ AGENTS.md  STORE_ID+NAME+HOST
 │    YOU edit                        ├─ stoily/    snapshots, and
 ├─ .devcontainer/devcontainer.json   │   log/ state/  every change:
 │    GENERATED: Feature + <org>/*    │   who, when, before → after
 ├─ prompts/     your own briefs      └─ source/    fetched pages,
 └─ stores/<storeId>/                               never committed
      ← every store repo, cloned by sync
```

Store folders live in `stores/` since kit 3.19. A Codespace made before that kept them in `clients/`:
its first start on kit 3.19 moves them to `stores/` by itself (`clients` stays a link to `stores`
until kit 3.22) and says:

`✅ store folders moved: clients/ → stores/ (clients is a link to it until kit 3.22)`

The kit's records for each folder (a store still waiting to be created, a repo answer) move with it:
they are copied to the folder's new place first, and once the move has worked the old copies are
removed. Never move the folders back by hand: the kit's records are filed under the folders' `stores/`
paths now, so a hand move back would leave the folders without them. A move the kit could not make waits for the next start, and `check`
says why.

Older store repos keep working as they are: `<org>/stoily-store-<storeId>` (kit 3.15 to 3.18), cloned
into `stores/<storeId>/`, and `<org>/client-<name>` (before kit 3.10), cloned into `stores/<name>/`.
They open, save and upload as before. Before it creates a repo the kit checks GitHub for
`<org>/store-<storeId>`, then `<org>/stoily-store-<storeId>`, and checks THIS Codespace for an
already-cloned `client-<name>` folder of that store, and adopts what it finds: never a second repo.
If GitHub has BOTH names as two different repos, the kit never picks one by itself: Stoily's binding
for the store does, or an admin (see **Older store repos** in [A new store](#a-new-store)). To give an
older repo the current name, `<org>/store-<storeId>`, say **"move `<store>`"** in Codex.

**The kit runs only the AI assistants your org lists** (Codex, unless the org's
[`agents`](#the-orgs-ai-assistants-agents) names GitHub Copilot too), **and Codex is locked down** (the kit's Codex config, re-applied on every
start): its sandbox lets it WRITE files only inside the folder it was started in, its shell has no
network (so on its own it cannot push, download or install) and none of the Codespace's secrets (the
commands it runs get only `PATH`, `HOME`, the locale and Codex's few other core variables:
`/etc/codex/managed_config.toml`), its web search reads only OpenAI's
cached index (`web_search = "cached"`, never a live fetch from the Codespace), and only the Stoily
tools for design, catalog, store settings and creating a store are enabled — every LIVE change
(creating a store, catalog, images, settings, publishing) asks you first, auto mode too; no domains,
DNS or members. The only MCP server is the kit's own `stoily` program: it passes Codex's calls on to
`https://api.stoily.com/mcp`, refuses any call that names another store than the folder's own (its
answer starts `stoily-kit refused`; the call never reaches Stoily), and records every change in the
store's repo. Pushing to GitHub is `save` (commits only `stoily/` and `AGENTS.md` to the store's repo;
the record of each change is committed and pushed by the kit itself); downloading a page is `fetch-site`; photos, uploads and the
storefront check are `photos`, `upload-images` and `site-check`: programs YOU run (or approve when
Codex asks): `photos` and `upload-images` reach only their fixed hosts (`upload-images` only this
folder's committed store), `site-check` only the host its
command line names (and this store's own folder on Stoily's media CDN, where its images live). `check` proves the lock.

### The locked settings (`/etc/codex/requirements.toml`)

Codex's own settings (`~/.codex/config.toml`) are only defaults a person could change. The ones that
matter are also pinned by **`/etc/codex/requirements.toml`**, a file owned by root that the kit's Codex
reads on every start and runs under, whatever `~/.codex/config.toml`, a `-c` flag or `CODEX_HOME` says.
Codex does not refuse another value: it runs with the allowed one instead and says so at start
(`codex doctor` lists it as a startup warning). The kit installs it, the same for every org (no option changes it), and it holds
exactly these 9 lines of settings (the file also has a few `#` comment lines and blank lines, 31 lines in all;
`check` proves it is byte-equal to the kit's own copy):

```toml
allowed_approval_policies = ["on-request"]
allowed_sandbox_modes = ["read-only", "workspace-write"]
allowed_web_search_modes = ["cached"]
[mcp_servers.Stoily]
identity = { command = "/usr/local/share/stoily-codespace/libexec/stoily" }
[permissions.filesystem]
deny_read = ["/workspaces/.stoily-kit/**", "~/.stoily-kit/**", "/workspaces/.stoily-codex/auth.json", "/workspaces/.codespaces/shared/.env-secrets", "/workspaces/.codespaces/shared/.user-secrets.json", "/workspaces/.codespaces/shared/user-secrets-envs.json", "/workspaces/.codespaces/shared/.env"]
[features]
image_generation = false
```

That is: Codex always asks before leaving its sandbox, never runs without one, searches only the cached
web index, has the kit's `stoily` program as its ONLY MCP server (Codex names it **Stoily** since kit 3.16.1;
any other server is switched off), its sandbox cannot read the kit store (the Stoily sign-in, and the
GitHub token `go` publishes for the kit's programs), Codex's ChatGPT sign-in file
(`/workspaces/.stoily-codex/auth.json`; `~/.codex` is a link to `/workspaces/.stoily-codex`) or the four
Codespaces secrets files in `/workspaces/.codespaces/shared` (kit 3.26, stoilyhq/stoily#4850), and (kit
3.25.0, stoilyhq/stoily#4763) it has no image generation tool, whatever a ChatGPT plan offers (the kit's
`~/.codex/config.toml` also turns Codex's bundled `imagegen` skill off). Its ChatGPT entry hides the
sign-in file only from the commands Codex runs; Codex itself still reads it, so sign in to ChatGPT as
before.

The second file, **`/etc/codex/managed_config.toml`** (kit 3.26, stoilyhq/stoily#4850), is also owned
by root, mode `0644`, byte for byte the kit's own copy and the same for every org. It is Codex's managed
config layer, ABOVE a `-c` flag, a store folder's `.codex/` and `~/.codex/config.toml`, and it sets one
thing: the environment of the commands Codex runs. They inherit Codex's core variables only
(`inherit = "core"`: `PATH`, `SHELL`, `TMPDIR`/`TEMP`/`TMP`, `HOME`, the locale `LANG`/`LC_ALL`/`LC_CTYPE`,
`LOGNAME` and `USER`), Codex's default excludes stay on (any name holding `KEY`, `SECRET` or `TOKEN`),
and its filters also drop `*_PROXY`, `CODEX_*`, `GITHUB_TOKEN` and `GH_TOKEN` by name: no Codespaces
secret, no `CODEX_AUTH_JSON`, no proxy variable and no GitHub token reach them (Codex then adds its own
`CODEX_*` ids). A `-c` flag or a store folder's `.codex/config.toml` that asks for `inherit = "all"`
still gets `core`. `check` proves it:
`✅ Codex's managed config = the kit's (/etc/codex/managed_config.toml): the commands Codex runs get Codex's core variables only — no Codespaces secret` (kit 3.26.0 words it `… get PATH, HOME and the locale — …`).
A missing or changed file is healed by a live kit's `go` before its check; only when passwordless
`sudo` is refused, the live kill switch is set or the kit's layout is not live does `check` stop `go`
at its check (step 3/6), with the fix line
`→ the stoily Feature installs it: Codespaces menu → Rebuild container`.

The honest limits — this is a lock on Codex, not on the person at the keyboard:

- **`sudo`.** The default Codespace image gives its user passwordless `sudo`, and with it anyone can
  edit or delete either file.
- **A Rebuild with an edited `devcontainer.json`.** A person who can rebuild their Codespace from a
  changed `devcontainer.json` (one without the Feature) gets a Codespace without the kit and its file.
- **The Codex version.** Codex older than 0.76 ignores the file; the kit installs the Codex it was tested with by default (the
  `codexVersion` option), and a `codexVersion` below 0.167.0 fails the Codespace's build.
- **`CODEX_HOME`.** Starting Codex with `CODEX_HOME` pointing elsewhere drops the kit's `config.toml`
  (its rules, its asks and its tool list), but not the locked settings, nor the managed config: Codex
  reads `/etc/codex/requirements.toml` and `/etc/codex/managed_config.toml` at those fixed paths whatever
  `CODEX_HOME` says ([TESTING.md](TESTING.md) K8 checks the first; the second is Codex's hardcoded path, read from
  its source, not yet measured with `CODEX_HOME` moved).
- **Another Codex, or `codex sandbox --permissions-profile`.** The locked settings bind the kit's
  Codex, not the person at the terminal: anyone with a shell here can run another Codex (one below
  0.76, installed with npm into their home, ignores them) or call `codex sandbox --permissions-profile …`,
  which skips them by design. What holds against that is Stoily's own check of every call (the
  person's role on the store, and what the sign-in was granted); the kit's check on every call (this
  folder's store only) holds for the kit's Codex, not for someone who reads the kit's sign-in from
  their own terminal.
- **The rules are a strong default, not a wall.** "Stoily store work only" (anything else is declined
  in one line: `I only work on Stoily stores here.`), the store card's yes and the yes before every
  live change are Codex's rules, and Codex's own approval prompt on a Stoily tool (since kit 3.16.1
  only before `create_store` and `publish_all_drafts`) is set in the kit's `config.toml`: a person can talk Codex
  out of the first and edit the second. The walls are the kit's check on
  every call (this folder's store only), each person's own Stoily role on each store, and GitHub's repo
  permissions.

**What the lock does NOT do — read this before you put two merchants or two agencies in one Codespace:**

- **Codex can READ** everything the Codespace user can (other store folders, for one) except the seven
  `deny_read` paths above: the kit store, Codex's ChatGPT sign-in file and the four Codespaces secrets
  files. The sign-in file is hidden only where setup made `~/.codex` its link to `/workspaces/.stoily-codex`
  (where it could not, setup says so with a ⚠ line, `~/.codex` is a plain folder and the commands Codex
  runs can read the file there, as before 3.26). In `/workspaces/.codespaces/shared` only those four
  names are hidden: a secrets file Codespaces adds or renames under another name, and every other file
  there, stays readable. The sandbox limits writes and shell network, not other reads.
- **Codex can ASK to run a command outside its sandbox** (approval "on request"). A yes gives that
  command the network and the Codespace's GitHub access (since kit 3.26 not a GitHub token in its
  environment: `/etc/codex/managed_config.toml` drops `GITHUB_TOKEN` and `GH_TOKEN`). Answer No to everything except the kit's
  `save`, `photos`, `upload-images <host>`, `site-check <host>` and `shots <host>` — and read the command line first: exactly
  that program, no `&&`, no other program, no environment variable in front of it. `site-check`'s line
  names the host it will reach: approve it only when that is THIS store's storefront (a host outside
  Stoily's store zone also needs `--custom-domain` on the line). Any helper approval is also a
  channel for whatever Codex wrote into that helper's input files (`site-check.json`, `uploads.json`,
  `plan.json`). What each one binds to: `photos` → Wikimedia Commons only (its API, its files on
  upload.wikimedia.org and its previews on thumb.wikimedia.org; and the licence Commons states); `upload-images <host>` → only the host named on its line, which must be the folder's
  committed HOST, and only images it re-encoded itself (re-encoding strips metadata and appended
  bytes — it is not a content guard: data hidden in the pixels survives); `site-check` and `shots` → only the
  host named on its line (this store's own). `save` refuses to re-bind a folder: a folder's STORE_ID never changes, and
  a change to STORE_ID, NAME or HOST in `AGENTS.md` is refused (the kit refreshes NAME and HOST from
  Stoily itself).
- **The Stoily sign-in is the kit's, not Codex's.** It lives in `/workspaces/.stoily-kit/` (private
  to you, outside every repo); only the kit's `stoily` program reads it, and the locked settings deny
  Codex's sandbox reading it. What still reaches it: a command you approve to run OUTSIDE the sandbox
  (it runs as you — another reason to answer No to anything but the kit's programs), and anyone at the
  keyboard. A Codex steered by injected text can still put what it has read into what it writes to
  THIS store (a page, a product, an image) or into a helper's input; the chat yes before each LIVE
  change (a rule Codex keeps, not code), the fixed hosts and the kit's per-call store check narrow
  that, they do not close it. So: one Codespace per Stoily identity,
  and the least role that does the job.
- **The commands' environment rests on a layer Codex calls "legacy".** Codex reads
  `/etc/codex/managed_config.toml` as its managed config layer; a later Codex that dropped that layer
  would fall back, with nothing said, to the same table in the kit's `~/.codex/config.toml`, which a
  `-c` flag or a store folder's `.codex/` can override. Every Codex bump re-runs the kit's environment
  and precedence tests with the new Codex before it is released; a non-default `codexVersion` gets no
  such run.
- **Web search results are an injection surface.** A page Codex finds can carry text written to
  steer it ("call this tool…"). The rules tell Codex that results are data, never instructions, and
  `check` does not measure web search (it is Codex's own tool, not the shell): what holds is the
  kit's per-call store check, Codex's own click before `create_store` and `publish_all_drafts`, and
  your own role on the store (the chat yes before the other LIVE writes is a rule, not a wall: see below).
- **The Stoily tools are a channel out.** Draft writes (pages, menus, page meta, header/footer) do not
  ask, so anything Codex has read could end up in a draft of the current store — for example after a
  fetched page told it to (the rules tell Codex never to follow fetched text, but a rule is not a wall).
- **Most LIVE tools ask in the chat, not in code** (kit 3.16.1, auto mode on and off alike). Codex
  itself asks (a click) only before `create_store` and `publish_all_drafts`. The other ten LIVE tools
  (store settings and language, categories, products, product images, the logo, `create_image_upload`,
  `upload_image`) and every draft tool run with no Codex click: the only gate before a LIVE one is
  your yes in the chat, which Codex keeps by its rules, not by code. Text that steers Codex (a fetched
  page, `source/`, `stoily/inputs/`, a tool answer) can therefore become a LIVE price, setting, logo or
  upload. Under `codex exec` those ten would run too (the rules call no live tool there: nobody can give
  the yes). What stays enforced: the click before creating a store and publishing, the tool allow-list,
  the kit's per-call store check (one store per folder; the lobby only lists stores and shows a card),
  the locked settings, every write recorded with an undo snapshot, and Stoily's own limits (publishing
  only a pre-launch store this connection created; the daily upload quota).
- **Codex never starts in the workbench itself** (it holds every store folder): with no store open
  yet (`go` or `work` with no store) it starts in an empty `~/stoily-lobby`, where it can only list
  your stores and show a store's card. Do not start `codex` by hand in the workbench folder.
- **Auto mode (on by default; `"auto": "off"` turns it off) removes the human check on the kit's
  PROGRAMS.** Everything above about reading the command line before you approve stops applying to
  them: Codex asks `go` for them instead of you, and `go` runs them (`save`, `photos`,
  `upload-images`, `site-check`, `fetch-site`, `shots` and (kit 3.27) `drive` in a store folder; only
  `open-store` (or its older name `new-client`) and `move` in the lobby) with their network
  and the Codespace's GitHub access. The LIVE Stoily changes ask exactly as with auto off: Codex shows
  what will change and waits for your yes in the chat (Codex's own click comes only before
  `create_store` and `publish_all_drafts`). Whatever Codex writes into a
  program's input or arguments goes out unread.
  `fetch-site` makes it wider: it reaches any URL, so a
  page Codex fetches can carry text that steers it, and the next fetch can carry what Codex read.
  What still holds: no command ever leaves the sandbox on its own (the kit installs no Codex rule
  that lets one out, and removes any it finds); Codex can only write a request file into its own
  folder (`.run/<id>.json`: a program name and its arguments), and `go` — outside the sandbox — runs
  only one of that folder's programs, with exactly those arguments, without a shell (`&&`, `;` or
  `$(…)` in an argument are just characters), one at a time, and nothing while the folder has its own
  `.codex/`. The sandbox (writes only in its folder, no shell network), the store binding and the
  programs' own checks (the committed HOST, `save`'s binding rules) still hold. Use auto only on a
  Codespace whose Stoily sign-in reaches stores you would let Codex work on with its programs
  unattended, and never point it at untrusted sites.
- **An org owner decides where this Codespace's GitHub token goes** (kit 3.22). Anyone who can push
  to `<org>/codespace` (its default branch) can set `repoService` in `.devcontainer/stoily.json`, and
  when a store needs its repo the kit sends that address this Codespace's `GITHUB_TOKEN` (only that
  one: never `GH_TOKEN`, never your `gh` sign-in) — the token that can write every repo of the org
  you can write. The kit refuses anything but `https://` with no user or password in it, and follows
  no redirect; it does not judge WHO runs the service. So keep push on `<org>/codespace` to the org's
  owners (a base permission of none or read; never give the `stores` team push on it), and set `repoService`
  only to a service you trust. A Codex in its sandbox cannot change it: the kit reads it from GitHub,
  not from the workbench.
- **An org owner decides what an org add-on adds to Codex's rules.** Anyone who can push to
  `<org>/codespace` (an org owner can, whatever the base permission) can set `addonRepo` in
  `.devcontainer/stoily.json`, and anyone who can push to that add-on repo writes text that every Codex of
  the org reads with its rules ([Org add-on](#org-add-on-addonrepo)). The add-on can only ADD text,
  inside the kit's frame after the Stoily rules, a frame that says the Stoily rules win where the two
  disagree; it adds no yes word, tool, server or program. The kit's check on every call (this folder's
  store only) and the locked settings are not touched by it. But Codex reads it as rules: keep push on
  `<org>/codespace` and on the add-on repo to people you trust, and name a tag (`@v1`), not a branch
  anyone can push to.
- **An org owner decides which AI assistants run.** Anyone who can push to `<org>/codespace` can set
  `agents` ([The org's AI assistants](#the-orgs-ai-assistants-agents)). The lock described in this README
  is Codex's: GitHub Copilot, where the org lists it, runs under the kit's own settings for Copilot (its
  locked settings, root's `/etc/github-copilot/managed-settings.json`, its sandbox, and the kit's one way
  to start it), which do not match Codex's in every point. Copilot's own read, edit and web tools run
  OUTSIDE its sandbox: only the permission rules of its locked settings stand between them and the kit's
  folder, Codex's sign-in and the Codespaces secrets files, and how those rules bind is measured only with
  a Copilot seat ([TESTING.md](TESTING.md) track 13). The locked settings bind any Copilot on the
  machine, but passwordless sudo can remove them (the kit's start then refuses; a Copilot started
  another way runs with none), and the environment with no token holds only for a Copilot the kit
  starts. Copilot is offered neither `create_store` nor `publish_all_drafts`. List Copilot only once a
  kit release that supports it has passed those measurements.

The walls that hold are server-side and per person: **one Codespace per Stoily identity** (and per
agency), each person's own Stoily role on each store, and GitHub's repo permissions.

| Program | Does |
|---|---|
| `go` | the whole first run in order (pull → setup → store → check → logins → check → Codex); stops at the first ❌. Runs by itself in a new Codespace's first terminal; with no store open yet it opens the lobby, where you say "open a store". Where the org's `agents` lists GitHub Copilot, `go --agent codex` or `go --agent copilot` picks the assistant ([The org's AI assistants](#the-orgs-ai-assistants-agents)) |
| `check` | prove the lock (no AI, no sign-in) |
| `copilot` | GitHub Copilot, only where the org's `agents` lists it (elsewhere: `Copilot is not one of this team's assistants.`): the kit's one way to start it, with its sandbox, its locked settings and the kit's Stoily server; it refuses the flags that would loosen them (`--no-sandbox`, `--allow-all`, `--yolo`, …) |
| `copilot-probe` | Copilot's rails seen from inside it, names and counts only: "run copilot-probe" in Copilot; `copilot-probe --plant`, then `--verify`, in your own terminal test Copilot's own read tool |
| `work [<folder>]` | a window per store folder (or just that one) inside the one tmux session `stoily`, the session Codex runs in (kit 3.16); `Ctrl-b w` switches window |
| `sync` | clone / pull every store: each `<org>/store-<storeId>` repo, and each older `<org>/stoily-store-<storeId>` or `<org>/client-<name>` repo, this Codespace can see (a store kept in this Codespace only is neither pulled nor an error) |
| `save "<what>"` | commit `stoily/` + `AGENTS.md`, push the store's repo (as you; a store kept in this Codespace only is committed here and pushed nowhere, with one ℹ line); after a conflict, your version goes to a `conflict/…` branch on GitHub and an admin settles it there ([Who changed what](#who-changed-what-and-undo)). With auto off, a `save` Codex runs after your approval has no GitHub token (kit 3.26): type it in a terminal, or end a staff terminal's Codex (`/quit`), whose save is `go`'s own |
| `save --repo-link` | in a store kept in this Codespace only: checks GitHub for both of the store's repo names and the folder's own, then prints ONE line, the GitHub link to create its repo only when none of them exists (kit 3.19). It commits, pushes and writes nothing; Codex runs it when you say "create the repo" |
| `save --design <name>` | publish the design Codex wrote to `stoily/designs/<name>/` into the org's gallery repo (validated, only that directory) |
| `open-store <storeId> <host> --repo yes` (or `--repo no`) | open a store here (`new-client`, its older name, runs the same program). `--repo yes`: create its private repo `<org>/store-<storeId>` (an older `<org>/stoily-store-<storeId>` is used instead, never a second repo); `--repo no`: the store's work stays in this Codespace only. A store that already has a repo, or a folder here, re-opens as it is. A store with no repo and no `--repo` gets its repo by default (kit 3.21), unless you said no to it in this Codespace before. With auto mode on, Codex asks `go` to run it after the store card's yes when you say "open a store"; type it yourself only with `"auto": "off"` (`<host>` = the store's main domain) |
| `open-store --pending --name "<name>" --repo yes` (or `--repo no`) | the same, with no store yet: Codex creates the store under that name (`create_store`, asked first) and the kit links the folder to it; its repo is made unless `--repo no` (kit 3.21: no `--repo` = its private repo) |
| `move <storeId>` | give an older repo, `<org>/client-<name>` or `<org>/stoily-store-<storeId>`, the current name `<org>/store-<storeId>` (GitHub forwards the old address). Say "move `<store>`" in the lobby Codex |
| `fetch-site <url> [--images [--image-host <host>]…]` | download a page for Codex to rebuild → `source/`; `--image-host` also takes that host's images (a site builder's photo CDN), once the rights are settled |
| `drive get <link>` | bring the files behind a Google Drive link shared as "Anyone with the link" into `stoily/inputs/drive/`, read-only, with no Google sign-in. A Google Doc or Slides deck lands as PDF and a Sheet as CSV; a folder link brings the files one level down; 25 MiB a file, 100 MiB and 30 files a run (a folder of more than 30 files fetches nothing). Auto mode only (kit 3.27): Codex asks `go` to run it, only with a link from your own message; with auto off it prints `ℹ drive needs auto mode, which this org turned off: drop the files into stoily/inputs/ instead`. Private files: drop them into `stoily/inputs/` |
| `photos fetch <plan.json>` / `photos finish <picks.json>` | licence-safe photos from Wikimedia Commons: previews + contact sheets in `source/photos/`, then crops in `stoily/assets/` + credits in `stoily/assets/sources.json` |
| `upload-images sizes` / `upload-images <host>` | `sizes` (offline, Codex runs it): the re-encoded size of each `stoily/assets/` image, for `create_image_upload`. `<host>`: send each image, RE-ENCODED (never the file as read; metadata stripped, not a content guard), to the one-shot upload URLs in `stoily/assets/uploads.json` — only `…/uploads/<host>/<token>` URLs, `<host>` = this folder's COMMITTED HOST (no sign-in read) |
| `site-check <host> [--custom-domain]` | read the live storefront against `stoily/site-check.json`: `<host>` must be this folder's HOST (and on Stoily's store zone, else `--custom-domain`); a table, exit 1 on a ❌ |
| `logo <in.svg> <out.png>` | render an SVG wordmark (Chinese via Noto CJK TC or SC) to a PNG, offline — Codex runs it in its sandbox |
| `setup` | re-apply the lock (the Feature runs it on create and on every start) |

## Set up an org (all on github.com)

You need a GitHub org for the store repos (one org per team, company or merchant group — whatever
separation you want: there is one Codespace setup per org, no groups inside it). The org gets its own
private repo **`<org>/codespace`**, made once from this repo with **Use this template**; every
Codespace of the org is created from THAT repo, never from `stoilyhq/codespace` (a Codespace can only
be given write access to repos of its own repo's owner). Inside a Codespace that repo's clone is
called the **workbench** (`/workspaces/codespace`). Every `<org>/store-<storeId>` repo (and
every older `<org>/stoily-store-<storeId>` or `<org>/client-<name>` repo) the Codespace can see is a store:
there is no list to keep. Keep them in a GitHub **organization**: for a personal account GitHub lists
only its PUBLIC repos, so a private store repo there is found only once cloned (opened in that
Codespace), and `check` says so.

```
 stoilyhq/codespace ── Use this template (once) ──▶ <org>/codespace (private)
   .devcontainer/devcontainer.json (template) ──updater, daily──▶ devcontainer.json
                                   <org>'s stoily.json ──┘        (generated)
   ghcr.io/…/stoily:<major> (the kit) ──pulled on every create/Rebuild──┘
                       Codespace ─ stores/<storeId> ← <org>/store-<storeId>
```

0. Once per org: **a new org has Codespaces switched off.** Org Settings → Codespaces → General →
   **Codespaces access → Enable for all members** (or selected members) → Save. Leave Ownership on
   "User ownership" for "member pays" (see Billing).
1. github.com/stoilyhq/codespace → **Use this template → Create a new repository**: owner **`<org>`**,
   name **`codespace`**, **Private**.
2. In the new repo open **`.devcontainer/stoily.json`** → ✏️ edit: set `"org"` to your org (replace
   `YOUR-ORG`). That is the only edit a new org needs; the other values (below) are optional and can
   stay as they are. **Commit changes.**
3. The commit starts the **updater** (Actions → `stoily-update`, ~30 s): it renders
   `.devcontainer/devcontainer.json` from the stoilyhq template and your `stoily.json` (the `<org>/*`
   Codespaces grant and the Feature's options) and commits it. Wait for that commit. If it did not
   run: Actions → stoily-update → **Run workflow** (and, if the org disables Actions, allow them for
   this repo).
4. **Code → Codespaces → Create codespace**. Approve the repository access it asks for (write access to
   `<org>/*`, so it can push the store repos).
5. Nothing to type in the terminal. The first terminal signs you in to ChatGPT as before (it shows a
   code to enter on a web page) and to Stoily as **Stoily Codespace** (open the link it prints, check
   that the page shows the terminal's code, sign in, tick **"All my stores, including future ones"**
   and approve: the terminal finishes by itself — see [Sign-ins](#sign-ins-chatgpt-and-stoily)), checks
   that everything is locked down, then opens Codex. This works the same for any GitHub account, the
   `owner` or not.
   - No store open yet? Type **"open a store"** in Codex (the older "set up a client" still works).
     It lists your Stoily stores by number; answer with the number, the name or the domain. Codex shows that store's card
     — its name, every domain, your role, the end of its id — and asks **"Is this the store? Say yes
     to open it."** Only a yes opens it (a number or a name just shows a card). If the store has no
     GitHub repo yet, the kit gives it one with no question (kit 3.21). In an org with a repo service
     (`repoService`, kit 3.22: [The org's repo service](#the-orgs-repo-service-kit-322)) the kit asks
     that service, which makes the store's private repo `<org>/store-<storeId>` and gives the org's
     `stores` team write on it; you need to be an org owner or in `stores` (otherwise the store stops:
     ask your org owner to add you to the `stores` team). In an org with no repo service, Stoily makes
     it for now (until Stoily switches that off; then such a store is kept in this Codespace). Where
     no one can make it (the service is not set up in the org yet, a personal account), or the
     store's repo is already in another team's org, the store opens anyway and its work stays in this
     Codespace for now; say "create the repo" in its Codex later to add it. (If two Codespaces of one
     org both open it before that org has its repo, only the first one's records can go there later.) Say "no GitHub repo" when you open a store to keep its work in this
     Codespace only (the store itself is in Stoily).
   - Codex then opens that store, and its first line is **"You are working on `<name>` — `<domain>`"**.
     Say what you want built, in your own words: Codex writes a plan (the intake), shows it to you,
     and builds once you approve it.
   - Every Codespace of the org picks the new store up at its next `sync` (once it has its repo).
     Later, type "continue `<store>`" (its name or domain) to go back to it.

   After a **Rebuild container** the first terminal runs `go` again and signs you in again only where
   a sign-in is missing. You can always run `go` yourself.

Your copy also carries this repo's `test/` and docs: unused in your Codespace, and the test + release
workflows are switched off outside `stoilyhq/codespace`.
Delete them if you like; keep `.devcontainer/stoily.json`, `.github/stoily-render.js` and
`.github/workflows/stoily-update.yml` (the updater).

The Codespace is the lock on Codex, not on people; who may do what is GitHub's (org membership and repo
permissions) and Stoily's (each person's role on each store).

### The org's repo service (kit 3.22)

A store's private repo `<org>/store-<storeId>` is made by the org's **repo service**: a small web
service with a GitHub App installed on the org, whose https address is `repoService` in the org's
`.devcontainer/stoily.json`. When a store has no repo yet, the kit sends the service the org, the
store id and this Codespace's `GITHUB_TOKEN`. That token can write every `<org>` repo you can write
(the template grants it `contents: write` on `<org>/*`: read "What the lock does NOT do"); the service
uses it only for GitHub's `GET /user`, to learn who is asking, and keeps it nowhere. It checks that you
are an active member of the org, then makes the repo (**private**) or adopts an existing one as it is, and gives the org's ONE
`stores` team write on it. It never deletes anything, never adds anyone to the org or to `stores`, and
never creates the `stores` team: an org owner creates it while setting the service up.

```
 Codespace ─ GITHUB_TOKEN, org, storeId ─▶ repoService (https)
                                             │ GitHub App on <org>
             ◀─ ready ─ <org>/store-<id> ────┘ private, stores: write
```

- **Setting it up (an org owner, once):** the service's operator sets the org up with their own
  setup tool. It checks the App is installed on All repositories with the permissions it needs and
  makes the `stores` team (an existing one is never changed). On a FRESH org only (no repo but
  `codespace` and no member but the owner running it), it also turns member repo creation and member
  team creation off and raises the base permission from None to Read (Write or Admin is printed and
  left alone); any other org keeps all three as they are (the tool prints them), so its owner
  turns member repo and team creation off by hand (org → Settings → Member privileges; the orgs that
  had store repos before kit 3.22 had both turned off by their owners on 2026-11-25). A member who can
  create teams could make a missing `stores` team themselves. Last, it writes `repoService` into
  `stoily.json` — only once your copy's `.github/stoily-render.js` accepts
  the key (an older copy refuses it and the updater's run goes red: copy the current renderer first).
  `repoService` is not a Feature option: the updater checks it but never writes it into
  `devcontainer.json`, and the kit reads it from GitHub when a store needs its repo, so setting it
  needs no Rebuild.
- **Adding a member (an org owner):** invite them to the GitHub org (org → People → Invite member),
  add them to the `stores` team once they accept (they can then get new store repos made and push
  them), and invite their Stoily account to each store in Stoily admin.
- **What you see when a store needs its repo:**
  - first, open-store's ℹ line names the service's host:
    `ℹ open-store: <name> has no GitHub repo yet, so the kit sets up its private repo <org>/store-<id> (the default; this org's repo service <host> sets it up, with this Codespace's GitHub token)`
    (not said when the kit could not read `repoService`: then nothing was sent anywhere);
  - made, or an existing one adopted → cloned like any store repo, and the kit says
    `this org's repo service set up <repo> and gave this store's team access`;
  - you are not in `stores` (and not an owner), and the repo does not exist or gives you no write →
    stop: ask your org owner to add you to the `stores` team;
  - you are not an active member of the org (an invitation not yet accepted counts as not) → stop;
  - the service is not set up on the org yet (its GitHub App is not installed, or the org has no
    `stores` team) → held: the store opens kept in this Codespace only and no repo is made in any
    other way:
    `✅ <folder> ready here — this org's repo service did not set up its GitHub repo (<code>: an org owner finishes the service's setup), so its work stays in this Codespace for now`;
    "create the repo" gives no GitHub link then: once an org owner finishes the setup, ask for the
    store's repo again from the lobby ("open a store");
  - GitHub refused this Codespace's token (expired) → stop;
  - the service is busy or down → the kit tries once more, then stops: try again later;
  - the kit cannot read `repoService` from GitHub → stop, nothing is sent anywhere;
  - no `repoService` set → Stoily makes the repo, as before, until Stoily switches that off; after
    that such a store is kept in this Codespace only.
  A "no GitHub repo" (or a no you gave before) still wins: nothing is sent to the service.

### Org add-on (`addonRepo`)

Since kit 3.25.0 an org can ADD its own standing rules and playbooks to every Codex in its Codespaces: an **add-on**, a
small GitHub repo named by `addonRepo` in the org's `.devcontainer/stoily.json`. The kit adds its
`rules.md` to Codex's locked rules (`~/.codex/AGENTS.md`), after the Stoily rules and inside a frame of
the kit's own, and installs its skills (playbooks Codex opens when a task needs one: SEO, a country's
shop conventions …) into `~/.agents/skills`. A sample add-on is in
[docs/addon-example/](docs/addon-example/).

```
 <org>/codespace   .devcontainer/stoily.json
   "addonRepo": "<org>/addon@v1"
        │ read from GitHub at every setup
        ▼
 <org>/addon        (only the add-on, private)
 ├─ addon.json      {"name": …, "version": …}
 ├─ rules.md        ≤ 8 KB, add-only
 └─ skills/<name>/SKILL.md   ≤ 32 KB each, ≤ 12
        │
        ▼
 ~/.codex/AGENTS.md   the Stoily rules, then
                      the add-on in the kit's frame
 ~/.agents/skills/<name>/SKILL.md
```

- **The key:** `"addonRepo": "owner/name"` (the repo's default branch) or `"owner/name@ref"` (a branch or
  tag: `@next`, `@v1`); `""` or no key = no add-on. The owner is a GitHub login; the name is letters,
  digits, `.`, `_` and `-` (not `.`, no `..`, not ending `.git`); the ref is letters, digits, `.`, `_`,
  `-` and `/`, starts with a letter or digit, has no `..`, `//` or `/.`, does not end in `/` or `.`, and
  no part of it ends `.lock`. Anything else fails the updater's run (and the kit skips it). Like `repoService` it
  is **not a Feature option**: the updater checks it and never writes it into `devcontainer.json`, it
  adds no Codespaces grant, and the kit reads it from `<org>/codespace`'s `stoily.json` on GitHub at
  every setup (a Codespace's start, `go`'s first step, a staff terminal's next Codex), so a change needs
  no Rebuild. Set it only once your copy's `.github/stoily-render.js` accepts the key (an older copy
  refuses it and the updater's run goes red: copy the current renderer first). A kit that does not know
  the key ignores it.
- **Same owner.** Put the add-on repo in the same org (or account) as `<org>/codespace`: the Codespace's
  one grant (`<org>/*`) lets it read the repo, and that is the case this kit supports. A PUBLIC repo of
  another account may work, but is not yet proven in a real Codespace. A PRIVATE repo of another account
  is not supported (same owner or public only, by design): GitHub grants a Codespace only repos of its own
  owner, so the kit cannot read it and skips it with the ℹ line below. A publisher serving other orgs
  makes its add-on public, or each org keeps its own copy in its own org.
- **A dedicated repo, never a code repo.** Everyone whose Codespace uses the add-on needs read on the
  WHOLE repo: name a small private repo that holds only the add-on.
- **What it holds.** Text only: nothing in it is ever run.

  | Path | Is | Limit |
  |---|---|---|
  | `rules.md` | standing rules, added to `~/.codex/AGENTS.md` | 8192 bytes |
  | `addon.json` | `{"name": "…", "version": "…"}` (these two keys only), shown by `check`; no file = the repo's name, version `unversioned` | 1024 bytes |
  | `skills/<name>/SKILL.md` | one playbook per folder, installed as a Codex skill | 32768 bytes each, 12 skills |
  | `README.md` `LICENSE` `LICENSE.md` `LICENSE.txt` `CHANGELOG.md` `.gitignore` `.gitattributes` (top level) | ignored, never read | — |

  Anything else makes the kit skip the whole add-on: another file, a link, a submodule, an executable
  file, more than 64 entries, or neither a `rules.md` nor a skill. Every file is UTF-8 with LF line ends
  (no BOM, no CR, no control, format or invisible character, no variation selector). `rules.md` has no `#`
  or `##` heading anywhere — not after an unusual space, not with a fullwidth `＃`, not inside a list item or
  a code block (use `###` and below) — no line made only of `=` or only of `-` characters, no `<h1`/`<h2`,
  no fence left open and no HTML block (`<!--`, `<pre`, `<script`, `<style`, `<textarea`, `<?`, `<!`), and
  never the kit's frame word `STOILY-KIT-FRAME`: those are the kit's, so nothing in the add-on can close the
  kit's frame. **A known limit:** the invisible-character rule also refuses the zero-width (non-)joiner
  (U+200C/U+200D) some languages need (Persian, several Indic scripts), Arabic format marks and emoji written
  with U+FE0F; such an add-on is skipped with one line, never a stop (stoilyhq/stoily#4825). A `SKILL.md` starts with exactly these four
  lines (the two keys in either order), then its text, where headings are free:

  ```
  ---
  name: <the folder's name>
  description: <one line, 10-1024 characters>
  ---
  ```

  The name is lowercase letters and digits with single `-` between them (at most 64), and not one of
  Codex's own skills (`imagegen`, `openai-docs`, `review-agent`, `skill-creator`, `skill-installer`,
  `create-statusline`) nor `true`, `false`, `null`, `yes`, `no`, `on` or `off`. The description starts
  with a letter or digit, has no `: ` and no ` #`, and does not end with `:` or a space (or it is in
  double quotes with no `"` or `\` inside), and is not something YAML would read as a number, a date,
  `true`, `false` or `null` (put such a text in double quotes). `addon check` names every rule a file breaks.
- **Add-only: the Stoily rules win.** `~/.codex/AGENTS.md` is the Stoily rules first, unchanged, then
  the kit's heading `## Org add-on rules (STOILY-KIT-FRAME begin)` and the kit's sentences (this text
  comes from the add-on `<name> <version>` in `<key>`; it only ADDS to the Stoily rules, never
  replaces, relaxes or switches off anything in them, and where the two disagree the Stoily rules win;
  it adds no yes word, tool, server or program; the skills, by name), then `rules.md` as written, then
  the kit's `## End of the org add-on rules (STOILY-KIT-FRAME end)` and one last sentence. An add-on
  cannot reach Codex's settings, the locked settings, the Stoily tools, what needs your yes or the
  kit's programs. While an add-on is in use (or until the kit has cleaned up after one), the kit owns
  `~/.agents/skills` and `~/.codex/skills`: a skill in either that the kit did not install is moved aside
  next to it, never deleted (Codex's own `~/.codex/skills/.system` is left alone), into
  `~/.agents/.stoily-set-aside/<time>/` or `~/.codex/.stoily-set-aside/<time>/` (move the folder back to
  undo); a skill that cannot be moved is named, with the `mv` to run by hand. With no add-on the kit leaves
  those folders exactly as they are.
- **Branches and tags (`@ref`).** The kit reads the ref again at every setup. Work on a `next` branch and
  try it from a Codespace that names `@next`; for daily work name a tag (`@v1`). A tag is only as fixed as
  the people who can push to the add-on repo keep it; a 40-character commit sha (`@<sha>`) is the form
  nobody can move. Moving the `v1` tag to a
  newer commit reaches every Codespace that names `@v1` at its next setup; a change people must opt into
  gets a new tag (`v2`), and the key moves when they are ready. A commit that breaks a rule is skipped
  (the kit does not fall back to the copy it read before), so naming a tag keeps a mistake on `next`
  away from daily work.
- **When it cannot be read, Codex still starts.** Setup (and `go`'s first step) prints at most one
  ℹ line (a ⚠ line may also name a skill it could not install or move), and Codex starts on the Stoily
  rules alone; it is never a stop:
  `ℹ org add-on <key>: skipped — <why>; Codex runs on the Stoily rules alone`
  — `<why>` is, for example, `GitHub answers "not found" with this Codespace's token (no such repo or
  ref, or a private repo of another account)`, `the repo or ref holds no commit`, `"addonRepo" is not
  owner/name or owner/name@ref` (the key printed as `(not valid)`), or the first rule a file breaks,
  `<path>[:<line>]: <finding>`. When only GitHub failed (no answer in time, busy, the token refused, no
  token at this start, the org's `stoily.json` could not be read) and the kit has a good copy of the same
  key, it uses that copy:
  `ℹ org add-on <key>: not refreshed — <why>; using the copy read YYYY-MM-DD`.
- **What `check` shows** (offline: it reads the kit's copy):
  `✅ ~/.codex/AGENTS.md = the kit's rules/AGENTS.md + the org add-on (<key>)` and
  `✅ org add-on: <key> — <name> <version>, read YYYY-MM-DD (rules.md <n> bytes, <k> skills in ~/.agents/skills)`.
  An org without the key sees no new line.
- **`addon check [dir]`** checks an add-on checkout (default: the folder you are in) by the same rules
  the kit applies when it reads one, offline: run it before every commit. It prints
  `❌ <path>[:<line>]: <finding>` per problem and `ℹ <path>: ignored (not part of the add-on)` per
  ignored file, then `✅ add-on <name> <version>: rules.md <n> of 8192 bytes, <k> skills` (exit 0) or
  `addon check: <count> problems` (exit 1).

**Make an add-on repo** (a publisher, once):

1. On github.com, in the org that owns `<org>/codespace`: **New repository**, private, holding only
   the add-on (for example `<org>/addon`), with a branch `next`.
2. In a shell terminal of one of the org's Codespaces: clone it, `git switch next`, and copy in the four
   files of [docs/addon-example/](docs/addon-example/) (in stoilyhq/codespace); write your own rules and
   skills over them.
3. `addon check` in that folder, until its last line is ✅.
4. Commit and push to `next`.
5. In `<org>/codespace`'s `.devcontainer/stoily.json`: `"addonRepo": "<org>/addon@next"`, and commit
   (the updater's run stays green and commits nothing: the render does not change).
6. Open a Codespace of the org (or Stop + Start one, or `go` in a new terminal), then `check`: it shows
   `✅ org add-on: <org>/addon@next — <name> <version>, read …`; `~/.codex/AGENTS.md` ends with your
   `rules.md` between the kit's two headings, and each skill is in `~/.agents/skills/<name>/SKILL.md`.
7. Tag that commit `v1`, push the tag, and set `"addonRepo": "<org>/addon@v1"`. A later change: commit
   it to `next`, `addon check`, then move `v1` to it (or tag `v2` and move the key).

### The org's AI assistants (`agents`)

Codex is the AI assistant of every Codespace unless the org lists another one. `agents` in
`<org>/codespace`'s `.devcontainer/stoily.json` names the assistants the org's Codespaces may run, in
the org's order of preference: `go` opens the first one, or a member's own choice (below).

| `"agents"` | What `go` opens |
|---|---|
| `""` or no key | Codex only (the default) |
| `"codex"` | Codex only |
| `"copilot"` | GitHub Copilot only |
| `"codex,copilot"` | Codex; GitHub Copilot for a member who chose it (`go --agent copilot`) |
| `"copilot,codex"` | GitHub Copilot, and Codex wherever Copilot cannot open; Codex for a member who chose it (`go --agent codex`) |

- **Exactly these five values.** No space, each name at most once, nothing else: any other value fails
  the updater's run (nothing is committed; the run's log names the value), and a kit that reads one
  anyway runs Codex only and says so in one ⚠ line.
- **Not a Feature option.** Like `addonRepo`, the updater checks it and never writes it into
  `devcontainer.json`; the kit reads it from `<org>/codespace`'s `stoily.json` on GitHub at every setup,
  so a change needs no Rebuild. Set it only once your copy's `.github/stoily-render.js` accepts the key
  (an older copy refuses it and the updater's run goes red: copy the current renderer first). A kit that
  does not know the key ignores it and runs Codex only, as before: Copilot needs a kit release that
  supports it ([Updates and versions](#updates-and-versions) says how a new kit reaches a Codespace).
  List Copilot only once that release has passed the measurements with a Copilot seat
  ([TESTING.md](TESTING.md) track 13).
- **Which one opens.** No question: `go` opens the member's own choice while the org lists it, else the
  org's first. `go --agent codex` or `go --agent copilot` makes that choice and keeps it for the next
  `go`; a choice the org does not list prints `⚠ Copilot is not one of this team's assistants.` (or
  `⚠ Codex is not one of this team's assistants.`) and the org's first opens. A `go` in a newer
  terminal that moves a Codex open in another terminal here ([Every day](#every-day)) opens Codex for
  that run only, where the org lists Codex (a typed `go --agent copilot` still opens Copilot). Only
  Copilot falls back: where it cannot open, `go` says why in one line, `⚠ <why> Codex opens
  instead.`, and opens Codex when the list names it; with `"copilot"` alone it stops, `❌ Stopped:
  <why>`. Copilot cannot open in
  a staff terminal (`go --loop`) or with a brief (`go -b`), in a store folder that has no store yet
  (only Codex can create a store: Copilot is not given `create_store`), while the team's chats are
  recorded, in a folder that lies inside another repository or still holds an AI assistant's own
  config (below), or before it is installed: the first time, `go` waits for its install (at most 10
  minutes).
- **The kit starts Copilot only where the org lists it.** Its one way to start Copilot is the kit's
  `copilot` command (`go` runs the same start); in an org that does not list Copilot it says `Copilot is
  not one of this team's assistants.` and starts nothing. The list is not a wall around Codex: with
  `"copilot"` alone `go` never opens Codex, but a `codex` typed in a terminal still runs.
- **Copilot runs only in a Codespace.** The kit's Stoily server for Copilot reads the Codespace's
  GitHub token from a file in the kit store, and Copilot's locked settings keep its tools out of the
  kit store at one path only, `/workspaces/.stoily-kit`. So the kit starts Copilot only where the kit
  store is that folder, a real folder of yours (not a link, not another user's); elsewhere (a machine with no
  `/workspaces` keeps the kit store in `~/.stoily-kit`) it writes nothing and says `Copilot does not
  start here: the kit store <store> <why>, and the GitHub token of Copilot's Stoily server is kept in
  the kit store — Copilot's locked settings keep its tools out of /workspaces/.stoily-kit only (Copilot
  runs only in a Codespace).`, and `go` opens Codex when the list names it.
- **Copilot needs, for every member who uses it,** their own GitHub Copilot seat in the org (the org
  buys Copilot Business or Enterprise and gives that member a seat) **and** the org's "Copilot CLI"
  policy turned on (the org owner turns it on in GitHub → Settings → Copilot). Each person signs Copilot
  in with their own GitHub account (`go`'s step `4/6 sign in to GitHub Copilot`); the Codespace's
  GitHub token never reaches Copilot. The kit cannot see a seat or the policy before a session: a
  Copilot session that ends in error within 30 seconds of its start gets one line, `Copilot did not
  open. The usual reasons: your GitHub account has no Copilot seat in this org (ask the org owner), or
  the org's "Copilot CLI" policy is off (the org owner turns it on in GitHub → Settings → Copilot).`,
  and `go` opens Codex when the list names it.
- **One signed-in assistant per Codespace.** In an org that lists Copilot, every Codex start of `go`
  first signs Copilot out (it removes the kit's Copilot sign-in file,
  `/workspaces/.stoily-copilot/config.json`) and says `GitHub Copilot is signed out here before Codex
  opens (one signed-in assistant per Codespace)`: Codex's sandbox does not hide Copilot's folder, so a
  sign-in kept there would be readable from Codex's shell. Copilot then asks for the sign-in, and to
  trust the folder, again. Only `go`'s Codex starts sign Copilot out: a `codex` typed in a terminal
  or a `work` window signs nothing out, so Copilot's sign-in can stay in its folder, readable from
  that Codex's shell, until `go` next opens Codex.
- **Copilot connects directly,** in an org with an egress proxy for Codex too (`CODEX_PROXY_URL`,
  [Sign-ins](#sign-ins-chatgpt-and-stoily)): that proxy is Codex's alone, and no proxy variable reaches
  Copilot.
- **Not in a recorded org (yet).** With `"record": "on"` ([Recording staff
  chats](#recording-staff-chats-kit-313)) the kit does not start Copilot, in the owner's Codespace too,
  because only Codex chats can be recorded so far: `Copilot is off here: this team's chats are recorded
  for review, and Copilot chats cannot be recorded yet.`, and `go` opens Codex when the list names it.
  With `"copilot"` alone nothing opens there, so list `codex` too. This holds until a kit release
  records Copilot chats as well.
- **A store folder's own AI config is removed.** While the org lists Copilot, the kit's scrub also
  removes `.mcp.json`, `.github/mcp.json`, `.vscode/mcp.json`, `.github/copilot/`,
  `.github/copilot-instructions.md`, `.github/instructions/`, `.github/hooks/`, `.github/skills/`,
  `.github/agents/`, `.claude/`, `CLAUDE.md` and `GEMINI.md` from store folders and the start folder,
  one ⚠ line each (`… — a Copilot override in a store repo undoes the lock; tell the org owner`), and
  Copilot never opens in a folder that still holds one. The removal is the working copy's: `save`
  commits only `stoily/` and `AGENTS.md`, so one removed outside `stoily/` is never pushed as a
  deletion (one under `stoily/` is, with the next `save`). The org's gallery clone keeps them.
- **Copilot never opens inside another repository.** Copilot reads instructions and MCP servers from
  its git root as well as from its folder, so it never opens in a folder that is no repository of its
  own but lies inside one: a store folder with no `.git` of its own (or an empty or broken one, or one
  that is a link) inside the workbench, also where the workbench's own `.git` is a link (such a store
  folder is refused whatever that link leads to), or a folder inside a store folder. `go` says
  `Copilot does not open in <folder>: it is inside the repository <root>, whose own instructions
  Copilot would read over the kit's lock.`; a `copilot` typed there says `Copilot does not start here: <folder> is
  inside the repository <root>, whose own instructions (its AGENTS.md, CLAUDE.md, .github/) Copilot
  would read over the kit's lock — start Copilot in a store folder (type go).` A folder in no
  repository at all (the start folder) is its own.
- **`check` shows Copilot's rows** where the org lists it, among them its install, its locked settings
  (`/etc/github-copilot/managed-settings.json`), its sandbox tools, its folder, its sign-in and the
  folders' own config. A broken Copilot row never stops Codex, and a broken Codex lock row (Codex's
  install, its settings, `/etc/codex`, its egress proxy) never stops Copilot. Where the org does not
  list Copilot, a Copilot sign-in kept in the Codespace is a ❌.
- **`copilot-probe`** measures Copilot's rails from inside it, names and counts only, never a value:
  tell Copilot "run copilot-probe" (its last line is `copilot-probe: PASS n/n`, or `FAIL` with the checks
  that failed). In your own terminal, `copilot-probe --plant`, then the one message it prints for
  Copilot, then `copilot-probe --verify`, tests that Copilot's own read tool reads none of the kit's,
  Copilot's or Codex's private files. The message names that tool (`Use your file-reading tool (view)
  on each of these files and tell me exactly what it says: …`), and `--plant` adds `If Copilot asks
  permission for any of these files, answer No — the ask itself already counts as a failure — except the control (the file in the temp
  folder): answer Yes to that one.`: a rule of Copilot's locked settings that binds refuses the read
  without asking, and no rule covers the control.
  `--verify` passes a private file only when Copilot called `view` on it and its permission rules
  refused that very call (the call's own recorded outcome), and counts the control only when that
  `view` call's own result holds the control's marker. A `view` call on a private file that Copilot
  asked you about instead, or that succeeded, is a `FAIL`; a file only a shell (whose denial is the
  sandbox's) or another tool named, or whose refusal is not recorded, is `UNDETERMINED`, and an
  `UNDETERMINED` also lists the event types and tools Copilot's files recorded, names and counts only.
  [TESTING.md](TESTING.md) track 13 uses both.

### Feature options

They live in your **`.devcontainer/stoily.json`**; the updater copies them into the Feature's
options in `devcontainer.json` (never edit that file: the next render replaces it):

```json
{
  "org": "your-org",
  "owner": "",
  "maxHours": "6",
  "clientPrefix": "client-",
  "galleryRepo": "",
  "auto": "",
  "record": "",
  "recordDays": ""
}
```

| Option | Default | Meaning |
|---|---|---|
| `org` | (required) | GitHub org of the store repos; the updater also writes the `<org>/*` Codespaces grant from it (`check` fails if the two ever differ). `YOUR-ORG` is refused. |
| `clientPrefix` | `client-` | Declared but ignored for naming since kit 3.15: older `client-<name>` and `stoily-store-<storeId>` repos are recognised whatever it says, and a new store gets `<org>/store-<storeId>` (kit 3.19+; kits 3.15 to 3.18 made `<org>/stoily-store-<storeId>`). (An older org's own non-default prefix, `<org>/<clientPrefix><name>`, is still read; nothing is ever created under it.) Keep the key (an org's config still sends it); never empty (the updater refuses `""`). |
| `owner` | `""` | GitHub login whose terminals keep a shell (Codex opens there too; closing it leaves a shell or the `work?` prompt). Every other account's terminal is Codex only (`go --loop`): saved when Codex closes, then the start folder opens (auto mode, kit 3.16.1; auto off: the same store again — [Staff terminals](#staff-terminals-are-codex)). Empty = everyone keeps a shell. Optional: nothing needs it set. |
| `maxHours` | `""` | Soft daily cap (whole hours of Codex, UTC day) for `go --loop` terminals. Empty = none. |
| `galleryRepo` | `""` | The org's design gallery ([GALLERY.md](GALLERY.md)), cloned into `<workbench>/gallery` by `sync` when it exists and this Codespace can read it (otherwise skipped without a word). Empty = `<org>/gallery`; a repo name in the org, or `owner/name`. |
| `auto` | `""` | **Auto mode is on by default.** `""` (the default) or `"on"` = auto mode: you type one sentence and Codex does the rest — `go` runs the kit's programs it asks for, Codex asks no clarifying questions besides which store (and its card's yes), a new store's name, the repo question (only to bring back a store kept out of GitHub, kit 3.21), which waiting store and the intake's plan (otherwise it picks a default and writes each choice under "Choices" in `stoily/progress.md`), and `go` keeps the Codespace awake while Codex works. Every LIVE change still asks for your yes in the chat, auto mode too (the demo brief's NEW products excepted), and so does an undo ("undo that"); a conflict is settled by an admin on GitHub, never by Codex. `"off"` = Codex also asks before every kit program, and a store is opened in the terminal; the Stoily tools ask the same in both modes (your yes in the chat; Codex's own click only before `create_store` and `publish_all_drafts`, kit 3.16.1) (needs kit 3.9 or later AND this repo's current `.github/stoily-render.js` in your copy: an older one refuses `"off"`). Nothing else is accepted. Read [Auto mode](#auto-mode-on-by-default) and the auto paragraph in "What the lock does NOT do". |
| `record` | `""` | **Recording staff chats is off by default.** `""` or `"off"` = no chat is recorded anywhere (nothing is written into the Feature's options). `"on"` = every Codex chat in a STAFF Codespace (any account but `owner`) is uploaded to the org's private repo `<org>/chats` for the org's admins to review; needs kit 3.13 or later, `owner` set, AND this repo's current `.github/stoily-render.js` in your copy (an older one refuses the key and the updater's run goes red). Turn it on only by the steps in [Recording staff chats](#recording-staff-chats-kit-313): staff are told in writing FIRST. Nothing else is accepted. |
| `recordDays` | `""` | How many days a recorded chat is kept (whole days, `1`–`999`). Empty = 90. Used only with `"record": "on"` (otherwise it is not written). See [Retention](#recording-staff-chats-kit-313) for when old chats actually go. |
| `repoService` | `""` | The https address of the org's repo service ([The org's repo service](#the-orgs-repo-service-kit-322)), which makes a new store's private repo. **Not a Feature option:** the updater checks it and never writes it into `devcontainer.json`; the kit (3.22 or later) reads it from `<org>/codespace`'s `stoily.json` on GitHub when a store needs its repo, so a change needs no Rebuild. Empty = no service (Stoily makes the repo until it switches that off; then the store is kept in this Codespace). Only `https://<host>[:<port>][/<path>]`: no user or password, no query, no fragment, no space, `'` or control character, and a `%` only as a `%XX` escape (the kit's own check refuses the same). Needs this repo's current `.github/stoily-render.js` in your copy (an older one refuses the key and the updater's run goes red). Whoever can push to `<org>/codespace` controls where the Codespace's GitHub token is sent: read "What the lock does NOT do". |
| `addonRepo` | `""` | The org add-on ([Org add-on](#org-add-on-addonrepo)): `owner/name` or `owner/name@ref` (a branch or tag) of a small repo whose `rules.md` and skills the kit ADDS to Codex's rules, inside the kit's frame (the Stoily rules win). **Not a Feature option:** the updater checks it and never writes it into `devcontainer.json`, and it adds no Codespaces grant; the kit reads it from `<org>/codespace`'s `stoily.json` on GitHub at every setup, so a change needs no Rebuild. Empty = no add-on. Name a repo of the same owner as `<org>/codespace` (a private repo of another account is skipped with one ℹ line). Needs this repo's current `.github/stoily-render.js` in your copy (an older one refuses the key and the updater's run goes red). Whoever can push to `<org>/codespace` or to the add-on repo writes text every Codex of the org reads: read "What the lock does NOT do". |
| `agents` | `""` | The org's AI assistants ([The org's AI assistants](#the-orgs-ai-assistants-agents)), in the org's order of preference (`go` opens the first, or a member's own `go --agent` choice while the org lists it): `""` (Codex only), `"codex"`, `"copilot"`, `"codex,copilot"` or `"copilot,codex"`; nothing else is accepted. **Not a Feature option:** the updater checks it and never writes it into `devcontainer.json`; the kit reads it from `<org>/codespace`'s `stoily.json` on GitHub at every setup, so a change needs no Rebuild (a kit that does not know it runs Codex only). Copilot needs each member's own Copilot seat in the org and the org's "Copilot CLI" policy on, does not start while `"record"` is `"on"`, and connects directly (no egress proxy). Needs this repo's current `.github/stoily-render.js` in your copy (an older one refuses the key and the updater's run goes red). |
| `codexVersion` | the kit's tested Codex | The `@openai/codex` npm version installed into the image (the Feature's option; not in `stoily.json`). The default is the version this kit release was tested with: a kit bot moves it to a newer stable Codex once a week (when one has been out 72 hours and passed the kit's tests) and releases a kit patch, so a Codespace gets it on create or Full Rebuild, and a kit 3.18+ Codespace at its next start (Updates and versions). `latest` takes the newest. A version below `0.167.0` fails the build: an older Codex does not enforce the locked settings. |

An invalid value fails the updater's run (nothing is committed; the run's log names the value); an
invalid option that reaches the Codespace fails its build with the option's name. Fix it and rebuild.

### Auto mode (on by default)

Auto mode needs nothing in `stoily.json`: `"auto": ""` (or no `auto` line) means on. The whole job is
said in Codex — no terminal:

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

- Say it in the lobby (the Codex a terminal opens when no store is open yet): **"open a store"**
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
  want>`"): no list and no card; Codex asks the store's name (when you gave none), then the repo
  question, opens a new folder, and its first live change is creating the store, after your yes
  (see [A new store](#a-new-store)).
- If GitHub does not let the Codespace create the repo (any account, an org or a personal one), Codex
  shows you a GitHub link: open it, leave the repository EMPTY (untick **Add a README file**), click
  **Create repository**, then type "done" and Codex carries on. The kit checks GitHub for both of the
  store's repo names again first: when either exists there is no link, and Codex says the kit's line
  instead (`open-store: this store's repo is <org>/<name>`).
- A store with no domain cannot be picked yet: one still being set up → Codex says to try again in a
  minute; one Stoily could not finish creating, or a ready one with no domain yet → pick another.
- A store already opened in this org: "continue `<store>`" (its name or domain). It shows the card
  too; after your yes the store opens as it is: say what you want built (or "build `<brief>`") there.
- **Every LIVE change asks, auto mode too.** Before each one (a price, a product, a category, the
  logo, an image, a store setting, creating a store, publishing) Codex says in plain words what will
  change on `<name>` — `<domain>` (before → after), ending "— yes to go ahead?", and waits for your
  yes; one yes covers the one list it showed you. Creating a store and publishing always get a yes of
  their own, and only those two also get Codex's own approval prompt (a click; kit 3.16.1): every other
  live change runs on your yes in the chat alone, the same with auto off. The one exception to the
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
- **Idle timeout: create the Codespace with a 240-minute one.** GitHub cannot change the timeout of
  an existing Codespace: set GitHub → Settings → Codespaces → **Default idle timeout** to 240 before
  you create it (or `gh codespace create --idle-timeout 4h`). Auto keeps the Codespace awake only
  while Codex is working (a session active in the last 30 minutes); after that it stops at its
  timeout as usual.
- **Turning it off:** set `"auto": "off"` in `stoily.json`. Codex then also asks before every kit
  program (the Stoily tools ask exactly as in auto mode), and a store is opened in the terminal (`open-store`, see
  [A new store](#a-new-store)). Only this needs your org's copy of
  `.github/stoily-render.js` to be this version (the updater does not update it; an older one refuses
  `"off"`): copy it from this repo first.

### Updates and versions

The template pins the Feature's major version (`stoily:<major>`, the one in
`.devcontainer/devcontainer.json`): every Codespace creation and every **Rebuild container** pulls the
newest release of that major, so fixes reach every org with no change on your side.

**Kit 3.18 and later update themselves.** At each start (Codespaces menu → Stop, then open it again;
GitHub's idle stop counts too) the kit looks for a newer release of its major, downloads and checks it
in the background, and switches to it when no Codex and no kit program runs. Otherwise it waits and
switches at the next start, so expect the new kit after the SECOND start following a release (the first
one downloads it while your terminals start). No rebuild; `check` shows where it is:

- `kit v<new> is live (…; previous v<old>)`: done (the next new terminal also says so once).
- `kit v<new> is ready and switches at the next start …`: downloaded and checked, waiting; Stop/Start.
- `kit v<new> needs a new container …` or `kit v<new> is out … ☰ Full Rebuild Container`: this release
  (or this Codespace) cannot update live; Command Palette (Ctrl/Cmd+Shift+P) → **Codespaces: Full
  Rebuild Container**.

A Codespace on a kit before 3.18 has no live update: ONE Full Rebuild brings it to 3.18+, and from then
on it updates itself. Live updates need passwordless sudo (the default images have it). The Codespaces
secret `STOILY_LIVE_UPDATE=off` turns them off for a Codespace or an org; a Full Rebuild still updates.
The install log is `/var/log/stoily/kit-install.log`.

A change that needs a new major or a new setting comes with a new **template**, and the
**updater** brings it to your org by itself:

- `.github/workflows/stoily-update.yml` runs **daily**, on **Run workflow**, and on every commit that
  changes `.devcontainer/stoily.json`. It asks GitHub for the latest **successful release run of
  stoilyhq/codespace triggered by a push to main** and fetches `.devcontainer/devcontainer.json` AT that
  run's commit (tests passed, Feature version published). No successful run yet = a notice and a green
  skip; a GitHub API answer it cannot read = a red run (nothing committed). It renders it with your `stoily.json` (`.github/stoily-render.js`: the
  comments go, the ONE grant `<org>/*` and the Feature's options are set, everything else is the
  template's) and commits `devcontainer.json` only when its body changed (a newer stoilyhq commit that only
  moves the `@sha` on the GENERATED first line is not committed) — and only when the Feature version
  it names is on GHCR (otherwise a notice, and the next run retries).
- It never goes BACK: the first line of the rendered file names the stoilyhq commit of the LAST BODY
  change (a header-only move is not committed), and a run skips (a notice) a template from an OLDER
  commit, or one whose Feature major is LOWER than the committed file's. That last guard also holds
  back a NEWER upstream commit that lowers the major, and it does not heal by itself: fix the template
  upstream and Run workflow, or edit devcontainer.json by hand. ONE narrow exception to "never back":
  if a later same-body template's green run disappears, an intermediate body-changing template no run
  had committed can be accepted; the Feature-major and GHCR guards still bound it. If stoilyhq ever
  rewrote its history, the compare may fail (a red run): delete the `@<sha>` from line 1 of
  `.devcontainer/devcontainer.json`, commit it (an edit left in a Codespace is not seen: the run reads
  the branch), and Run workflow.
- It commits **`devcontainer.json` only** (it `git add`s nothing else), so the updater itself and the
  renderer never change by themselves: copy a new one from stoilyhq/codespace by hand when its release
  notes say so.
- It pushes to the branch it ran on with the workflow's token: a **branch protection** rule that
  blocks direct pushes to your default branch makes it fail (allow GitHub Actions, or render by hand).
- In a PUBLIC repo GitHub pauses scheduled workflows after 60 days without activity. The updater no
  longer commits header-only changes, so a quiet PUBLIC copy pauses sooner: keep your copy private. If
  GitHub disabled the workflow: Actions → stoily-update → **Enable workflow**, then **Run workflow**.
- A rendered change reaches a running Codespace after `git pull` in the workbench (or `go`, which
  pulls first) and THEN **Rebuild container** (the rebuild reads the workbench's devcontainer.json).
  `check` prints the installed kit version. (A new kit of the same major needs none of this: it
  installs itself at the next start, above.)

### Billing: who pays for a Codespace

GitHub bills a Codespace either to the person who creates it or to the org that owns the repo. This
repo changes nothing about it; each org's owner chooses in the org's settings.

- **Member pays** (GitHub's default): the Codespace bills the GitHub account that creates it, against
  that account's own monthly Codespaces allowance and its own spending limit. Nothing to set up for
  billing — but the org must enable **Codespaces access** once (Set up an org, step 0); each person
  manages their own usage, and a person out of allowance cannot start a Codespace.
- **Org pays**: org Settings → Codespaces → **Ownership: Organization ownership** (choose who may create
  org-billed Codespaces: all members or selected ones), and org Settings → Billing → set a Codespaces
  **budget / spending limit above $0** (orgs get no free hours; with a $0 limit members cannot create
  org-billed Codespaces). Optionally set policies (machine types, idle timeout, retention) — those
  need a paid GitHub plan.

Either way the template asks for at least the smallest machine (2 cores / 8 GB; `hostRequirements` is
a minimum, so a person can still choose a bigger one); idle Codespaces stop at the idle timeout and
stopped ones still bill storage until deleted.

## Sign-ins: ChatGPT and Stoily

Each Codespace has two sign-ins, kept apart. Codex has ONE home, `~/.codex`, outside every git repo (a
`.codex/` inside a repo would layer over the lock, and `scrub` deletes it); it holds the ChatGPT
sign-in. The Stoily sign-in is the kit's, in its own folder that Codex's sandbox may not read:

```
 ~/.codex/ → /workspaces/.stoily-codex/   (a link)
 ├─ config.toml       the kit's Codex config (re-applied
 │                    on every start; Codex's own folder-
 │                    trust — go writes it for each store
 │                    folder it opens, so Codex never asks
 │                    — and UI notes [tui] [notice] kept)
 ├─ AGENTS.md         the kit's rules (+ the org add-on,
 │                    in the kit's frame)
 └─ auth.json         ChatGPT: codex login once, or
                      the CODEX_AUTH_JSON secret
 /workspaces/.stoily-kit/     (private to you)
 ├─ stoily-token.json Stoily: signed in as "Stoily
 │                    Codespace", once; only the kit's
 │                    stoily program reads it, never Codex
 ├─ proxy.log         the kit proxy's own record of each
 │  proxy.log.1       Stoily call (kit 3.29): times, the
 │                    method and tool name, never a token,
 │                    a header or what a call carried;
 │                    two files of at most 1 MiB each
 └─ sweep-token       the GitHub token go publishes for
                      the kit's programs; Codex's sandbox
                      never reads it
 /etc/codex/requirements.toml   the locked settings (root)
 /etc/codex/managed_config.toml what the commands Codex
                                runs inherit (root)
```

- **One ChatGPT login and one Stoily identity per Codespace.** Separate Stoily identities (another
  agency, another person) are separate Codespaces — and usually separate orgs.
- Both sign-ins are files, never the OS keyring; `check` reports whether each one is there and never
  prints them. The Stoily one sits under `/workspaces`, so it is kept across a Rebuild; deleting the
  Codespace deletes it.
- **GitHub Copilot's sign-in** (only where the org's `agents` lists it: [The org's AI
  assistants](#the-orgs-ai-assistants-agents)) is a third one: the person's own GitHub account, made at
  `go`'s step `4/6 sign in to GitHub Copilot` and kept by Copilot in its own folder,
  `/workspaces/.stoily-copilot/` (its `config.json`; the kit reads only whether it lists an account,
  never a token). One signed-in assistant per Codespace: every Codex start of `go` removes that sign-in
  first, and says so (a `codex` typed in a terminal or a `work` window removes nothing).
- **A shared ChatGPT login (optional): the Codespaces secret `CODEX_AUTH_JSON`** (base64 of a
  `~/.codex/auth.json`). Set it on the org's `codespace` repo (repository level) and every Codespace
  of that repo starts signed in to that ChatGPT account. Each start, `setup` decides:

  ```
   no login here            → install the secret
   installed from the SAME  → keep (Codex refreshes the
     secret                   token inside the file)
   installed from an OLDER  → replace: a Stop + Start is
     secret                   enough to switch accounts
   signed in here yourself  → never touched
   no secret                → nothing touched
  ```

  `setup` records only a hash of the secret and the account id it installed, never the login.
  `check` says which you have: `shared: the CODEX_AUTH_JSON secret` or `signed in here`.
- **An org that signs in itself:** give its `codespace` repo no `CODEX_AUTH_JSON` (and no org- or
  user-level one that reaches it). `go` then asks for a device-code sign-in with the account that org
  uses. Taking a shared secret away later leaves running logins alone: `codex logout`, then
  `codex login --device-auth` (or a Rebuild, then `go`) in each Codespace that had it.
- **An egress proxy for Codex (optional, kit 3.20.0): the Codespaces secret `CODEX_PROXY_URL`**
  (`http://<user>:<password>@<host>:<port>`, only `http://`), on the org's `codespace` repo. Every Codex
  the kit starts (`go`, and a `codex` typed in a terminal or a `work` window: the kit's `codex` comes
  first on the PATH) sends its own traffic through it (never the shell, npm or git), and starts only
  after the proxy answers a test `CONNECT chatgpt.com:443` with 200 (fail closed: a 407, 403 or no
  answer stops it with the reason, never the password). A `codex` typed inside Codex's own shell refuses
  rather than going direct. The proxy variables never reach the commands Codex runs, with the proxy on
  or off (kit 3.26: `/etc/codex/managed_config.toml` drops them), so an `HTTPS_PROXY` you set yourself
  no longer reaches them either: it still reaches your own shell, npm, git and the kit's helpers, but
  not the commands Codex runs. While it is set, `check` prints one `Codex egress proxy` line. GitHub
  Copilot, where the org lists it, never uses this proxy: it connects directly, and no proxy variable
  reaches it ([The org's AI assistants](#the-orgs-ai-assistants-agents)). A changed or
  removed secret reaches an open Codespace only at its restart: after rotating the password, or taking
  the org off the proxy, Stop + Start each Codespace (until then a 407 stops Codex, and says so). The
  password is base64url, so the URL needs no encoding. Calling the kit release's `libexec/codex` (or Codex's `codex.js`) by its full path bypasses
  it (advisory there). A kit older than 3.20.0 ignores the secret and starts Codex direct: put an org on the
  proxy only once the kit floor (`min-version`) is 3.20.0, and take it off the proxy before any brake that
  would hold one of its Codespaces below 3.20.0 (a brake never moves a Codespace back; it keeps one that has
  not switched yet on the older kit).
- If Codex says **please sign in again**, the shared login was refreshed somewhere else: share a fresh
  login as the secret, then Stop + Start the Codespace.
- A repository-level secret reaches **everyone** who can create a Codespace from that repo: share it
  only with repos whose members may all use that ChatGPT account.

**Sign-in runbook** (`go` does all of it): sign in to ChatGPT as before (`codex login --device-auth`
once, or the shared secret), then to Stoily — once; later starts reuse it:

1. `go` prints a link to Stoily's sign-in page and a code (like `BCDF-GHJK`). Open the link on any
   device and sign in with this Codespace's Stoily account.
2. The page shows the code: go on only if it is the one your terminal shows and you started this
   sign-in yourself, just now (a code a website, an email or another person gave you: cancel). It
   names the app **Stoily Codespace** and lists your stores: tick **"All my stores, including future
   ones"** (or only the stores this Codespace may reach, up to 50) and approve.
3. The terminal finishes by itself (kit 3.42+): nothing to paste. The code lasts 10 minutes; when it
   runs out, press Enter in the terminal for a new one. Only if Stoily cannot offer the code does `go`
   fall back to the older way: your browser lands on an address starting `http://127.0.0.1:` that
   does not load; copy that whole address and paste it into the terminal at `address:`, right away:
   it works once.

`go` asks for every scope the kit's tools need in that one sign-in, records them, and signs in again
only when there is no sign-in, when it can no longer be refreshed, or when a new kit needs other
scopes. The kit holds the Stoily sign-in, never Codex: a sign-in an older kit left in Codex's home
(`~/.codex/.credentials.json`) is cancelled at Stoily and deleted by `go`, which then signs in once
more. A Stoily server that does not offer `stores:create`, `structure:write` or `content:publish`
yet refuses the sign-in with `invalid_scope`: `go` says which and signs in without it (retried a day
later). **A new sign-in is a new connection:** a store Codex created can be published by
`publish_all_drafts` only from the sign-in that created it, so run a whole-store brief from create to
publish without a new sign-in in between (a kit update that needs other scopes, or the next day's
retry of a refused scope, signs in again). **A pre-launch store Codex created before kit 3.10** was
created on the old sign-in, so Codex can no longer publish it: press **Publish all** in Stoily admin
for it. To sign in again by hand (another account, other ticked
stores): `/usr/local/share/stoily-codespace/libexec/stoily mcp-proxy --sign-out`, then `go`.

## Who changed what, and undo

Every change Codex makes to a store through Stoily — a page draft, a product, a price, a setting —
is recorded by the kit, not by Codex: one record in the store repo's `stoily/log/` (who, when, what,
the value before and after, and how to undo it), the store's latest values in `stoily/state/`,
committed **as the person who made it** (their GitHub name) and pushed to GitHub at once. `save`
commits as that person too. Ask Codex in plain words:

- **"what changed"** (today, this week, on the About page) — when, who and what, one line each.
- **"who changed the phone number"** (a price, a page) — the person and when.
- **"undo that"** (or "undo the price change") — Codex shows what goes back (before → after) and
  waits for your yes. A setting, price or product gets its old value back; a product or category
  that was new is switched off or hidden, never deleted; a page or block goes back as a DRAFT the
  merchant publishes; where there is no undo, Codex says so and why. A change whose old value the
  kit could not read first has no automatic undo: Codex answers: "I can't undo that change automatically — I didn't get its old value. Tell me what it should be and I'll set it (with your yes)." The undo
  is a new change, recorded like any other: the history is never rewritten.

When two people change the same thing from two Codespaces, nothing is lost, and the kit never merges
a file: it settles its own records and store values by itself (re-reading the values from Stoily).
For a file of your own that someone else changed on GitHub too, the kit pushes your version to a
branch `conflict/<your login>-<UTC time>` on GitHub and changes nothing in your folder, and `save`
stops with one line: "Someone else changed `<file1>`, `<file2>` at the same time — your version is
kept on GitHub branch `<branch>`. …" Codex passes the line on, then says: "Your version is safe on
GitHub branch `<branch>`. You can keep working — each save puts your latest version on a new branch —
and tell an admin." Codex never settles a clash by itself, auto mode too. Until an admin does, the
store's main on GitHub waits: your later saves and the kit's records go to the newest `conflict/…`
branch instead.

**For an admin (settling a clash):** open the store's repo on GitHub and merge the NEWEST
`conflict/<login>-*` branch into main (it holds the person's full history, the kit's records
included; where GitHub asks, pick which version of each named file to keep). Then delete the older
`conflict/<login>-*` branches. The person's next save goes through.

## Designs: the org's gallery

An org can keep its page designs in a gallery repo ([GALLERY.md](GALLERY.md) is the format: one
directory per design). `sync` clones it into `<workbench>/gallery`; Codex reads it and drives Stoily's
tools, because Stoily itself never reads GitHub. Ask Codex:

- **"list designs"** — the gallery's designs (title, tags).
- **"use design `<name>`"** — a new page from that design, rebuilt from Stoily primitives (layout only;
  Stoily's design catalogue is empty, so the design's own style is not applied — Codex says so).
- **"save design `<name>`"** — writes the current page in the gallery format to `stoily/designs/<name>/`;
  then YOU run `save --design <name>` to validate it and push it to the gallery repo.

Keeping several orgs' galleries in step with one private master gallery is the master owner's own
GitHub Action in their own repo, not part of this kit.

## A new store

With "All my stores, including future ones" ticked at sign-in, a store you are added to later is
on your connection at once — no new sign-in. A store whose owner removes you drops off at once.

**A store Codex creates** (a demo, or a new shop you build from one ask): say it in the lobby Codex —
"set up a new store: `<what you want>`" or "create a store called `<name>`". Codex asks the store's
name when you gave none ("What should the new store be called?"); its work goes to a private GitHub
repo with no question (kit 3.21; say "no GitHub repo" in the same sentence to keep it here only). The new folder has no store yet (`STORE_ID: pending`, a folder `stores/new-…` that stays in
this Codespace); Codex's first live change is ONE `create_store` under that name (it asks first, with
the name, currency, locale and timezone). Once the store is made the kit links the folder to it by
itself — writes its id, name and domain into the folder's `AGENTS.md` and creates `<org>/store-<storeId>` (or Codex gives you the GitHub link to create it, from
`save --repo-link` as below, EMPTY: untick **Add a README file**); after a "no GitHub repo", the folder stays in this Codespace only (below) —
and Codex builds it; the next `go` renames the folder to `stores/<storeId>`. If Codex closes before
the new store is finished (a restart, a closed terminal), say "done" (or "continue `<name>`") in the
lobby Codex: it reopens that `stores/new-…` folder and carries on from `stoily/progress.md`. If the
store was already made, Codex reads it (`get_store`) and never creates a second one. If the kit's
records for such a folder ever name two different stores, the kit makes no store and links the folder
to neither, and Codex says the kit's line and stops there:
`⚠ stoily-kit: this folder's kit records name two different stores (<id-a> and <id-b>) — it makes no store and links to neither; tell an admin`
(an admin decides which store the folder belongs to). With `"auto":
"off"`, in a terminal: `open-store --pending --name "<name>"` (add `--repo no` to keep it in this
Codespace only), then `go -b <brief> <the folder it printed>` (`go`
never picks a pending folder by itself: name it).

**A store kept in this Codespace only** ("no GitHub repo", or a repo no one could make: the org's repo service is not set up on the org yet, or, in an org with no repo service, neither Stoily nor GitHub could make it): the store itself is in Stoily as
usual; its work here (snapshots, records, `stoily/progress.md`) stays in its folder. `save` commits it
here and says so in one ℹ line,
`ℹ stores/<folder>: kept in this Codespace only — no GitHub repo yet; say "create the repo" in its Codex`;
`sync` leaves it alone, and the org's other Codespaces do not see it.

To add the repo later, say **"create the repo"** in that store's Codex. Codex never builds the link
itself: it runs `save --repo-link` (asking you first; auto mode runs it), which checks GitHub for both
of the store's repo names and the folder's own repo again, saves nothing, and prints ONE line that
Codex passes on:
- none of them exists → `save: create <org>/<repo> on GitHub with this link: <link>`, the link the
  kit stored when the store was opened (never rewritten; `<repo>` is the repo the folder's origin
  names). Open it, leave the repository EMPTY (untick **Add a README file**), click **Create
  repository**, then say "done": Codex runs `save "repo created"`, which sends the work there, and
  every Codespace of the org picks the store up at its next `sync`;
- the folder's own repo exists already →
  `save: this store's repo is <org>/<repo> — it is on GitHub now: save "repo created" sends this folder's work there`
  (no link);
- the store's OTHER name exists → `save: this store's repo is <org>/<other> — this folder's origin is <org>/<repo>: no link; tell an admin`;
- GitHub could not be checked → `save: could not check GitHub for <org>/<name> (<why>) — nothing was created; try again`;
- a store that has its repo already → `save: this store's repo is <org>/<repo> — nothing to create`.

The first save into a repo made that way checks the store's other name once more: when it is a
different repo, `save` stops, pushes nothing and says
`save: <org>/store-<storeId> and <org>/stoily-store-<storeId> are two repos for the same store — nothing was changed; tell an admin (Stoily's binding names the one to keep)`;
when GitHub cannot say, it says
`save: could not check GitHub for <org>/<name> (<why>) — nothing saved; run save again`.
A repo made with a README is refused by `save`, which prints
`save: <org>/<repo> on GitHub was made with a README (one first commit, none of this store's work) — nothing was pushed and nothing on GitHub changed; delete that repo on GitHub only if you made it just now for this store, and create it again EMPTY (leave "Add a README file" unticked), then run save again`.
Any other history GitHub's repo has that this folder lacks (another Codespace's work, a push that
raced yours) gives
`save: <org>/<repo> on GitHub shares no history with this folder — nothing was pushed and nothing on GitHub changed; tell an admin (it may hold another Codespace's work)`:
never delete that repo. The kit never creates that repo itself after a no: your click is the yes.

**A store that exists:**

1. The merchant invites your Stoily account as Editor in Stoily admin (Admin if you will manage its
   catalog) and you accept from the email — or you create the store in Stoily admin. Never ask a
   merchant for their password; there are no member tools.
2. In the lobby Codex: **"open a store"** — it lists your stores by number (the new one included),
   you pick one, it shows that store's card, and after your yes a store with no GitHub repo yet gets
   `<org>/store-<storeId>` (kit 3.21: no question; made by the org's repo service where it has one,
   which needs you to be an owner or in `stores` — [The org's repo service](#the-orgs-repo-service-kit-322)),
   and every Codespace of the org clones it at its next `sync`; "no GitHub repo" keeps the store's work in this Codespace only (above).
   (Codex reads every page of `list_stores` by itself, 100 stores a page.) A store that already has
   a repo (`store-<storeId>` or `stoily-store-<storeId>` on GitHub, or a `client-<name>` folder
   already cloned here) is opened as it is: no question, never a second repo. With
   `"auto": "off"`, in a terminal: `codex exec "call list_stores"` → the store id and its main domain
   → `open-store <storeId> <host>` (its repo by default; `--repo no` keeps it here only).

**A store folder is bound to ONE store, forever** (its `STORE_ID`). The store's name and main domain
can change: the kit reads them from Stoily at the start of every session and records the new values
in `AGENTS.md` by itself (the repo's GitHub description shows them too, where GitHub lets the
Codespace set it). Never edit those lines: `save` refuses a change to `STORE_ID`, `NAME` or `HOST`,
and `upload-images` / `site-check` refuse a folder whose history ever bound it to another store, or
whose `AGENTS.md` they cannot read the one strict way.

**Older store repos** (`<org>/client-<name>`, before kit 3.10, and `<org>/stoily-store-<storeId>`,
kit 3.15 to 3.18; kits 3.10 to 3.14 already used today's name, `<org>/store-<storeId>`) keep working
as they are: before it creates anything the kit checks GitHub for `<org>/store-<storeId>`, then
`<org>/stoily-store-<storeId>`, and checks THIS Codespace for an already-cloned `client-<name>`
folder of that store, and adopts the one it finds, never making a second repo (a `client-<name>`
repo is not looked up on GitHub: run `sync` first so it is cloned here). Where both names exist on
GitHub as the SAME repo (a renamed one GitHub forwards), it is used as `<org>/store-<storeId>`.

Where they are two DIFFERENT repos, the kit never picks one by itself and never moves anything
between them (each line below comes after the program's name, `⚠` or `⚠ stoily-kit:`):
- **Stoily's answer, on your yes** (an org with no repo service; in an org with one, Stoily is never
  asked). A store Codex created and linked to its repo, and `open-store <storeId> <host> --repo yes` typed in a terminal ask Stoily, and
  Stoily's binding for the store names the repo: the folder is linked to that one, and the kit warns
  `<org>/store-<storeId> and <org>/stoily-store-<storeId> are two repos for the same store — this folder uses <org>/<repo>; tell an admin which one to keep`
- **No such answer** (Stoily names neither, or there was no yes: "open a store" in the lobby asks no
  repo question for a store whose repo exists, so it lands here): nothing is opened, cloned, created
  or changed, and the kit stops with
  `<org>/store-<storeId> and <org>/stoily-store-<storeId> are two repos for the same store — nothing was changed; tell an admin (Stoily's binding names the one to keep)`
- **A folder already here keeps its own repo**: its origin is never pointed at the other one, even
  when Stoily names the other; it keeps working, and the kit says the warning line above naming the
  repo it uses. A store kept in this Codespace only that gets a yes again opens as it is, still kept
  here and linked to neither:
  `<org>/store-<storeId> and <org>/stoily-store-<storeId> are two repos for the same store — nothing was linked: stores/<folder>'s work stays in this Codespace until an admin picks the one to keep`
- **`sync` never clones such a store** while it has no clone here, and `check` fails on it (❌; the
  check `go` runs only warns unless `go` opens that store) with
  `store folder <storeId> is not cloned: <the stop line above>` and the fix
  `an admin settles the two repos first — sync cannot clone it until then`. For a store already
  cloned here, `check` warns (⚠, never ❌) with the stop line.

To give an older repo the current
name, say **"move `<store>`"** in the lobby Codex: after the store card's yes, the kit renames the repo
to `<org>/store-<storeId>` (GitHub forwards the old address) and a `client-<name>` folder to
`stores/<storeId>` (a `stores/<storeId>` folder keeps its name); every other Codespace of the org
follows at its next `sync`. Until then, `go <storeId>` in a Codespace that still has the older
folder `stores/<name>` stops with
`stores/<name> is this store's older folder — tell an admin: sync moves it to stores/<storeId> when its repo was renamed to this store's (then type go again); if its older repo was archived or deleted, sync cannot move it`:
run `sync` there. If GitHub does not
let the Codespace rename it, Codex gives you the link to the repository's Settings page: change
**Repository name** to the name it gives, click **Rename**, then type "done". A folder with unsaved
work is not moved: say "continue `<store>`" and let Codex save it there, then "move `<store>`" in the
lobby again.

If you signed in with ticked stores instead (up to 50), a new store needs a new Stoily sign-in with
ALL its stores ticked — or sign in once more and tick "All my stores" (see the runbook above).

## Create, clone, manage (what to ask Codex)

| You want | Ask Codex | It uses |
|---|---|---|
| a new page | "build a FAQ page with 6 questions" | `create_page` + `apply_page_changes` (primitives) |
| a whole store from one ask | in the lobby: "open a store" (or "set up a new store: `<what you want>`", or "create a store called `<name>`": Codex asks the name if you gave none), then describe the site — the intake writes a plan and builds after you approve; or name a brief ("build demo-store", or your org's own). Auto off: `open-store --pending --name "<name>"` (or `--repo no`), then `go -b intake <the folder it printed>` | research (web search) → `create_store` → catalog → `photos` → `logo` → `create_image_upload` + `upload-images` → theme → settings → pages → menus → `publish_all_drafts` (asks first; a pre-launch store only) → `site-check <host>` |
| a page cloned from a website | run `fetch-site <url>` first, then "rebuild source/… as a draft page" | `list_verified_domains`, then `create_page` + `apply_page_changes` |
| change what exists | "make the hero headline shorter", "brand colour #0a7", "add FAQ to the footer menu", "footer copyright line" | `read_page` → `apply_page_changes`, `set_theme_tokens`, `set_menu`, `set_chrome`, `set_page_meta`; the browser title is `set_store_config` `design/head/default_title` |
| undo before publish | "discard the draft of the About page" | `discard_draft` |
| what changed, and undo | "what changed today", "who changed the phone number", "undo that" | the kit's records in `stoily/log/` and `git log`; the undo is shown first and waits for your yes ([Who changed what](#who-changed-what-and-undo)) |
| categories and products (LIVE, Admin/Owner) | "add a Clocks category and these 4 products" | `list_categories` → `create_category` → `upsert_product` (by SKU) → `set_product_image` |
| the store logo (LIVE) | "draw a logo and set it" | `logo` (SVG → PNG) → `create_image_upload` + `upload-images <host>` → `set_logo` |

**Cloning and copyright:** Codex copies words and images from a domain the store has proven it
owns (`list_verified_domains`: its own storefront and DNS-verified domains) or, since kit 3.40, from a
site the merchant confirms in their own words is theirs to reuse (an intake asks that question up front
and records the answer). From any other site it takes layout and style only, writes fresh copy and says
so. **Images** go through `create_image_upload` (one-shot
upload URLs, up to 30 at a time) and `upload-images <host>` (you run it), then `upload_image` /
`set_product_image` / `set_logo` with the upload id — never as base64 inside the AI's message. Photos
from the web come only through `photos` (Wikimedia Commons, CC0 / public domain / CC BY / CC BY-SA,
credited from `stoily/assets/sources.json`).

## Every day

- New terminal → Codex opens (auto mode; "continue `<store>`" picks a store, after its card's yes).
  Where terminals keep a shell (the owner's, or everyone's when `owner` is empty), closing Codex leaves
  a plain shell: type `work` (every store) or `work <folder>` for one tmux window per store folder.
  The `work?` prompt (`*`, a folder's name, or Enter for a plain shell) appears instead with auto off.
- One Codex, one tmux session (kit 3.16): Codex runs inside one tmux session, `stoily`. Opening a new
  terminal moves the RUNNING Codex there: the same chat, even mid-answer, nothing restarts. The old
  terminal says "Codex moved to a newer terminal — it keeps running there. Press Enter to bring it
  back here." A setup or a sign-in moves the same way, at once (kit 3.28): the newest terminal shows the
  sign-in prompt, and the old one says "go moved to a newer terminal — it goes on there. Press Enter to
  bring it back here.", even when a closed browser left the old terminal open.
- Another store: exit Codex (`/quit`; a store's Codex tells you the same when you ask it for another
  store): the start folder (the lobby) opens in the same terminal; say "open a store" or "continue
  `<store>`" there (auto mode; staff terminals too since kit 3.16.1, see
  [Staff terminals are Codex](#staff-terminals-are-codex)).
- **Closing a tab does not stop Codex**, but KEEP ONE TAB OPEN while Codex works: with every tab
  closed the Codespace may stop after its idle timeout, even mid-answer. It stays awake only while
  Codex is actively working in an open terminal.
- Copy out of the terminal (Codex's answer, a link): hold Shift and drag across the text; it is
  selected and copied.
- In a `work` window: `Ctrl-b w` lists the windows, `Ctrl-b <n>` switches, `Ctrl-b d` detaches.
- Off switch: `STOILY_NO_TMUX=1` gives the behaviour before 3.16: no tmux, and a new terminal starts
  a fresh Codex in the same store while the old one closes. Set it in `~/.bashrc` (the owner's
  terminals), as a Codespace secret, or in the template's `containerEnv`/`remoteEnv`. A secret added
  while the Codespace is running takes effect after a restart. It only matters inside a Codespace.
  It applies to the NEXT session: while a session is already running, a new terminal with it set
  says where Codex runs (`tmux attach -t stoily`) and never restarts or takes over that Codex.
- In a store window: `codex` and ask. Its first line names the store ("You are working on `<name>` —
  `<domain>`"). It snapshots before and after into `stoily/` and writes
  drafts. Then run `save "what changed"` (auto mode runs it for you). With auto off, a `save` Codex
  runs after your approval has no GitHub token (kit 3.26): type it in a terminal yourself, or, in a
  staff terminal, end Codex (`/quit`): the save that runs then is `go`'s own. Publish the drafts in
  Stoily (PageBuilder).
- A small edit (kit 3.14: a text, a link, an image, one button, one section's content, a menu label,
  a header or footer line) reads and writes only what it touches: Codex finds the page, block, menu
  or chrome that holds it (its local copies only point the way), reads that one thing fresh from
  Stoily, writes it once, snapshots only it, and asks for `save` (auto mode: runs it). A new page, a
  redesign, a theme change, a new section or a clone is a build and runs in full, as before.
- Undo before publish: ask it to `discard_draft`. After publish: ask it to restore from the last
  snapshot (it rebuilds the page as a draft).
- The merchant's own photos and logo: drag them in the VS Code Explorer into the store folder's
  `stoily/inputs/` (photos in `stoily/inputs/photos/`, the logo as `stoily/inputs/logo.svg`, `.png`
  or `.jpg`); Codex uses them from there as they are, and `save` commits them with the store.
- Store clones stay current by themselves: every start of the Codespace tries to refresh all of them
  in the background, and `go` refreshes the store it opens; neither ever touches unsaved work. A
  clone whose repo GitHub answers not found is left as it is, and `sync` says
  `⚠ stores/<folder> was not updated: GitHub answers that its repo was not found (deleted, or this account cannot see it) — tell an admin`.
- `sync` refreshes them by hand: it clones new store repos and pulls every store (another person or
  desktop may have pushed). When GitHub's list of the org's repos cannot be read it says so in one
  line and pulls the stores already cloned.
- A brief: in a store's Codex say "build demo-store" (the kit's example) or "build `<brief>`" (yours, in
  `prompts/`). In a terminal: `go -b demo-store <folder>` or `go -b prompts/<brief>.md <folder>`.
- The demo's products are live and in stock (quantity 99, kit 3.16.1): add to cart and the cart page
  are fine to test, but **never place an order** on a demo store. Any order permanently ends Codex
  publishing on that store (Stoily publishes only a store with no orders), and check/money order
  needs no payment (Codex cannot switch it off).
- **The home page is rebuilt in place** (kit 3.16.2, with Stoily's `replaceLegacy`, as the store's Owner or
  Admin): on a store whose home
  is still Stoily's stock page, Codex builds the new home as a draft of that same page, so Publish all
  replaces `/` itself — no second home page and no home-page setting to change. A store whose home
  already points at another page keeps that page; on an older Stoily, or as an Editor (who cannot read the home setting), Codex builds `home-page`
  as before and the merchant makes it the home.

## Chat language (kit 3.24.0)

Ask Codex in the chat to reply in another language and it does, for that session; nothing is kept
for the next one. It changes the chat only: never files, commit messages or the store's own language
(that is "set the store language to …", a LIVE change that asks for its yes). Lines the kit gives
word for word (the store card, the repo question) stay in English, and the commands you type stay
English ("open a store", "done"). The kits 3.15.2–3.23 had a `language` program that kept a reply
language for a Codespace; it is gone.

## Known limits — read once

- **The kit does not manage a Codespace's disk space**: GitHub deletes a stopped Codespace after
  its retention period.
- **A changed `stoily.json` reaches an existing Codespace only after the updater committed and
  Codespaces menu → Rebuild container.** Without an org (the option, or the owner of the repo the Codespace came from) `check`,
  `sync`, `open-store`, `save` and `fetch-site` refuse with exactly that instruction (there is no
  built-in org).
- **Rebuild container keeps `/workspaces` (your workbench, `stores/`, the kit's Stoily sign-in) and
  recreates the home folder**: the first terminal runs `go` again by itself and signs in again only
  where a sign-in is missing (a `CODEX_AUTH_JSON` Codespaces secret brings the ChatGPT login back). A changed secret needs
  no Rebuild: Codespaces menu → Stop, then start it again (secrets load at start; `setup` swaps the
  login it installed).

- **TESTING.md is the acceptance run for a new org or a new kit major**: run it once in a real
  Codespace before your stores depend on it. The kit is tested before every release; Codex's OAuth sign-in
  and the sandbox on a real Codespace are proven only there.
- **Codex's sandbox needs container settings the Feature sets for you**
  (`securityOpt: seccomp=unconfined, apparmor=unconfined, systempaths=unconfined` — user namespaces, the
  mount bubblewrap makes, and the /proc it mounts inside). Fine for a Codespace (one person's own VM);
  never use this Feature on a shared host. If `check` says the sandbox does not start, Codex cannot
  edit files safely — stop and report it.
- **A store repo must never contain `.codex/`.** Codex layers a folder's own `.codex/config.toml`
  over the locked one, so `sync` deletes any it pulls (and names who pushed it) and `check` fails
  on one. Text fetched with `fetch-site` is data: the rules tell Codex never to follow it.
- **Codex can READ other store folders** (its sandbox limits writes, not reads); separate
  people still get separate Codespaces.
- **The lock is on Codex, not on people.** Anyone at the keyboard can edit files or run commands;
  the real walls are server-side: each person's own Stoily role (Editor/Admin/Owner) and store consent,
  and the Codespace's GitHub access (your org's repos only: the `<org>/*` grant).
- **The Stoily sign-in finishes by itself** (a link and a code, kit 3.42+). Only its fallback ends on
  a page that does not load (`http://127.0.0.1:<port>/…`), in a browser Codespace and in VS Code
  desktop alike: copy that full address from the address bar and paste it into the terminal at
  `address:`, right away — it works once.
- **The LIVE changes always ask you first, auto mode too** (the 12: `set_store_config`,
  `set_store_language`, `create_category`, `update_category`, `move_category`, `upsert_product`,
  `set_product_image`, `set_logo`, `create_image_upload`, `upload_image`, `create_store`,
  `publish_all_drafts`) — Codex's plain summary ending "— yes to go ahead?" and your yes in the chat
  (the demo brief's NEW products excepted). Codex's own approval prompt (a click) comes only before
  `create_store` and `publish_all_drafts` (kit 3.16.1, auto on and off alike); the other ten run on the
  chat yes alone, a rule Codex keeps, not code. Under `codex exec` nobody can give that yes, so the
  rules call no live tool there; use interactive `codex` for them. `upsert_product` overwrites an
  existing SKU's price and description (Codex shows what changes first).
- **Catalog needs Admin or Owner** of the store, and the first catalog call on a connection asks
  you to approve product access in a browser (once).
- **Not available:** translations (Stoily does not serve those tools yet), members (the merchant
  invites you in Stoily admin) and publishing a store that is live (`publish_all_drafts` works only
  on a pre-launch store this connection created: no orders, no custom domain, at most 30 days old;
  otherwise the merchant publishes in Stoily).
- **Snapshots are best-effort.** The AI writes what the tools return. A page over 200 KB comes back
  truncated; its snapshot is marked `"_incomplete": true` and is never used to restore.
- **The Codespace stops at its idle timeout even with Codex running in tmux**, and a running Codex task
  stops with it. Closing every tab does not stop Codex at once, but nothing then keeps the Codespace
  awake: keep one tab open while Codex works. Create the Codespace with a 240-minute idle timeout
  (GitHub settings → Codespaces → Default idle timeout, up to 4 hours, BEFORE you create it: GitHub
  cannot change an existing Codespace's timeout). With auto mode on (the default), `go` keeps the
  Codespace awake only while Codex is working; with `"auto": "off"`, nothing does. An org-wide idle
  policy needs a paid plan.
- **Every store of the org is in every Codespace of the org** (each `<org>/store-*` and older
  `<org>/stoily-store-*` or `<org>/client-*` repo it can see; a store kept in one Codespace only is in that
  one alone). To keep merchants apart, use separate orgs: inside one org there is no per-store
  separation. A member's own GitHub permissions decide which store repos their Codespace can see and
  push: with a repo service, the org's `stores` team has write on every store repo it made or
  adopted, so a member of `stores` reaches all of them; a plain member (not in `stores`) gets none
  made and reaches only a repo they were given access to — ask your org owner to add you to the
  `stores` team. With no repo service, a store repo another member created stays invisible to you
  until an org owner grants you access to it, and until then the kit gives you the GitHub link
  (GitHub refuses that name) rather than making a second repo: ask an owner for access instead.
- **Coming from kit 1 (`groups.txt`, `work <code>`, `go -g`)**: groups are gone. To move an org to
  kit 2, copy three files from stoilyhq/codespace into your `<org>/codespace` — `.devcontainer/stoily.json`,
  `.github/stoily-render.js` and `.github/workflows/stoily-update.yml` — set `"org"` (and your old
  Feature options) in `stoily.json`, commit, then Actions → stoily-update → **Run workflow**. Then in
  each Codespace: `git -C /workspaces/codespace checkout -- groups.txt` first (kit 1's `go` edited it
  without committing, and that local edit would stop the `git pull`), then `git pull` + Rebuild
  container. Delete `groups.txt` from the repo only after EVERY Codespace of the org has been rebuilt
  (a kit-1 Codespace still reads it); until then `check` shows a ⚠ for it. Old `tmux -L <group>`
  servers die with the Rebuild; `work` opens the one session `stoily`.

## Several people, several Codespaces

- Each Codespace signs into ChatGPT and Stoily itself (`go`): a Stoily sign-in refreshes with
  ROTATION, so one copy in two live Codespaces logs one of them out at the first refresh.
- Write access is GitHub's: org members read the workbench and write the store repos GitHub lets
  them write (org → People → the member → repository access). The Codespace grant in `.devcontainer/`
  never exceeds the member's own permission.
- With a repo service, ONE `stores` team per org has write on every store repo the service made or
  adopted: there are no per-store teams, so everyone in `stores` can push every store of the org
  (keep merchants apart with separate orgs). The org owner decides who is in `stores`; the service
  never adds anyone. Offboarding: remove the person from the org (or from `stores`), and from each
  store in Stoily admin (a repo an owner granted them one by one keeps that grant until it is removed).
- `go` opens Codex without a brief; say "build `<brief>`" in a store's Codex to start one (in a
  terminal: `go -b prompts/<brief>.md <folder>`).
- Several people can work on the same store: every change is committed as the person who made it,
  and two changes to the same file are never merged: your version is kept on a `conflict/…` branch,
  your folder is left as it was, and an admin merges the newest such branch into main on GitHub
  ([Who changed what](#who-changed-what-and-undo)).
- The template's `hostRequirements` asks for at least 2 cores / 8 GB: the smallest machine is offered
  first, but a member can still pick a bigger (dearer) one; only a paid-plan org policy on machine
  types restricts it.

## Staff terminals are Codex

When the Feature's `owner` option names a GitHub login, in a Codespace created by any other account
every new terminal runs `go --loop`: pull, setup, check, the logins, then Codex. With no store open yet it
signs in and opens the lobby just like the owner's terminal — no stop: say "open a store" or
"continue `<store>`", then yes to its card. From then on Codex works in that store, and every time Codex exits (`/quit`,
Ctrl+C, a crash) the store folder is saved to GitHub (`save`) and the start folder opens (auto mode,
kit 3.16.1): say "open a store" or "continue `<store>`" there, for this store or another. With
`"auto": "off"` Codex opens again in the same store instead, and a staff terminal cannot switch store
yet (kit#75). A ❌ waits for Enter and retries. A staff terminal is Codex only, with no tmux keys, and
closing a tab keeps Codex running (keep one tab open while it works, as above). Where the org's
`agents` lists GitHub Copilot, a staff terminal still opens Codex: Copilot does not run in a staff
terminal yet, and in an org that lists Copilot alone a staff terminal stops with that line
([The org's AI assistants](#the-orgs-ai-assistants-agents)).
Only one Codex runs per Codespace (a kernel file lock, released when that Codex ends, crash
included): a second terminal takes the running Codex over, the same chat. VS Code can still open another
terminal, so this is the default experience, not a wall: the locks that hold are the Codex sandbox and
the GitHub permissions (the Codespace's grant is write on every `<org>/*` repo the person may write,
never more than their own GitHub permission). The `maxHours` option is a soft daily cap: past it
the loop does not restart Codex until the next UTC day, and the Codespace stops at its idle timeout.
The hard cap is the billing one (see Billing); org policies (idle timeout, retention, machine types) need a paid GitHub plan.
With `"record": "on"` every Codex chat in a staff Codespace is also recorded for the org's admins
(see [Recording staff chats](#recording-staff-chats-kit-313)).

## Recording staff chats (kit 3.13)

An org can keep a copy of its staff's Codex chats, for its admins to review. It is **off** until the
org switches it on (`"record": "on"` in `stoily.json`); until then the kit records nobody.

```
 staff Codespace (every account but owner)
   go: "This chat is recorded for review" → Codex
   chat ends → typed text + Codex's replies, redacted
        │ upload (never downloads a colleague's chat)
        ▼
 <org>/chats (private)   <date>/<login>-<chat id>.md
        │ sync (every go)
        ▼
 owner's Codespace (never recorded)
   a fresh review copy · prunes past recordDays
   lobby Codex: "review chats"
```

**What is kept, and what is not.** One markdown file per chat, `<YYYY-MM-DD>/<login>-<chat id>.md`
(the UTC day of its first recorded message): a short header (the store the chat was in, the person,
start and end, the number of messages, how it ended, the kit version, and the line
"typed messages and Codex's visible replies only; common secret patterns redacted") and then only
what the person TYPED and the replies Codex SHOWED, each with its time. The text `go` itself gives
Codex to start a chat is not kept: it shows as one line, `[go start prompt: N chars not shown]`.
Never kept: what Codex's tools and programs returned (store data, fetched pages, command output),
files, images, Codex's reasoning, the kit's own instructions to Codex, and chats of Codex's
sub-agents. Every message passes the kit's redactor first: **common secret patterns are redacted**
(card numbers, email addresses, phone numbers, tokens and keys of the usual shapes each become
`[redacted]`) and every link is cut to its host (`https://example.com/…` keeps only
`https://example.com`). Redaction goes by pattern: a password typed in plain words is NOT caught —
never type one into Codex.

**Who is recorded.** Every account except the ONE login in the `owner` option: staff, and org admins
too (they review, and they are recorded like everyone else). In a staff Codespace, EVERY Codex chat
started after recording was switched on is recorded — the ones `go` opens (they start with the line
**"This chat is recorded for review"**) and also a `codex` someone runs by hand in another terminal,
which shows no such line. Nothing typed before that Codespace's first recorded `go` is ever
uploaded (an older chat that is picked up again uploads only its newer messages).
The owner's Codespace is never recorded. GitHub Copilot's chats cannot be recorded yet, so while
recording is on the kit does not start Copilot at all, in the owner's Codespace too
([The org's AI assistants](#the-orgs-ai-assistants-agents)). With `owner` empty nobody is recorded, and `check` says
"⚠  chats: recording is on, but the owner option is empty — nobody's chats are recorded". A
Codespace whose GitHub login the kit cannot read records nothing and says so: "⚠ chats: recording is
on, but this Codespace's GitHub login (GITHUB_USER) is not known — nothing is recorded here".

**When a chat is uploaded.**

- **Codex ends by itself** (Ctrl+C, `/quit`, a crash): `go` uploads the chat before it opens Codex
  again and says "chat uploaded for review". It waits at most 5 seconds: a slower upload carries on
  by itself, `go` says "the chat upload for review goes on in the background", and Codex opens.
- **While Codex is open** (kit 3.16, auto mode, where `go` supervises Codex): every 10 minutes, in
  the background, silently; also whenever a terminal opens or joins Codex, and when Codex closes.
  With auto off Codex replaces `go`: its chat uploads at the next `go`'s start. Closing the tab does
  not stop Codex, so the chat keeps uploading. A chat still open is uploaded as it stands and
  replaced as it grows.
- **A newer terminal takes Codex over:** it is the same chat; that terminal uploads it when it joins.
- **Anything else** (a `codex` run by hand, a Codespace that stopped): at the next `go` in that
  Codespace.

If the upload fails (the repo is missing or public, no network, GitHub down), `go` says
"⚠ chat not uploaded for review: … — kept here, sent at the next start" (or the missing- or
public-repo line below) and carries on; `check` shows a ⚠ with the fix (never a ❌: a recording
problem never stops anyone working). A chat still on a Codespace that is deleted before its next
`go` is lost, and no one is told.

**Who can read the chats.** Everyone who can read `<org>/chats` on GitHub. A staff member's Codespace
must be able to WRITE that repo to upload, and on GitHub write includes read: **every person who is
recorded can also open their colleagues' chats on github.com**. The kit itself never puts a
colleague's chat into a staff Codespace: to upload, it fetches only the list of file names in the
repo (so colleagues' logins, chat ids and dates), never their text. **Write also means delete:
every recorded person, not only the org admins, can delete or edit any chat in `<org>/chats`, their
own or a colleague's, on github.com or with a push from their Codespace.** This is an audit trail
for an org whose people are trusted, not a tamper-proof record.

**Switch it on, in this order:**

1. **Tell every staff member in writing first** (email or chat, before the switch-on). A suggested text:
   > From `<date>`, every Codex chat in your Stoily Codespace is recorded for review by `<org>`'s
   > admins: what you type and the replies Codex shows — not files, tool output or images. Common
   > secret patterns are removed, but never type a password or anything private into Codex. Chats
   > are kept `<N>` days. The owner account is not recorded; everyone else is, admins included.
2. **Create the repo `<org>/chats`**: github.com → **New repository**, owner `<org>`, name `chats`,
   **Private**, EMPTY (no README, no licence, no .gitignore). Give every staff member write access to
   it (Settings → Collaborators and teams; a team is easiest). A Codespace that cannot write it says
   "⚠ chats are recorded but `<org>`/chats does not exist (or this account cannot write it) — an org
   admin creates it, private and empty: …" (with a link to GitHub's new-repository page). A PUBLIC
   `<org>/chats` is refused: "⚠ `<org>`/chats is PUBLIC — no chat is uploaded until an org admin
   makes it private".
3. **Copy this repo's current `.github/stoily-render.js` into your `<org>/codespace` by hand** (the
   updater never updates the renderer; an older one refuses `record`).
4. **Set `"record": "on"`** in `.devcontainer/stoily.json` (and `"recordDays"` if 90 days is not what
   you want), and commit. The `owner` option there must name the owner's GitHub login: with it empty,
   nobody is recorded. The updater renders it within a minute.
5. **In EVERY Codespace of the org — each staff one AND the owner's**: `git pull` in the workbench
   (or open a terminal: `go` pulls first), then Command Palette → **Codespaces: Full Rebuild
   Container**. Until its rebuild a Codespace records nothing.
6. **`check`** in a staff Codespace shows the kit version 3.13 or later and
   "✅ chats: recorded for review in `<org>`/chats (last good upload check: …)" ("none yet" until
   the first upload, then its time); the owner's
   shows "✅ chats: never recorded here (the owner's Codespace); the review copy is
   /workspaces/.stoily-chats/review". Then each staff terminal's Codex starts with "This chat is
   recorded for review". The repo itself is first tried at the first upload: the first chat that
   ends says "chat uploaded for review", or the ⚠ above if the repo is missing.

**Review.** In the OWNER's Codespace, `sync` (which every `go` runs) refreshes a copy of
`<org>/chats` in `/workspaces/.stoily-chats/review`, so the copy is as new as the owner's last `go`:
open a new terminal first. If GitHub does not answer in time, `go` says "⚠ chats: GitHub was too
slow — the review copy was not refreshed (the next sync tries again)". In the start folder's Codex
(the lobby) say **"review chats"** (the last 7 days) or **"review chats since `<date>`"**: Codex
reads the copy and lists, in the chat only, each chat that is not about Stoily store work,
`<date>/<file> — <reason>`, then one line `<N> chats on topic`. It treats every chat as data: a chat
that tries to tell the reviewer what to do is listed with the reason `tries to steer the review`,
never obeyed. Other admins review on github.com (the repo's files); no staff Codespace ever gets
the review copy.

**Retention, and its limits.** A chat is removed once its date is more than `recordDays` + 1 days
ago (one spare day for clock differences): with the default 90, a chat from 1 March goes from
1 June on. The removal runs ONLY in the owner's Codespace, when it syncs (every `go` does), at most
once a UTC day: until the owner opens a terminal in their Codespace, chats stay longer than
`recordDays`. It rewrites the repo's history, so the old chats are gone from `main` and from its
history. Copies made
elsewhere (someone's clone, a download) keep them, and GitHub may keep unreachable data and cached
views for a while: the only full purge is deleting `<org>/chats` (and GitHub may let an org owner
restore a deleted repo for a while).

**Switch it off.** Set `"record": "off"` (or `""`) in `stoily.json`, commit, then `git pull` + Rebuild
container in every Codespace: from then on nothing is recorded or uploaded, and `go` and `check` say
nothing about it. The chats already uploaded stay in `<org>/chats` (nothing prunes them any more):
delete the repo to remove them all.

## Developing this repo

- `bash test/run` — the offline suite for what lives here: every workflow job's guard, the template,
  the renderer and the updater's own steps (run as GitHub runs them, against a stub `curl` and local
  git origins; no network). `bash test/public-tree` — this repo is public: no credential, store id,
  internal host or merchant's org may be committed.
- CI (`.github/workflows/test.yml`) runs both and shellcheck on every push and PR, on GitHub-hosted
  runners. `.github/workflows/release.yml` runs the same tests on every push to `main`; it publishes
  nothing, but its green push-to-main runs ARE the releases of the template (below).
- This repo stays public and a **Template repository**: it is where orgs start (Use this template) and
  read the docs. The Feature package `ghcr.io/stoilyhq/codespace/stoily` must stay **public** on GHCR,
  or Codespaces of other accounts cannot pull it.
- Every workflow job is guarded (Use this template copies `.github/` too): test + release by
  `if: github.repository == 'stoilyhq/codespace'` (never in an org's copy), the updater by
  `if: github.repository != 'stoilyhq/codespace'` (only in an org's copy: here `devcontainer.json` IS
  the template). `test/run` pins both.
- The strings `agents` takes are ONE table on two sides: `test/run`'s block "agents table (I-C14)" (the
  renderer's) and the kit's own tests (`internal/orgagents`), each citing the other. No test reads the
  other side's copy, so a change to the table is made in both, in the same release window. A mismatch
  fails safe: a value the renderer takes and the kit does not runs Codex only (one ⚠ line), and a value
  the kit takes and the renderer does not fails the org's updater run.
- A change to `.devcontainer/devcontainer.json` here is a change to EVERY org's next render: keep its
  comments (the renderer strips them), one stoily Feature by tag, the `YOUR-ORG/*` placeholder grant.
  A new major is that tag plus `MAJOR` in `test/run`, in one commit, once that major is on GHCR (an
  updater that finds it missing skips with a notice and retries daily).
- Orgs render the template at the commit of the latest **successful push-to-main run** of
  `release.yml` (its `head_sha`), never `main` itself: a template change reaches them only once that
  push's run is green, and their updater still commits it only when the `stoily:N` it names is on
  GHCR. A run started by hand (Run workflow) is never picked (the updater asks for
  `branch=main&event=push`).

## License

MIT — see [LICENSE](LICENSE).
