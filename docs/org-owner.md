# For the owner of an org

Setting up an org, giving its stores their GitHub repos, who pays, and how several people work side by side. The
settings themselves are in [The org's settings](org-settings.md).

## Set up an org (all on github.com)

You need a GitHub org for the store repos (one org per team, company or merchant group — whatever
separation you want: there is one Codespace setup per org, no groups inside it). The org gets its own
private repo **`<org>/codespace`**, made once from this repo with **Use this template**; every
Codespace of the org is created from THAT repo, never from `stoilyhq/codespace` (a Codespace can only
be given write access to repos of its own repo's owner). Inside a Codespace that repo's clone is
called the **workbench** (`/workspaces/codespace`). Every `<org>/store-<storeId>` repo the Codespace can see is a
store: there is no list to keep. (A repo named `client-…` or `stoily-store-…` is
[a store with an older name](stores.md#a-store-with-an-older-name-on-github), and is only warned about.) Keep the repos
in a GitHub **organization**: for a personal account GitHub lists only its PUBLIC repos, so a private
store repo there is found only once cloned (opened in that Codespace), and `check` says so.

```
 stoilyhq/codespace ── Use this template (once) ──▶ <org>/codespace (private)
   .devcontainer/devcontainer.json (template) ──updater, daily──▶ devcontainer.json
                                   <org>'s stoily.json ──┘        (generated)
   (the updater's steps are in stoilyhq/codespace; your copy only says when they run)
   ghcr.io/…/stoily:<major> (the kit) ──pulled on every create/Rebuild──┘
                       Codespace ─ stores/<storeId> ← <org>/store-<storeId>
```

0. Once per org: **a new org has Codespaces switched off.** Org Settings → Codespaces → General →
   **Codespaces access → Enable for all members** (or selected members) → Save. Leave Ownership on
   "User ownership" for "member pays" (see Billing).
1. github.com/stoilyhq/codespace → **Use this template → Create a new repository**: owner **`<org>`**,
   name **`codespace`**, **Private**.
2. Nothing to type: `"org"` in **`.devcontainer/stoily.json`** may stay `YOUR-ORG`, which means "the owner
   of this repo" (an org you rename later gets its new name by itself, at the next daily run). The other
   values (below) are optional. To set one: open the file → ✏️ edit → **Commit changes**.
3. Making the repo starts the **updater** (Actions → `stoily-update`, ~30 s), and so does every commit of
   `stoily.json`: it renders `.devcontainer/devcontainer.json` from the stoilyhq template and your
   `stoily.json` (the `<org>/*` Codespaces grant and the Feature's options) and commits it. Wait for that
   commit. If it did not run: Actions → stoily-update → **Run workflow**. If the org disables Actions, allow
   them for this repo; if it allows only selected actions, allow `stoilyhq/codespace` and GitHub's own
   (`actions/*`).
4. **Code → Codespaces → Create codespace**. Approve the repository access it asks for with
   **Authorize and continue** (write access to `<org>/*`, so it can push the store repos).
5. Nothing to type in the terminal: the first one sets the Codespace up and checks it, and asks for no sign-in
   (kit 3.62.0). Click your assistant's icon in the side bar, sign in there with your own account ([Which
   assistant](../README.md#which-assistant)), and write `open <store>`. At your first message the chat signs you in to Stoily as
   **Stoily Codespace**: open the link it shows, check
   that the page shows the same code, sign in, tick **"All my stores, including future ones"**
   and press **Authorize**; it finishes by itself (see [Sign-ins](sign-ins.md#sign-ins-chatgpt-and-stoily)). A `go`
   typed in a terminal makes
   the same sign-in. This works the same for any GitHub account, the `owner` or not.
   - No store open yet? Say **"open a store"** in the chat (the older "set up a client" still works).
     It lists your Stoily stores by number; answer with the number, the name or the domain. You see that store's
     name and main domain, and only a yes opens it. (A Codex that `go` started shows a card: the name, every domain, your
     role, the end of its id, and **"Is this the store? Say yes to open it."** A number or a name just shows a card.) If the store has no
     GitHub repo yet, the kit gives it one with no question (kit 3.21). In an org with a repo service
     (`repoService`, kit 3.22: [The org's repo service](#the-orgs-repo-service-kit-322)) the kit asks
     that service, which makes the store's private repo `<org>/store-<storeId>` and gives the org's
     `stores` team write on it; you need to be an org owner or in `stores` (otherwise the store stops:
     ask your org owner to add you to the `stores` team). Where
     no one can make it (the org has no repo service, the service is not set up in the org yet, a personal account), the
     store opens anyway and its work stays in this
     Codespace for now ([how to add the repo later](stores.md#a-store-kept-in-this-codespace-only)). (If two Codespaces of one
     org both open it before that org has its repo, only the first one's records can go there later.) Say "no GitHub repo" when you open a store to keep its work in this
     Codespace only (the store itself is in Stoily).
   - The store then opens, and its first line is **"You are working on `<name>` — `<domain>`"**.
     Say what you want built, in your own words: the assistant writes a plan (the intake), shows it to you,
     and builds once you approve it.
   - Every Codespace of the org picks the new store up at its next `sync` (once it has its repo).
     Later, type "continue `<store>`" (its name or domain) to go back to it.

   After a **Rebuild container** the first terminal sets the Codespace up again. Your Stoily sign-in is kept; where one
   is missing, the chat asks for it at your next message. You can always type `go` yourself.

Your copy also carries this repo's `test/` and docs: unused in your Codespace, and the test + release
workflows are switched off outside `stoilyhq/codespace`.
Delete them if you like, with `.github/stoily-render.js` and `.github/workflows/update-shared.yml` (your
updater uses the ones in stoilyhq/codespace); keep `.devcontainer/` and `.github/workflows/stoily-update.yml`.
(A copy made before 2026-12-28 has an updater of its own that needs its `.github/stoily-render.js`: keep that
file there. How to tell: [Updates and versions](updates.md#which-updater-your-copy-has).)

The kit's locks are on the assistants, not on people; who may do what is GitHub's (org membership and repo
permissions) and Stoily's (each person's role on each store).

## The org's repo service (kit 3.22)

A store's private repo `<org>/store-<storeId>` is made by the org's **repo service**: a small web
service with a GitHub App installed on the org, whose https address is `repoService` in the org's
`.devcontainer/stoily.json`. When a store has no repo yet, the kit sends the service the org, the
store id and this Codespace's `GITHUB_TOKEN`. That token can write every `<org>` repo you can write
(the template grants it `contents: write` on `<org>/*`: read [What an org owner
decides](#what-an-org-owner-decides)); the service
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
  `stoily.json` — in a [copy with an updater of its own](updates.md#which-updater-your-copy-has)
  only once that copy's `.github/stoily-render.js` accepts the key (an older one refuses it and the updater's run
  goes red: copy the current renderer first).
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
  - the service is not set up on the org yet (its GitHub App is not installed, the org has no
    `stores` team, or the service's operator has not added the org) → held: the store opens kept in this Codespace only and no repo is made in any
    other way:
    `✅ <folder> ready here — this org's repo service did not set up its GitHub repo (<code>: <what is missing>), so its work stays in this Codespace for now`;
    "create the repo" gives no GitHub link then: once an org owner finishes the setup, ask for the
    store's repo again from the lobby ("open a store");
  - GitHub refused this Codespace's token (expired) → stop;
  - the service is busy or down → the kit tries once more, then stops: try again later;
  - the kit cannot read `repoService` from GitHub → stop, nothing is sent anywhere;
  - no `repoService` set → no repo is made (since kit 3.23, before it Stoily made it), and the store is kept in this
    Codespace only:
    `✅ stores/<id> ready here — this org has no repo service set (repoService in the org's codespace repo), so its work stays in this Codespace; once an org owner sets one, ask for its GitHub repo again`.
  - GitHub says the repo is public, or internal → nothing is pushed: an org owner makes it private first.

  A "no GitHub repo" (or a no you gave before) still wins: nothing is sent to the service.

## What an org owner decides

Whoever can push to `<org>/codespace` decides these three things for everybody in the org.

- **An org owner decides where this Codespace's GitHub token goes** (kit 3.22). Anyone who can push
  to `<org>/codespace` (its default branch) can set `repoService` in `.devcontainer/stoily.json`, and
  when a store needs its repo the kit sends that address this Codespace's `GITHUB_TOKEN` (only that
  one: never `GH_TOKEN`, never your `gh` sign-in) — the token that can write every repo of the org
  you can write. The kit refuses anything but `https://` with no user or password in it, and follows
  no redirect; it does not judge WHO runs the service. So keep push on `<org>/codespace` to the org's
  owners (a base permission of none or read; never give the `stores` team push on it), and set `repoService`
  only to a service you trust. An assistant cannot change it: the kit reads it from GitHub,
  not from the workbench.
- **An org owner decides what an org add-on adds to the assistants' rules.** Anyone who can push to
  `<org>/codespace` (an org owner can, whatever the base permission) can set `addonRepo` in
  `.devcontainer/stoily.json`, and anyone who can push to that add-on repo writes text that every Antigravity, Claude, Codex and
  GitHub Copilot of the org reads with its rules ([Org add-on](org-settings.md#org-add-on-addonrepo)). The add-on can only ADD text,
  inside the kit's frame after the Stoily rules, a frame that says the Stoily rules win where the two
  disagree; it adds no yes word, tool, server or program. The kit's check on every call (this folder's
  store only) and the locked settings are not touched by it. But an assistant reads it as rules: keep push on
  `<org>/codespace` and on the add-on repo to people you trust, and name a tag (`@v1`), not a branch
  anyone can push to.
- **An org owner decides which AI assistants run.** Anyone who can push to `<org>/codespace` can set
  `agents` ([The org's AI assistants](org-settings.md#the-orgs-ai-assistants-agents)); `optin` is retired (kit 3.50.0:
  [`optin` and `runtime`](org-settings.md#optin-and-runtime)). An org with no `agents`
  key offers GitHub Copilot too (kit 3.45.0): `"agents": "codex"` leaves it out. Each assistant has a lock of its own,
  and they do not match in every point ([The assistants, one by one](assistants.md)).

## Billing: who pays for a Codespace

GitHub bills a Codespace either to the person who creates it or to the org that owns the repo. This
repo changes nothing about it; each org's owner chooses in the org's settings.

- **Member pays** (GitHub's default): the Codespace bills the GitHub account that creates it, against
  that account's own monthly Codespaces allowance and its own spending limit. Nothing to set up for
  billing — but the org must enable **Codespaces access** once ([Set up an org](#set-up-an-org-all-on-githubcom), step 0); each person
  manages their own usage, and a person out of allowance cannot start a Codespace.
- **Org pays**: org Settings → Codespaces → **Ownership: Organization ownership** (choose who may create
  org-billed Codespaces: all members or selected ones), and org Settings → Billing → set a Codespaces
  **budget / spending limit above $0** (orgs get no free hours; with a $0 limit members cannot create
  org-billed Codespaces). Optionally set policies (machine types, idle timeout, retention) — those
  need a paid GitHub plan.

Either way the template asks for at least the smallest machine (2 cores / 8 GB; `hostRequirements` is
a minimum, so a person can still choose a bigger one); idle Codespaces stop at the idle timeout and
stopped ones still bill storage until deleted.

## Several people, several Codespaces

- Each Codespace has its own sign-ins, to your assistant and to Stoily. A Stoily sign-in refreshes with
  ROTATION, so one copy in two live Codespaces logs one of them out at the first refresh.
- Write access is GitHub's: org members read the workbench and write the store repos GitHub lets
  them write (org → People → the member → repository access). The Codespace grant in `.devcontainer/`
  never exceeds the member's own permission.
- With a repo service, ONE `stores` team per org has write on every store repo the service made or
  adopted: there are no per-store teams, so everyone in `stores` can push every store of the org
  (keep merchants apart with separate orgs). The org owner decides who is in `stores`; the service
  never adds anyone. Offboarding: remove the person from the org (or from `stores`), and from each
  store in Stoily admin (a repo an owner granted them one by one keeps that grant until it is removed).
- An assistant opens without a brief; say "build `<brief>`" in a store's chat to start one (in a
  terminal: `go -b prompts/<brief>.md <folder>`, which opens Codex).
- Several people can work on the same store: every change is committed as the person who made it,
  and two changes to the same file are never merged: your version is kept on a `conflict/…` branch,
  your folder is left as it was, and an admin merges that branch into main on GitHub
  ([Who changed what](every-day.md#who-changed-what-and-undo)).
- The template's `hostRequirements` asks for at least 2 cores / 8 GB: the smallest machine is offered
  first, but a member can still pick a bigger (dearer) one; only a paid-plan org policy on machine
  types restricts it.

## Members' Codespaces

A member's terminal is the same as the owner's: the list, any assistant, the command line. When the Feature's
`owner` option names a GitHub login, two things are added in the Codespace of every other account, at the end
of an assistant started from the list: a store folder is saved to GitHub (`save`), and the minutes count
toward the day's `maxHours`. Past that cap a pick says `daily limit reached` and nothing opens until the
next UTC day. It is a soft cap: a side chat, or a command typed in the terminal, is not counted. The walls
that hold are GitHub's permissions (write on the `<org>/*` repos the person may write, never more) and each
person's role in Stoily; the hard cap on cost is the billing one (see [Billing](#billing-who-pays-for-a-codespace)). Org policies (idle timeout,
retention, machine types) need a paid GitHub plan.
No chat is recorded: recording was retired in kit 3.46.0
(see [Recording staff chats](org-settings.md#recording-staff-chats-kit-313)).
