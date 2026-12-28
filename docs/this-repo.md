# This repo

What this public repo is, and how to change it.

## This repo and the kit

This repo is **the starter**: a GitHub template repository. **Use this template** gives your org its
own `<org>/codespace` repo (`.devcontainer/stoily.json` with your org's values, the `devcontainer.json`
rendered from it, the workflow that calls the updater, `.gitignore`, `prompts/`).

Everything that runs inside the Codespace — the assistants, their settings, the rules and [the
programs](terminal.md#the-programs) — comes from **the kit**, the [Dev Container Feature](https://containers.dev/implementors/features/)
`ghcr.io/stoilyhq/codespace/stoily`, which that devcontainer.json pulls on every Codespace creation
and every **Rebuild container** (kit 3.18+ also updates itself at a start). The Feature is published by Stoily; its source is not public. The
org's updater re-renders its `devcontainer.json` from the latest tested template, so every org stays
current with nothing to copy.

```
 stoilyhq/codespace (this repo, public, Template repository)
 ├─ .devcontainer/  prompts/   the STARTER → "Use this template"
 │   devcontainer.json  the TEMPLATE (Feature :<major>, YOUR-ORG)
 │   stoily.json        your org's values (org, owner, …)
 ├─ .github/workflows/stoily-update.yml   in an org's copy:
 │   │              WHEN to update (daily, a stoily.json commit)
 │   └─ calls ▶ .github/workflows/update-shared.yml   HERE, @main:
 │                  the UPDATER, for every org; it runs
 │                  .github/stoily-render.js of the last release
 └─ .github/workflows/test.yml release.yml + test/
                  the template's tests — run ONLY here

 ghcr.io/stoilyhq/codespace/stoily:<major>   the KIT (Feature)
   the assistants, their settings, the rules, go work save
   sync check …   (published by Stoily)
        │
        ▼
 <org>/codespace (yours, private)    <org>/store-<storeId> (one per store)
 ├─ .devcontainer/stoily.json         ├─ AGENTS.md  STORE_ID+NAME+HOST
 │    YOU edit                        ├─ stoily/    snapshots: what was
 ├─ .devcontainer/devcontainer.json   │             changed, before and
 │    GENERATED: Feature + <org>/*    │             after
 ├─ prompts/     your own briefs      └─ source/    fetched pages,
 └─ stores/<storeId>/                               never committed
      ← every store repo, cloned by sync
```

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
  `if: github.repository == 'stoilyhq/codespace'` (never in an org's copy), both updater files
  (`stoily-update.yml` and `update-shared.yml`) by `if: github.repository != 'stoilyhq/codespace'` (only for an
  org's copy: here `devcontainer.json` IS the template). `test/run` pins all of them.
- **`update-shared.yml` is live at the merge, for every org that calls it**, because they name it `@main`: unlike
  the template and the renderer, which they take from the last green release, it does not wait for one. It
  writes in their repos with their token. So try a change from another org's repo first: on a branch there, let
  its `stoily-update.yml` name `@<the commit of your branch here>`. Never rename or delete the file. It may meet
  the renderer of an older release, so it calls it only in the two ways every release knows (`--org`, `--source`).
- The strings `agents` takes are ONE table on two sides: `test/run`'s block "agents table (I-C14)" (the
  renderer's) and the kit's own tests (`internal/orgagents`), each citing the other. No test reads the
  other side's copy, so a change to the table is made in both, in the same release window. A mismatch
  fails safe: a value the renderer takes and the kit does not offers no Copilot (one ⚠ line), and a value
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
