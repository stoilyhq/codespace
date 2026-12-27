# Updates

How new versions reach your org and your Codespaces, and what older ones need.

## Updates and versions

The template pins the Feature's major version (`stoily:<major>`, the one in
`.devcontainer/devcontainer.json`): every Codespace creation and every **Rebuild container** pulls the
newest release of that major, so fixes reach every org with no change on your side.

**Kit 3.18 and later update themselves.** At each start (Codespaces menu → Stop, then open it again;
GitHub's idle stop counts too) the kit looks for a newer release of its major, downloads and checks it
in the background, and then switches to it by itself, also while a side chat is open (kit 3.63.0). That chat goes on in the
version it began with; a new chat has the new one (in Antigravity: after the window is loaded again). An assistant that
runs in a terminal still holds the switch back, and so does a chat that already saw one update since the last start:
then the new kit comes when they are closed, or at the next start, and the assistant (not Copilot) says once that you can stop the
Codespace and open it again. No rebuild; `check` shows where it is:

- `kit v<new> is live (…; previous v<old>)`: done (the next new terminal also says so once).
- `kit v<new> is downloaded; it applies at the next start, or at a go once nothing else of the kit runs`: downloaded
  and checked, waiting; nothing to do, or Stop/Start.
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

**The assistants' versions** come with the kit: each kit release brings one tested version of Antigravity, Claude,
Codex and GitHub Copilot, and nothing else updates them.

**A security update cannot wait.** This repo's `min-version` file names the oldest kit that may still open an
assistant from `go`. An older one installs the new kit first and says `A safety update is being installed (up to 3
minutes)…`. When the new kit is still not in place after that, `go` says `A safety update is needed first. Stop this
Codespace and open it again.` Where a kit cannot install itself at all, it asks for a Full Rebuild.

## Older Codespaces

### Store folders moved from `clients/` to `stores/`

Store folders live in `stores/` since kit 3.19. A Codespace made before that kept them in `clients/`:
its first start on kit 3.19 moves them to `stores/` by itself (`clients` stays a link to `stores`
for terminals that are still open in the old path) and says:

`✅ store folders moved: clients/ → stores/ (clients is a link to it)`

The kit's records for each folder (a store still waiting to be created, a repo answer) move with it:
they are copied to the folder's new place first, and once the move has worked the old copies are
removed. Never move the folders back by hand: the kit's records are filed under the folders' `stores/`
paths now, so a hand move back would leave the folders without them. A move the kit could not make waits for the next start, and `check`
says why.

### Coming from kit 1

Kit 1 had groups (`groups.txt`, `work <code>`, `go -g`); they are gone. To move an org to
kit 2, copy three files from stoilyhq/codespace into your `<org>/codespace` — `.devcontainer/stoily.json`,
`.github/stoily-render.js` and `.github/workflows/stoily-update.yml` — set `"org"` (and your old
Feature options) in `stoily.json`, commit, then Actions → stoily-update → **Run workflow**. Then in
each Codespace: `git -C /workspaces/codespace checkout -- groups.txt` first (kit 1's `go` edited it
without committing, and that local edit would stop the `git pull`), then `git pull` + Rebuild
container. Delete `groups.txt` from the repo only after EVERY Codespace of the org has been rebuilt
(a kit-1 Codespace still reads it; a newer kit does not look at it). Old `tmux -L <group>`
servers die with the Rebuild; `work` opens the one session `stoily`.
