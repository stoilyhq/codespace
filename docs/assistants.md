# The assistants, one by one

Four assistants can work in a Stoily Codespace: Antigravity, Claude, Codex and GitHub Copilot. None is the default,
and the order on this page is only the alphabet's. The account each one needs: [Which
assistant](../README.md#which-assistant).

**The same for all four:**

- They work on Stoily stores only: anything else gets one line, `I only work on Stoily stores here.`, and what they
  can do. Page changes are drafts, and before each LIVE change they say what will change and wait for your yes in the
  chat (for some shop settings: for a sentence you type). An assistant keeps these by its rules: a strong default, not a
  wall.
- They reach Stoily only through the kit's own `stoily` program, with the Codespace's one Stoily sign-in, which they
  never see ([Sign-ins](sign-ins.md)). The program refuses any call that names another store than the one the chat is
  on: the answer starts `stoily-kit refused`, and the call never reaches Stoily.
- None of them changes domains, DNS or members.
- **A side chat can write in the folder of every store.** It starts in the main folder, which holds them all. The kit keeps
  its Stoily calls and the kit's programs to the one store the chat is on, but not the files: there only the assistant's
  rules hold it in that store's folder. (Claude's commands cannot write there; its editing tool can.) `save` from that chat
  sends the open store's folder only. The automatic save looks at every store that was opened in this Codespace, so a file
  put into the wrong one goes to that store's repo.
- **A side chat runs the kit's programs without a question,** whatever `auto` says: `save`, `shots`, `photos`,
  `upload-images`, `site-check`, `fetch-site` and `drive` (`drive` refuses where auto mode is off). Not GitHub Copilot's
  chat: it runs none of them.
- A side chat can open a store (`open <store>`), not create one, and it cannot publish: you do both in Stoily admin.
- Their versions come with the kit, each one tested with it. Nothing updates itself, and a new version arrives with a
  kit update.

**What only some can do:**

| | Antigravity | Claude | Codex | GitHub Copilot |
|---|---|---|---|---|
| A side chat signs you in to Stoily and opens a store for the first time | yes | yes | yes | no: do that in one of the other three |
| Runs the kit's programs (`save`, `photos`, `shots`, …) in its side chat, and starts the automatic save | yes | yes | yes | no |
| Makes or copies a picture file (a logo, your own photo) in its side chat | yes | no, in the terminal neither | yes | no |
| Reads the org's [add-on](org-settings.md#org-add-on-addonrepo) | yes | not yet | yes | yes |
| Takes a brief in the terminal (`go -b`) | no | no | yes | no |
| Creates a store, and publishes a store before its launch, when `go` started it in a terminal | no | no | yes | no |

**The walls that hold** are server-side and per person: **one Codespace per Stoily identity** (and per
agency), each person's own Stoily role on each store, and GitHub's repo permissions. The locks below are on the
assistants, not on the person at the keyboard.

## Antigravity

- **Two Google sign-ins.** The side chat and `agy` in the terminal each need their own Google sign-in, once per
  Codespace. You need the second one only if you use the terminal: nothing is missing in the side chat. It is your
  own Google account, and the kit never reads that sign-in. It is kept in the home folder (`~/.gemini`), which a
  **Rebuild container** makes anew: sign in again after one.
- **`agy`** typed in any terminal opens a chat at once: in a store folder on that store, anywhere else with no store,
  so say `open <store>`. Another store: `/new`.
- **It works in automatic mode,** in the side chat and in the terminal. Google gives that mode to personal accounts
  only: with a business account it runs in its Default mode. A mode you pick yourself (`/config`, or the side chat's
  menu) stays. A LIVE change still needs your yes in the chat.
- `agy update` and `agy install` start nothing: its version comes with the kit.
- In a store folder's own files the kit removes what would change Antigravity's settings (`.agents`, `.gemini`,
  `GEMINI.md`), at every start.

## Claude

- **One sign-in,** with your own Claude plan, for the side chat and for `claude` in the terminal. The kit never reads
  or copies it. It is kept in the home folder (`~/.claude`), which a **Rebuild container** makes anew: sign in again
  after one.
- **`claude`** typed in any terminal opens it: in a store folder on that store, anywhere else in the main folder, so
  say `open <store>`.
- **Its lock** is in `/etc/claude-code/`, owned by root: Stoily is its only MCP server, its shell has no network and
  writes nothing under `/workspaces`, and it can read none of the sign-ins.
- A store folder's own `.claude` is removed at every start: it would undo the lock.

## Codex

- **The sign-in** is a ChatGPT account, your own or one the org shares ([a shared
  login](sign-ins.md#sign-ins-chatgpt-and-stoily)). The side chat and `codex` in the terminal use the same one. With a
  shared login, never click **Sign out** in the side chat: it signs this Codespace out until the next start. In a
  Codespace made before kit 3.48.0 and not fully rebuilt since, it can end the shared login for every member of the org.
  The kit does not install the side chat there, so this is about one that somebody added by hand.
- **Only a Codex that `go` started in a terminal** creates a store ([A new store](stores.md#a-new-store)), publishes a store
  before its launch (`publish_all_drafts`), and takes a brief (`go -b`). It also has [auto
  mode](terminal.md#auto-mode-on-by-default).

### How Codex is locked down

The kit re-applies Codex's config on every
start: its sandbox lets it WRITE files only inside the folder it was started in (a side chat starts in the main folder,
so in every store's folder: [What the lock does NOT do](#what-the-lock-does-not-do)), its shell has no
network (so on its own it cannot push, download or install) and none of the Codespace's secrets (the
commands it runs get only `PATH`, `HOME`, the locale and Codex's few other core variables:
`/etc/codex/managed_config.toml`), its web search reads only OpenAI's
cached index (`web_search = "cached"`, never a live fetch from the Codespace), and only the Stoily
tools for design, catalog, store settings and creating a store are enabled — every LIVE change
(creating a store, catalog, images, settings, publishing) asks you first, auto mode too; no domains,
DNS or members. The only MCP server is the kit's own `stoily` program: it passes Codex's calls on to
`https://api.stoily.com/mcp`, refuses any call that names another store than the folder's own (its
answer starts `stoily-kit refused`; the call never reaches Stoily). Pushing to GitHub is `save` (commits only
`stoily/` and `AGENTS.md` to the store's repo; the kit also saves by itself); downloading a page is `fetch-site`; photos, uploads and the
storefront check are `photos`, `upload-images` and `site-check`: in a terminal with auto mode off, programs YOU run (or approve when
Codex asks): `photos` and `upload-images` reach only their fixed hosts (`upload-images` only this
folder's committed store), `site-check` only the host its
command line names (and this store's own folder on Stoily's media CDN, where its images live). `check` proves the lock.

### The locked settings (`/etc/codex/requirements.toml`)

Codex's own settings (`~/.codex/config.toml`) are only defaults a person could change. The ones that
matter are also pinned by **`/etc/codex/requirements.toml`**, a file owned by root that the kit's Codex
reads on every start and runs under, whatever `~/.codex/config.toml`, a `-c` flag or `CODEX_HOME` says.
Codex does not refuse another value: it runs with the allowed one instead and says so at start
(`codex doctor` lists it as a startup warning). The kit installs it, the same for every org (one option
changes it: [`imageGeneration`](org-settings.md#imagegeneration), kit 3.53.0, turns the image tool on), and by default it
holds exactly these 9 lines of settings (the file also has `#` comment lines and blank lines, 41
lines in all; `check` proves it is byte-equal to the kit's own copy):

```toml
allowed_approval_policies = ["on-request"]
allowed_sandbox_modes = ["read-only", "workspace-write"]
allowed_web_search_modes = ["cached"]
[mcp_servers.Stoily]
identity = { command = "/usr/local/share/stoily-codespace/libexec/stoily" }
[permissions.filesystem]
deny_read = ["/workspaces/.stoily-kit/**", "~/.stoily-kit/**", "/workspaces/.stoily-codex/auth.json", "/workspaces/.codespaces/shared/.env-secrets", "/workspaces/.codespaces/shared/.user-secrets.json", "/workspaces/.codespaces/shared/user-secrets-envs.json", "/workspaces/.codespaces/shared/.env", "/workspaces/.stoily-copilot", "~/.claude", "~/.gemini"]
[features]
image_generation = false
```

That is: Codex always asks before leaving its sandbox, never runs without one, searches only the cached
web index, has the kit's `stoily` program as its ONLY MCP server (Codex names it **Stoily** since kit 3.16.1;
any other server is switched off), its sandbox cannot read the kit store (the Stoily sign-in, and the
GitHub token `go` publishes for the kit's programs), Codex's ChatGPT sign-in file
(`/workspaces/.stoily-codex/auth.json`; `~/.codex` is a link to `/workspaces/.stoily-codex`), the four
Codespaces secrets files in `/workspaces/.codespaces/shared` (kit 3.26, stoilyhq/stoily#4850), GitHub
Copilot's whole folder, `/workspaces/.stoily-copilot`, which holds Copilot's sign-in (kit 3.46.0), or the folders
with Claude's and Antigravity's sign-ins, `~/.claude` and `~/.gemini` (kits 3.48.0 and 3.50.0), and (kit
3.25.0, stoilyhq/stoily#4763) it has no image generation tool, whatever a ChatGPT plan offers, unless the
org turns it on ([`imageGeneration`](org-settings.md#imagegeneration), kit 3.53.0) (the kit's `~/.codex/config.toml`
also turns Codex's bundled `imagegen` skill off). Its ChatGPT entry hides the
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
`→ the stoily Feature installs it: ☰ Full Rebuild Container`.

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
  `CODEX_HOME` says ([TESTING.md](../TESTING.md) K8 checks the first; the second is Codex's hardcoded path, read from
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

### What the lock does NOT do

**Read this before you put two merchants or two agencies in one Codespace.**

- **Codex can READ** everything the Codespace user can (other store folders, for one) except the ten
  `deny_read` paths above: the kit store, Codex's ChatGPT sign-in file, the four Codespaces secrets
  files, GitHub Copilot's folder (kit 3.46.0), and Claude's and Antigravity's. Copilot's folder is hidden only from a command that
  starts while the folder exists, so where the org lists Copilot or sets no `agents` key `setup` makes it
  at every start and `go` before every Codex start; a Codex command already running when it first appears
  can read it until that command ends. The sign-in file is hidden only where setup made `~/.codex` its link to `/workspaces/.stoily-codex`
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
  itself asks (a click) only before `create_store` and `publish_all_drafts`. The other LIVE tools
  (store settings and language, categories, products, prices, product images, the logo, `create_image_upload`,
  `upload_image`, …) and every draft tool run with no Codex click: the only gate before a LIVE one is
  your yes in the chat, which Codex keeps by its rules, not by code. (For some shop settings, and for publishing on a
  newer Stoily, Stoily itself asks for a sentence you type.) Text that steers Codex (a fetched
  page, `source/`, `stoily/inputs/`, a tool answer) can therefore become a LIVE price, setting, logo or
  upload. Under `codex exec` those would run too (the rules call no live tool there: nobody can give
  the yes). What stays enforced: the click before creating a store and publishing, the tool allow-list,
  the kit's per-call store check (one store per folder; the lobby only lists stores and shows a card),
  the locked settings, and Stoily's own limits (publishing
  only a store before its launch; the daily upload quota).
- **A Codex that `go` starts never works in the main folder** (it holds every store folder): with no store open
  yet (`go` or `work` with no store) it starts in an empty `~/stoily-lobby`, where it can only list
  your stores and show a store's card.
- **The side chat, and a `codex` you type in the main folder, do start there.** The sandbox then lets its commands write
  in EVERY store's folder; only the rules keep it in the store the chat opened. The Stoily calls and the kit's programs
  stay on that one store.
- **A side chat runs the kit's PROGRAMS with no question, whatever `auto` says.** `save`, `photos`, `upload-images`,
  `site-check`, `shots`, `fetch-site` and `drive` run outside the sandbox, with their network and the Codespace's GitHub
  access, for the store the chat opened. So a chat that was misled can send that store's own files out, or call up any
  public web address, and nobody is asked first. `"auto": "off"` stops only `drive` there.
- **Auto mode (on by default; `"auto": "off"` turns it off) removes the human check on the kit's
  PROGRAMS in a terminal too.** Everything above about reading the command line before you approve stops applying to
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
- **What an org owner decides reaches Codex too:** where this Codespace's GitHub token goes, what the add-on adds to
  its rules, and which assistants run beside it ([What an org owner decides](org-owner.md#what-an-org-owner-decides)).

## GitHub Copilot

Every org is offered it, unless its owner left it out with `"agents": "codex"` ([The org's AI
assistants](org-settings.md#the-orgs-ai-assistants-agents)).

- **Copilot Chat in VS Code** works on one store in each chat, and only on a store that has a folder in this Codespace.
  Sign in to Stoily, and open a store for the first time, in an Antigravity, Claude or Codex side chat (or with `go`).
  It creates no store and publishes nothing. It runs none of the kit's programs and does not start the automatic save: its
  work goes to GitHub once you open a chat with one of the other three, type `go`, or start the Codespace again.
- **Copilot needs, for every member who uses it,** a Copilot plan or seat on their own GitHub account
  (Copilot Pro, or a seat the org owner assigns from Copilot Business or Enterprise) **and** the org's
  "Copilot CLI" policy turned on (the org owner turns it on in GitHub → Settings → Copilot). The kit
  cannot see either before a session: a Copilot session that ends in error within 30 seconds of its
  start gets one line, `Copilot did not open. The usual reasons: your GitHub account has no Copilot
  plan or seat (buy Copilot Pro, or ask the org owner for a seat), the org's "Copilot CLI" policy is
  off (the org owner turns it on in GitHub → Settings → Copilot), or your Copilot sign-in here is no
  longer valid (sign in again: copilot login).`
- **The Copilot sign-in is the person's own.** `go`'s step `4/6 sign in to GitHub Copilot` runs
  Copilot's own sign-in (a device code, or the browser: Copilot offers the choice) with the person's
  own GitHub account; the Codespace's GitHub token never reaches Copilot. Copilot keeps the sign-in in
  its folder, `/workspaces/.stoily-copilot/config.json` (the token in plain text where there is no
  system keyring; the kit reads only whether it lists an account, never a token), so it is kept across a Full
  Rebuild; deleting the Codespace deletes it. A sign-in
  that does not finish stops `go`: `❌ Stopped: GitHub Copilot sign-in did not finish`.
- **It stays beside the ChatGPT sign-in** (kit 3.46.0). No Codex start signs Copilot out, and no kit step removes
  Copilot's sign-in. Codex's sandbox cannot read it instead: the locked settings hide Copilot's whole
  folder, `/workspaces/.stoily-copilot`, from every command Codex runs ([The locked
  settings](#the-locked-settings-etccodexrequirementstoml)). Kits 3.44 and 3.45 signed Copilot out
  before every Codex start of `go`.
- **Folder trust** (kit 3.46.0). Copilot asks "Do you trust the files in this folder?" the first time
  it opens a folder. When the kit starts Copilot in the start folder or a store folder, it adds that
  folder (its real path) to Copilot's trusted folders, as Copilot's own "Yes, and remember" does, so
  Copilot does not ask there again: never a folder above it, a folder inside a store folder or the
  workbench. Copilot asks before its sign-in, so the first start in a fresh Codespace still asks once.
- **The kit starts Copilot only where the org is offered it.** Its one way to start Copilot is the kit's
  `copilot` command (`go` runs the same start); in an org that left Copilot out it says `Copilot is
  not one of this team's assistants.` and starts nothing. The list does not
  keep out the other assistants.
- **Copilot runs only in a Codespace.** The kit's Stoily server for Copilot reads the Codespace's
  GitHub token from a file in the kit store, and Copilot's locked settings keep its tools out of the
  kit store at one path only, `/workspaces/.stoily-kit`. So the kit starts Copilot only where the kit
  store is that folder, a real folder of yours (not a link, not another user's); elsewhere (a machine with no
  `/workspaces` keeps the kit store in `~/.stoily-kit`) it writes nothing and says `Copilot does not
  start here: the kit store <store> <why>, and the GitHub token of Copilot's Stoily server is kept in
  the kit store — Copilot's locked settings keep its tools out of /workspaces/.stoily-kit only (Copilot
  runs only in a Codespace).`
- **A store folder's own AI config is removed.** While the org lists Copilot by name (never in an auto
  org, so a team's committed `CLAUDE.md` or `.github/` files stay there), the kit's scrub also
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
- **It opens no brief and no new store.** Copilot cannot open with a brief (`go -b`: those are Codex's), in a store
  folder that has no store yet
  (only Codex can create one from a folder), in a folder that lies inside another repository or still holds an
  AI assistant's own config (above), or before it is installed: the first time, `go` waits for its install (at
  most 15 minutes).
- **Its lock is its own.** Copilot runs under the kit's own settings for Copilot (its
  locked settings, root's `/etc/github-copilot/managed-settings.json`, its sandbox, and the kit's one way
  to start it), which do not match Codex's in every point. Copilot's own read, edit and web tools run
  OUTSIDE its sandbox: only the permission rules of its locked settings stand between them and the kit's
  folder, Codex's sign-in and the Codespaces secrets files, and how those rules bind is measured only with
  a Copilot seat ([TESTING.md](../TESTING.md) track 13). The locked settings bind any Copilot on the
  machine, but passwordless sudo can remove them (the kit's start then refuses; a Copilot started
  another way runs with none), and the environment with no token holds only for a Copilot the kit
  starts. Copilot is offered neither `create_store` nor `publish_all_drafts`.
- **`check` shows Copilot's rows** where the org lists it by name, and in an auto org only while Copilot
  is in use here (`go --agent copilot`, a sign-in in the kit's Copilot folder, or the saved choice
  `copilot`): among them its install, its locked settings
  (`/etc/github-copilot/managed-settings.json`), its sandbox tools, its folder, its sign-in and the
  folders' own config. A broken Copilot row never stops Codex, and a broken Codex lock row (Codex's
  install, its settings, `/etc/codex`) never stops Copilot. Where the org
  left Copilot out, a Copilot sign-in kept in the Codespace is a ❌.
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
  `copilot-probe --run` (kit 3.46.0; in your own terminal, in the folder Copilot opens in) does
  `--plant`, the message and `--verify` in one step, with no message to type and no answer to give: it
  starts Copilot itself twice through the kit's start (`-p` with Copilot's read tool alone, then with
  its shell tool alone, asked to run `copilot-probe`), verifies, and removes what it planted:
  `copilot-probe --run: PASS|FAIL|UNDETERMINED (…)`, exit 0, 1 or 3. Measured 2026-12-15 against
  Copilot 1.0.125: its `-p` session writes no `tool.execution_*` events, so every `--run` row reads
  `????` and the run is UNDETERMINED, exit 3.
  [TESTING.md](../TESTING.md) track 13 uses `copilot-probe` in Copilot, then `--plant` and `--verify`.
