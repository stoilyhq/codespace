# The org's settings (`stoily.json`)

Every setting an org can make, in one file: `.devcontainer/stoily.json` in `<org>/codespace`. Only `org` is needed. How a
change reaches your Codespaces: [Updates](updates.md).

## Feature options

They live in your **`.devcontainer/stoily.json`**; the updater copies them into the Feature's
options in `devcontainer.json` (never edit that file: the next render replaces it).

**A change of `owner`, `maxHours`, `galleryRepo` or `auto` needs no Rebuild (kit 3.69.0).** Commit it on github.com; each
Codespace of the org takes it at its next start. (After another `galleryRepo`, a `gallery` folder of the old repo stays as it
is; one ⚠ line says so. Move that folder away, and the next start gets the new one.)

```json
{
  "org": "your-org",
  "owner": "",
  "maxHours": "6",
  "galleryRepo": "",
  "auto": "",
  "record": "",
  "recordDays": ""
}
```

| Option | Default | Meaning |
|---|---|---|
| `org` | (required) | GitHub org of the store repos; the updater also writes the `<org>/*` Codespaces grant from it (`check` fails if the two ever differ). `YOUR-ORG` = the owner of this repo; a [copy with an updater of its own](updates.md#which-updater-your-copy-has) waits until you replace it. |
| `clientPrefix` | (none) | Retired: leave it out. A store's repo is `<org>/store-<storeId>`, whatever it says. An org that still sends it keeps working. What is left of it (kit 3.66.0): with a value other than `client-`, a repo named `<org>/<clientPrefix>…` counts as [a store with an older name](stores.md#a-store-with-an-older-name-on-github) too, and gets the same warning as `client-…` and `stoily-store-…`. No such repo is opened, saved to or made. |
| `owner` | `""` | GitHub login of the org owner. Every terminal is the same for everyone; in a Codespace of any other account, the end of an assistant started from the terminal's list also saves the store to GitHub and counts toward `maxHours` ([Members' Codespaces](org-owner.md#members-codespaces)). Empty = no one is counted. Optional: nothing needs it set. |
| `maxHours` | `""` | Soft daily cap (whole hours, UTC day) on the assistants a member starts from the terminal's list. Side chats are not counted. Empty = none. |
| `galleryRepo` | `""` | The org's design gallery ([GALLERY.md](../GALLERY.md)), cloned into `<workbench>/gallery` by `sync` when it exists and this Codespace can read it (otherwise skipped without a word). Empty = `<org>/gallery`; a repo name in the org, or `owner/name`. |
| `auto` | `""` | **Auto mode is on by default.** It is about a Codex that `go` started in a terminal; a side chat runs the kit's programs by itself either way (only `drive` needs auto mode there too). `""` (the default) or `"on"` = auto mode: you type one sentence and Codex does the rest — `go` runs the kit's programs it asks for, Codex asks no clarifying questions besides which store (and its card's yes), a new store's name, the repo question (only to bring back a store kept out of GitHub, kit 3.21), which waiting store and the intake's plan (otherwise it picks a default and writes each choice under "Choices" in `stoily/progress.md`), and `go` keeps the Codespace awake while Codex works. Every LIVE change still asks for your yes in the chat, auto mode too (the demo brief's NEW products excepted), and so does an undo ("undo that"); a conflict is settled by an admin on GitHub, never by an assistant. `"off"` = Codex also asks before every kit program, and a store is opened in the terminal; the Stoily tools ask the same in both modes (your yes in the chat; Codex's own click only before `create_store` and `publish_all_drafts`, kit 3.16.1) (needs kit 3.9 or later; a [copy with an updater of its own](updates.md#which-updater-your-copy-has) needs this repo's current `.github/stoily-render.js` too: an older one refuses `"off"`). Nothing else is accepted. Read [Auto mode](terminal.md#auto-mode-on-by-default) and the auto paragraph in [What the lock does NOT do](assistants.md#what-the-lock-does-not-do). |
| `record` | `""` | **Retired in kit 3.46.0: accepted and ignored.** No kit records or uploads a chat. The updater still checks the value (`""`, `"on"` or `"off"`; nothing else is accepted) and still writes `"on"` into the Feature's options (`""` and `"off"` write nothing). A Codespace built with `"on"` shows one ⚠ in `check`, never a ❌, until the org drops the key and the Codespace is rebuilt. An org can drop `record` and `recordDays` ([Recording staff chats](#recording-staff-chats-kit-313)). |
| `recordDays` | `""` | **Retired in kit 3.46.0: accepted and ignored.** Still checked (empty, or whole days `1`–`999`) and written only with `"record": "on"`. |
| `repoService` | `""` | The https address of the org's repo service ([The org's repo service](org-owner.md#the-orgs-repo-service-kit-322)), which makes a new store's private repo. **Not a Feature option:** the updater checks it and never writes it into `devcontainer.json`; the kit (3.22 or later) reads it from `<org>/codespace`'s `stoily.json` on GitHub when a store needs its repo, so a change needs no Rebuild. Empty = no service: no repo is made, and the store is kept in this Codespace (kit 3.23). Only `https://<host>[:<port>][/<path>]`: no user or password, no query, no fragment, no space, `'` or control character, and a `%` only as a `%XX` escape (the kit's own check refuses the same). A [copy with an updater of its own](updates.md#which-updater-your-copy-has) needs this repo's current `.github/stoily-render.js` first (an older one refuses the key and the updater's run goes red). Whoever can push to `<org>/codespace` controls where the Codespace's GitHub token is sent: read [What an org owner decides](org-owner.md#what-an-org-owner-decides). |
| `addonRepo` | `""` | The org add-on ([Org add-on](#org-add-on-addonrepo)): `owner/name` or `owner/name@ref` (a branch or tag) of a small repo whose `rules.md` and skills the kit ADDS to the rules of Antigravity, Claude, Codex and GitHub Copilot, inside the kit's frame (the Stoily rules win). **Not a Feature option:** the updater checks it and never writes it into `devcontainer.json`, and it adds no Codespaces grant; the kit reads it from `<org>/codespace`'s `stoily.json` on GitHub at every setup, so a change needs no Rebuild. Empty = no add-on. Name a repo of the same owner as `<org>/codespace` (a private repo of another account is skipped with one ℹ line). A [copy with an updater of its own](updates.md#which-updater-your-copy-has) needs this repo's current `.github/stoily-render.js` first (an older one refuses the key and the updater's run goes red). Whoever can push to `<org>/codespace` or to the add-on repo writes text those assistants read as rules: read [What an org owner decides](org-owner.md#what-an-org-owner-decides). |
| `agents` | `""` | The org's AI assistants ([The org's AI assistants](#the-orgs-ai-assistants-agents)), which decides only whether GitHub Copilot is offered: `""` (the default: it is), `"codex"` (it is not), `"copilot"`, `"codex,copilot"` or `"copilot,codex"`; nothing else is accepted. **Not a Feature option:** the updater checks it and never writes it into `devcontainer.json`; the kit reads it from `<org>/codespace`'s `stoily.json` on GitHub at every setup, so a change needs no Rebuild. Copilot needs a Copilot plan or seat on each member's own GitHub account and the org's "Copilot CLI" policy on, and connects directly (no egress proxy). A [copy with an updater of its own](updates.md#which-updater-your-copy-has) needs this repo's current `.github/stoily-render.js` first (an older one refuses the key and the updater's run goes red). |
| `optin` | `""` | **Retired in kit 3.50.0: accepted and ignored** (Antigravity is built in). Assistants the org opted into beyond `agents` ([`optin` and `runtime`](#optin-and-runtime)): up to 16 lowercase names (`a`–`z`, `0`–`9`, an inner `-`; at most 32 characters each), comma-separated, each at most once, never `codex` or `copilot` (those go in `agents`). **Not a Feature option:** the updater checks its shape only and never writes it into `devcontainer.json`; a kit that does not read it ignores it. An opted-in assistant may run with weaker isolation than Codex. A [copy with an updater of its own](updates.md#which-updater-your-copy-has) needs this repo's current `.github/stoily-render.js` first (an older one refuses the key and the updater's run goes red). Whoever can push to `<org>/codespace` controls which assistants the org's Codespaces run: read [What an org owner decides](org-owner.md#what-an-org-owner-decides). |
| `imageGeneration` | `""` | Codex's image generation tool ([`imageGeneration`](#imagegeneration)): `""` (the default) = Codex's image tool off; `"on"` = on for this org; nothing else is accepted (a kit that reads another value anyway keeps the tool off). **Not a Feature option:** the updater checks it and never writes it into `devcontainer.json`; the kit (3.53.0 or later; an older kit ignores it, so the tool stays off) reads it from `<org>/codespace`'s `stoily.json` on GitHub at every setup, so a change needs no Rebuild and takes effect at the next Codex start. It turns on the tool only: say in your org add-on's rules when a generated image is right. A [copy with an updater of its own](updates.md#which-updater-your-copy-has) needs this repo's current `.github/stoily-render.js` first (an older one refuses the key and the updater's run goes red). |
| `runtime` | none | A JSON object of at most 4096 bytes for later run-time settings ([`optin` and `runtime`](#optin-and-runtime)): the updater checks only that it is such an object and never writes it into `devcontainer.json`. A [copy with an updater of its own](updates.md#which-updater-your-copy-has) needs this repo's current `.github/stoily-render.js` first (an older one refuses the key and the updater's run goes red). |
| `codexVersion` | the kit's tested Codex | The `@openai/codex` npm version installed into the image (the Feature's option; not in `stoily.json`). The default is the version this kit release was tested with (a newer one only once it has been out 72 hours and passed the kit's tests), so a Codespace gets a newer Codex with a newer kit: on create or Full Rebuild, and a kit 3.18+ Codespace at its next start ([Updates and versions](updates.md#updates-and-versions)). `latest` takes the newest. A version below `0.167.0` fails the build: an older Codex does not enforce the locked settings. |

An invalid value fails the updater's run (nothing is committed; the run's log names the value); an
invalid option that reaches the Codespace fails its build with the option's name. Fix it and rebuild.

## The org's AI assistants (`agents`)

Antigravity, Claude and Codex come with the kit in every org, as equals. `agents` in `<org>/codespace`'s
`.devcontainer/stoily.json` decides one thing only: whether GitHub Copilot is offered beside them.

| `"agents"` | GitHub Copilot |
|---|---|
| `""` or no key (the default) | offered |
| `"copilot"`, `"codex,copilot"`, `"copilot,codex"` | offered (the order means nothing any more) |
| `"codex"` | not offered |

- **Exactly these five values.** No space, each name at most once, nothing else: any other value fails
  the updater's run (nothing is committed; the run's log names the value), and a kit that reads one
  anyway offers no Copilot and says so in one ⚠ line.
- **Not a Feature option.** Like `addonRepo`, the updater checks it and never writes it into
  `devcontainer.json`; the kit reads it from `<org>/codespace`'s `stoily.json` on GitHub at every setup,
  so a change needs no Rebuild. In a [copy with an updater of its own](updates.md#which-updater-your-copy-has)
  set it only once that copy's `.github/stoily-render.js` accepts the key (an older one refuses it and the updater's
  run goes red: copy the current renderer first). A kit that
  does not know the key ignores it and offers no Copilot
  ([Updates and versions](updates.md#updates-and-versions) says how a new kit reaches a Codespace).
- **What a member needs for it,** and how it runs: [GitHub Copilot](assistants.md#github-copilot). The measurements with
  a Copilot seat are [TESTING.md](../TESTING.md) track 13.
- **Which one opens.** Side chats: the one you click. In a terminal: [A new terminal](terminal.md#a-new-terminal).
- **Chat recording does not keep Copilot out.** Recording was retired in kit 3.46.0 ([Recording staff
  chats](#recording-staff-chats-kit-313)): Copilot starts in any org that is offered it.

### `optin` and `runtime`

**`optin` is retired (kit 3.50.0):** Antigravity is built in for every org and member, so a kit from
3.50.0 on ignores `optin`. An org can drop the key, and keeping it changes nothing (the updater still
checks its shape, so a copy that sets it never goes red). What follows is the shape it checks.

`optin` names assistants the org opts into beyond `agents`: up to 16 lowercase names (`a`–`z`, `0`–`9`
and a `-` inside a name, never first or last; at most 32 characters each), comma-separated, each at most
once; `""` or no key = none. Never `codex` or `copilot`: those go in `agents`, which keeps exactly its
five values above. `optin` only adds to `agents`; a kit that does not read `optin` ignores it, so there
`agents` alone decides. An assistant you opt into may run with weaker isolation than Codex, and whoever
can push to `<org>/codespace` controls this list: read [What an org owner decides](org-owner.md#what-an-org-owner-decides). `runtime` is a JSON
object of at most 4096 bytes kept for later run-time settings. The updater checks only their shape (a
bad `optin`, or a `runtime` that is not such an object, fails its run like a bad `agents`) and never
writes either into `devcontainer.json`, so setting them changes no render and needs no Rebuild. In a
[copy with an updater of its own](updates.md#which-updater-your-copy-has) set them only once that copy's
`.github/stoily-render.js` accepts them (an older one refuses the key and the updater's run goes red).

### `imageGeneration`

This setting is about Codex alone: `imageGeneration` turns on its image generation tool for every Codespace of the org. It is **off by
default**: with no key, or `""`, Codex has no image tool, whatever a ChatGPT plan offers ([The locked
settings](assistants.md#the-locked-settings-etccodexrequirementstoml)); `"on"` turns it on.

- **Exactly two values.** `""` (or no key) = off, `"on"` = on. Any other value (`"off"`, `"ON"`, `"yes"`,
  a space, a value that is not a string) fails the updater's run (nothing is committed; the run's log
  names the value), and a kit that reads one anyway keeps the tool OFF.
- **Not a Feature option.** The updater checks it and never writes it into `devcontainer.json`; the kit
  reads it from `<org>/codespace`'s `stoily.json` on GitHub at every setup, so a change needs no Rebuild
  and takes effect at the next Codex start. It needs kit 3.53.0 or later: an older kit ignores the key,
  so the tool stays off there ([Updates and versions](updates.md#updates-and-versions) says how a new kit reaches a
  Codespace). A [copy with an updater of its own](updates.md#which-updater-your-copy-has) needs this repo's current
  `.github/stoily-render.js` first (an older one refuses the key and the updater's run goes red).
- **It turns on the tool only.** Nothing tells Codex when to use it: say in your org add-on's
  `rules.md` ([Org add-on](#org-add-on-addonrepo)) when a generated image is right for a store, and when
  it is not.
- **Undo:** remove the key (or set it to `""`) and commit; the tool is off again at the next Codex start.

The measurements are [TESTING.md](../TESTING.md) track 14.

## Org add-on (`addonRepo`)

Since kit 3.25.0 an org can ADD its own standing rules and playbooks to the assistants in its Codespaces: an **add-on**, a
small GitHub repo named by `addonRepo` in the org's `.devcontainer/stoily.json`. Antigravity, Claude (kit 3.69.0), Codex
and GitHub Copilot read its rules. The kit adds its
`rules.md` to the locked rules it writes for them (Codex's are in `~/.codex/AGENTS.md`, the file this page names), after the
Stoily rules and inside a frame of the kit's own, and installs its skills (playbooks an assistant opens when a task
needs one: SEO, a country's shop conventions …) into `~/.agents/skills`. Claude has both in its own home:
`~/.claude/rules/stoily-addon.md`, and links to the same skills in `~/.claude/skills`. A sample add-on is in
[docs/addon-example/](addon-example/).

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
 (Claude: ~/.claude/rules/stoily-addon.md
  and ~/.claude/skills/<name>)
```

- **The key:** `"addonRepo": "owner/name"` (the repo's default branch) or `"owner/name@ref"` (a branch or
  tag: `@next`, `@v1`); `""` or no key = no add-on. The owner is a GitHub login; the name is letters,
  digits, `.`, `_` and `-` (not `.`, no `..`, not ending `.git`); the ref is letters, digits, `.`, `_`,
  `-` and `/`, starts with a letter or digit, has no `..`, `//` or `/.`, does not end in `/` or `.`, and
  no part of it ends `.lock`. Anything else fails the updater's run (and the kit skips it). Like `repoService` it
  is **not a Feature option**: the updater checks it and never writes it into `devcontainer.json`, it
  adds no Codespaces grant, and the kit reads it from `<org>/codespace`'s `stoily.json` on GitHub at
  every setup (a Codespace's start, `go`'s first step), so a change needs
  no Rebuild. In a [copy with an updater of its own](updates.md#which-updater-your-copy-has) set it only once that
  copy's `.github/stoily-render.js` accepts the key (an older one refuses it and the updater's run goes red: copy the
  current renderer first). A kit that does not know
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
  | `rules.md` | standing rules, added to the assistants' rules | 8192 bytes |
  | `addon.json` | `{"name": "…", "version": "…"}` (these two keys only), shown by `check`; no file = the repo's name, version `unversioned` | 1024 bytes |
  | `skills/<name>/SKILL.md` | one playbook per folder, installed as a skill | 32768 bytes each, 12 skills |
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
  cannot reach an assistant's settings, the locked settings, the Stoily tools, what needs your yes or the
  kit's programs. While an add-on is in use (or until the kit has cleaned up after one), the kit owns
  `~/.agents/skills` and `~/.codex/skills`: a skill in either that the kit did not install is moved aside
  next to it, never deleted (Codex's own `~/.codex/skills/.system` is left alone), into
  `~/.agents/.stoily-set-aside/<time>/` or `~/.codex/.stoily-set-aside/<time>/` (move the folder back to
  undo); a skill that cannot be moved is named, with the `mv` to run by hand. With no add-on the kit leaves
  those folders exactly as they are. In `~/.claude/skills` your own skills stay; only one with the same name as a skill of
  the add-on is moved, to `~/.claude/.stoily-set-aside/<time>/`.
- **Branches and tags (`@ref`).** The kit reads the ref again at every setup. Work on a `next` branch and
  try it from a Codespace that names `@next`; for daily work name a tag (`@v1`). A tag is only as fixed as
  the people who can push to the add-on repo keep it; a 40-character commit sha (`@<sha>`) is the form
  nobody can move. Moving the `v1` tag to a
  newer commit reaches every Codespace that names `@v1` at its next setup; a change people must opt into
  gets a new tag (`v2`), and the key moves when they are ready. A commit that breaks a rule is skipped
  (the kit does not fall back to the copy it read before), so naming a tag keeps a mistake on `next`
  away from daily work.
- **When it cannot be read, the assistants still start.** Setup (and `go`'s first step) prints at most one
  ℹ line (a ⚠ line may also name a skill it could not install or move), and they start on the Stoily
  rules alone; it is never a stop:
  `ℹ org add-on <key>: skipped — <why>; the assistants run on the Stoily rules alone`
  — `<why>` is, for example, `GitHub answers "not found" with this Codespace's token (no such repo or
  ref, or a private repo of another account)` (for a repo of your own org it says instead that there is no such repo or
  ref, or that this Codespace's GitHub access does not cover the org's repos, and what to click),
  `the repo or ref holds no commit`, `"addonRepo" is not owner/name or owner/name@ref` (the key printed as `(not valid)`), or the first rule a file breaks,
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

### Make an add-on repo

A publisher does this once:

1. On github.com, in the org that owns `<org>/codespace`: **New repository**, private, holding only
   the add-on (for example `<org>/addon`), with a branch `next`.
2. In a shell terminal of one of the org's Codespaces: clone it, `git switch next`, and copy in the four
   files of [docs/addon-example/](addon-example/) (in stoilyhq/codespace); write your own rules and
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

## Recording staff chats (kit 3.13)

**Retired in kit 3.46.0.** No kit records or uploads a chat, Codex's or Copilot's, in any Codespace,
and `go` prints no notice. `record` and `recordDays` in `stoily.json` are still accepted and checked,
and change nothing, so an org can drop them ([Feature options](#feature-options)).

- **A Codespace built with `"record": "on"`** keeps that setting until a Rebuild after the org dropped
  it, and its `check` shows one ⚠, never a ❌: `chats: recording was retired in kit 3.46.0 — nothing is
  recorded or uploaded here (this Codespace was built with "record": "on")`, with the fix `the org's
  stoily.json can drop "record" and "recordDays"; once it has, this line goes at the next Rebuild`.
- **The Codespace's own copy,** `/workspaces/.stoily-chats`, is removed by `go` and by a full `sync`,
  with one line: `removed <path> (chat recording was retired in kit 3.46.0)`.
- **`<org>/chats` is not touched.** The chats already there stay until the org deletes the repo, the
  only full purge.
- **No "review chats" any more:** the assistants' rules no longer carry that passage. Review reads the history of the
  store's changes instead ([Who changed what, and undo](every-day.md#who-changed-what-and-undo)).
