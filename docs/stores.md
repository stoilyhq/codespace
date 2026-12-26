# Stores and their GitHub repos

How a store comes into a Codespace, where its work is kept, and what happens to older repos. "The lobby" on this page
is a Codex that `go` started in a terminal with no store open.

## A new store

With "All my stores, including future ones" ticked at sign-in, a store you are added to later is
on your connection at once — no new sign-in. A store whose owner removes you drops off at once.

**A brand-new store** is made in Stoily admin: store menu at the top → **Create New Store**. Then write `open <store>`
in a chat. A chat that does not find the new store was signed in without "All my stores": it offers a new sign-in, so
tick the box this time. Only a Codex that `go` started can also make the store itself
([below](#a-store-codex-creates)).

**A store that exists:**

1. The merchant invites your Stoily account as Editor in Stoily admin (Admin if you will manage its
   catalog) and you accept from the email. Never ask a merchant for their password; there are no member tools.
2. In a chat: `open <store>`, or **"open a store"** to pick from a list by number (the new one included). It shows
   the store, and after your yes a store with no GitHub repo yet gets
   `<org>/store-<storeId>` (kit 3.21: no question; made by the org's repo service,
   which needs you to be an owner or in `stores` — [The org's repo service](org-owner.md#the-orgs-repo-service-kit-322)),
   and every Codespace of the org clones it at its next `sync`; "no GitHub repo" keeps the store's work in this
   Codespace only (below). (The assistant reads every page of `list_stores` by itself, 100 stores a page.) A store that
   already has a repo (`store-<storeId>` or `stoily-store-<storeId>` on GitHub, or a `client-<name>` folder
   already cloned here) is opened as it is: no question, never a second repo. With
   `"auto": "off"`, in a terminal: `codex exec "call list_stores"` → the store id and its main domain
   → `open-store <storeId> <host>` (its repo by default; `--repo no` keeps it here only).

**A store folder is bound to ONE store, forever** (its `STORE_ID`). The store's name and main domain
can change: the kit reads them from Stoily at the start of every session and writes the new values
in `AGENTS.md` by itself (the repo's GitHub description shows them too, where GitHub lets the
Codespace set it). Never edit those lines: `save` refuses a change to `STORE_ID`, `NAME` or `HOST`,
and `upload-images` / `site-check` refuse a folder whose history ever bound it to another store, or
whose `AGENTS.md` they cannot read the one strict way.

If you signed in with ticked stores instead (up to 50), a new store needs a new Stoily sign-in with
ALL its stores ticked — or sign in once more and tick "All my stores"
([the sign-in, step by step](sign-ins.md#sign-ins-chatgpt-and-stoily)).

### A store kept in this Codespace only

That is a store with "no GitHub repo", or one whose repo no one could make: the org has no repo service, or its service
is not set up yet. The store itself is in Stoily as
usual; its work here (snapshots, `stoily/progress.md`) stays in its folder. `save` commits it
here and says so in one ℹ line,
`ℹ stores/<folder>: kept in this Codespace only — no GitHub repo yet; say "create the repo" in its chat`;
`sync` leaves it alone, and the org's other Codespaces do not see it.

To add the repo later, say **"create the repo"** in that store's chat. The assistant never builds the link
itself: it runs `save --repo-link` (in a terminal with auto mode off it asks you first), which checks GitHub for both
of the store's repo names and the folder's own repo again, saves nothing, and prints ONE line that
it passes on:
- none of them exists → `save: create <org>/<repo> on GitHub with this link: <link>`, the link the
  kit stored when the store was opened (never rewritten; `<repo>` is the repo the folder's origin
  names). Open it, leave the repository EMPTY (untick **Add a README file**), click **Create
  repository**, then say "done": the assistant runs `save "repo created"`, which sends the work there, and
  every Codespace of the org picks the store up at its next `sync`;
- the folder's own repo exists already →
  `save: this store's repo is <org>/<repo> — it is on GitHub now: save "repo created" sends this folder's work there`
  (no link);
- the store's OTHER name exists → `save: this store's repo is <org>/<other> — this folder's origin is <org>/<repo>: no link; tell an admin`;
- GitHub could not be checked → `save: could not check GitHub for <org>/<name> (<why>) — nothing was created; try again`;
- a store that has its repo already → `save: this store's repo is <org>/<repo> — nothing to create`.

The first save into a repo made that way checks the store's other name once more: when it is a
different repo, `save` stops, pushes nothing and says
`save: <org>/store-<storeId> and <org>/stoily-store-<storeId> are two repos for the same store — nothing was changed; tell an admin which one to keep`;
when GitHub cannot say, it says
`save: could not check GitHub for <org>/<name> (<why>) — nothing saved; run save again`.
A repo made with a README is refused by `save`, which prints
`save: <org>/<repo> on GitHub was made with a README (one first commit, none of this store's work) — nothing was pushed and nothing on GitHub changed; delete that repo on GitHub only if you made it just now for this store, and create it again EMPTY (leave "Add a README file" unticked), then run save again`.
Any other history GitHub's repo has that this folder lacks (another Codespace's work, a push that
raced yours) gives
`save: <org>/<repo> on GitHub shares no history with this folder — nothing was pushed and nothing on GitHub changed; tell an admin (it may hold another Codespace's work)`:
never delete that repo. The kit never creates that repo itself after a no: your click is the yes.

In an org whose repo service is missing or not set up yet, that line gives no link: once an org owner has set the
service up, ask for the store's repo again from the lobby ("open a store").

### A store Codex creates

Codex alone can make a store by itself, and only a Codex that `go` started in a terminal (a side chat, Codex's
included, cannot).

It is for a demo, or a new shop you build from one ask. Say it in the lobby —
"set up a new store: `<what you want>`" or "create a store called `<name>`". Codex asks the store's
name when you gave none ("What should the new store be called?"); its work goes to a private GitHub
repo with no question (kit 3.21; say "no GitHub repo" in the same sentence to keep it here only). The new folder has no store yet (`STORE_ID: pending`, a folder `stores/new-…` that stays in
this Codespace); Codex's first live change is ONE `create_store` under that name (it asks first, with
the name, currency, locale and timezone). Once the store is made the kit links the folder to it by
itself — writes its id, name and domain into the folder's `AGENTS.md` — and the org's repo service makes `<org>/store-<storeId>` (where it cannot, or after a
"no GitHub repo", the folder stays in this Codespace only: above) —
and Codex builds it; the next `go` renames the folder to `stores/<storeId>`. If Codex closes before
the new store is finished (a restart, a closed terminal), say "done" (or "continue `<name>`") in the
lobby: it reopens that `stores/new-…` folder and carries on from `stoily/progress.md`. If the
store was already made, Codex reads it (`get_store`) and never creates a second one. If the kit's
records for such a folder ever name two different stores, the kit makes no store and links the folder
to neither, and Codex says the kit's line and stops there:
`⚠ stoily-kit: this folder's kit records name two different stores (<id-a> and <id-b>) — it makes no store and links to neither; tell an admin`
(an admin decides which store the folder belongs to). With `"auto":
"off"`, in a terminal: `open-store --pending --name "<name>"` (add `--repo no` to keep it in this
Codespace only), then `go -b <brief> <the folder it printed>` (`go`
never picks a pending folder by itself: name it), or, with no brief of your own, `go -b intake <the folder it printed>`.

On the way it does its research (web search), then `create_store`, catalog, photos, logo, theme, settings, pages and
menus, and at the end `publish_all_drafts` (asks first; only before the store's launch) and `site-check`.

### Older store repos

Repos with an older name keep working as they are. They open, save and upload as before:

- `<org>/stoily-store-<storeId>` (kit 3.15 to 3.18), cloned into `stores/<storeId>/`;
- `<org>/client-<name>` (before kit 3.10), cloned into `stores/<name>/`.

Kits 3.10 to 3.14 already used today's name, `<org>/store-<storeId>`.

Before it creates anything the kit checks GitHub for `<org>/store-<storeId>`, then
`<org>/stoily-store-<storeId>`, and checks THIS Codespace for an already-cloned `client-<name>`
folder of that store, and adopts the one it finds, never making a second repo (a `client-<name>`
repo is not looked up on GitHub: run `sync` first so it is cloned here). Where both names exist on
GitHub as the SAME repo (a renamed one GitHub forwards), it is used as `<org>/store-<storeId>`.

Where they are two DIFFERENT repos, the kit never picks one by itself and never moves anything
between them (each line below comes after the program's name, `⚠` or `⚠ stoily-kit:`):
- **A store with no folder here:** nothing is opened, cloned, created or changed, and the kit stops with
  `<org>/store-<storeId> and <org>/stoily-store-<storeId> are two repos for the same store — nothing was changed; tell an admin which one to keep`
  (until kit 3.22 Stoily could name the repo to use; since kit 3.23 nobody asks Stoily about a store's repo).
- **A folder already here keeps its own repo**: its origin is never pointed at the other one; it
  keeps working, and the kit warns
  `<org>/store-<storeId> and <org>/stoily-store-<storeId> are two repos for the same store — this folder uses <org>/<repo>; tell an admin which one to keep`. A store kept in this Codespace only that gets a yes again opens as it is, still kept
  here and linked to neither:
  `<org>/store-<storeId> and <org>/stoily-store-<storeId> are two repos for the same store — nothing was linked: stores/<folder>'s work stays in this Codespace until an admin picks the one to keep`
- **`sync` never clones such a store** while it has no clone here, and `check` fails on it (❌; the
  check `go` runs only warns unless `go` opens that store) with
  `store folder <storeId> is not cloned: <the stop line above>` and the fix
  `an admin settles the two repos first — sync cannot clone it until then`. For a store already
  cloned here, `check` warns (⚠, never ❌) with the stop line.

To give an older repo the current
name, say **"move `<store>`"** in the lobby: after the store card's yes, the kit renames the repo
to `<org>/store-<storeId>` (GitHub forwards the old address) and a `client-<name>` folder to
`stores/<storeId>` (a `stores/<storeId>` folder keeps its name); every other Codespace of the org
follows at its next `sync`. Until then, `go <storeId>` in a Codespace that still has the older
folder `stores/<name>` stops with
`stores/<name> is this store's older folder — tell an admin: sync moves it to stores/<storeId> when its repo was renamed to this store's (then type go again); if its older repo was archived or deleted, sync cannot move it`:
run `sync` there. If GitHub does not
let the Codespace rename it, Codex gives you the link to the repository's Settings page: change
**Repository name** to the name it gives, click **Rename**, then type "done". A folder with unsaved
work is not moved: say "continue `<store>`" and let it be saved there, then "move `<store>`" in the
lobby again.
