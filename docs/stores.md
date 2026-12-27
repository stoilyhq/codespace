# Stores and their GitHub repos

How a store comes into a Codespace, where its work is kept, and what to do when a store
[has an older name on GitHub](#a-store-with-an-older-name-on-github). "The lobby" on this page is a Codex that `go`
started in a terminal with no store open.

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
   already has its repo, `<org>/store-<storeId>`, is opened as it is: no question, never a second repo. With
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
itself: it runs `save --repo-link` (in a terminal with auto mode off it asks you first), which checks GitHub for the
store's repo again, saves nothing, and prints ONE line that it passes on:
- there is none → `save: create <org>/<repo> on GitHub with this link: <link>`, the link the
  kit stored when the store was opened (never rewritten; `<repo>` is `store-<storeId>`). Open it, leave the
  repository EMPTY (untick **Add a README file**), click **Create repository**, then say "done": the assistant runs `save "repo created"`, which sends the work there, and
  every Codespace of the org picks the store up at its next `sync`;
- the repo exists already →
  `save: this store's repo is <org>/<repo> — it is on GitHub now: save "repo created" sends this folder's work there`
  (no link);
- it is on GitHub, but only under an older name →
  `save: This store is on GitHub under an older name, so it was not opened. Nothing was made or changed. Ask your Stoily contact to move the store.`
  (no link; [what that means](#a-store-with-an-older-name-on-github));
- the folder is linked to the repo of another store →
  `save: this store's repo is <org>/<other> — this folder's origin is <org>/<repo>: no link; tell an admin`;
- GitHub could not be checked → `save: could not check GitHub for <org>/<name> (<why>) — nothing was created; try again`;
- a store that has its repo already → `save: this store's repo is <org>/<repo> — nothing to create`.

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

### A store with an older name on GitHub

A few stores still have the name on GitHub that Stoily gave them long ago. Since kit 3.66.0 such a store is not kept up
to date with GitHub any more, and nothing of it is saved there. You see one of these sentences, in a chat or in a
terminal:

| When | What you read |
|---|---|
| You open the store | `This store has an older name on GitHub, so it is not brought up to date and not saved to GitHub. Your files stay as they are in this Codespace: do not delete it. Ask your Stoily contact to move the store.` |
| The Codespace starts | `A store here has an older name on GitHub, so it is not brought up to date and not saved to GitHub. Your files stay as they are in this Codespace: do not delete it. Ask your Stoily contact to move the store.` |
| Your work would be saved | `Not saved to GitHub: this store has an older name there. Your latest work is only in this Codespace: do not delete it. Ask your Stoily contact to move the store.` |
| You open a store that is not in this Codespace yet | `This store is on GitHub under an older name, so it was not opened. Nothing was made or changed. Ask your Stoily contact to move the store.` |
| You have just made a new store in the chat | `Your store is made, but you cannot work on it here yet, because of an older name on GitHub. Nothing was changed here. Ask your Stoily contact to move the store.` |
| The Codespace starts, and such a store is not in it (you read this once, not at every start) | `A store on GitHub has an older name, so it is not in this Codespace. Nothing was changed. Ask your Stoily contact to look.` |

**What it means:**

- **Nothing is lost.** The shop itself is in Stoily and runs as before. Your files are where they were: in this
  Codespace, or on GitHub.
- **Do not delete this Codespace.** Your latest work on this store may be in no other place.
- **You can still open a store that is here and work in the chat.** Only one that you have just made has to wait. New
  photos, files or pages from a link, and the check of the finished shop wait until the store is moved.
- **Ask your Stoily contact.** They give the store its right name. You do not have to do anything on GitHub.

#### For staff: give the store its right name

A store's repo is `<org>/store-<storeId>`. The older names are `<org>/stoily-store-<storeId>` (kits 3.15 to 3.18) and
`<org>/client-<name>` (before kit 3.10), or `<org>/<clientPrefix><name>` where the org set
[`clientPrefix`](org-settings.md#feature-options). A `sync` or `save` typed in a terminal puts the folder and the repo in
`( )` behind the sentence. A `check` typed by hand names them in a line of its own:
`for staff, the stores of the row above: stores/<folder>: <org>/<repo> — the kit reads only <org>/store-<storeId>`.

1. **On GitHub:** an org owner renames the repo to `store-<storeId>`. The store id is in the older name, or in the
   `AGENTS.md` of the repo or the folder, line `STORE_ID:`. A folder that a kit 3.15 to 3.18 kept in the Codespace only
   never had a repo, so there is nothing to rename: an org owner makes an empty private repo `store-<storeId>` instead
   (**Add a README file** unticked), and the next steps are the same.
2. **In each Codespace that has a folder of the store,** give the folder the new address:
   `git -C stores/<folder> remote set-url origin https://github.com/<org>/store-<storeId>.git`
3. **In the same folder,** commit and push what is not on GitHub yet. Look on GitHub that it is there.
4. **Only then** move the folder out of `stores/`. The next start brings the store from GitHub into
   `stores/<storeId>`.

A Codespace that has no folder of the store needs only step 1. A folder that did not get step 2 keeps its old address,
and the warning.

**Rename a `client-<name>` repo before anybody opens that store in a Codespace that has no folder of it.** Its name does
not say which store it is, so opening the store gives no warning there: the kit takes it for a store with no repo yet,
and an org's repo service then makes a new, empty one.

Every repo of the org with such a name gets the warning, also one that is no store. How often it comes:

- **At every start:** for a folder here that names a store (`STORE_ID` in its `AGENTS.md`).
- **Once per Codespace:** for a repo with no folder here, and for a folder that names no store. It comes once more when
  the list of these changes.
- **Every time:** for all of them, in a `sync` or `check` typed by hand.

#### For staff: the right name, but an address the kit does not write

Since kit 3.66.0 the kit works only with a folder whose GitHub address is written as the kit writes it:
`https://github.com/<org>/store-<storeId>.git` (without `.git` and as `git@github.com:<org>/store-<storeId>.git` it is
right too). A store's folder with any other address (`ssh://git@github.com/…`, one with a sign-in in it, the org's former
name, another store's repo) is not brought up to date any more, and nothing is saved from it. (An older name of the repo
has its own warning: above.)

- **How you see it:** a start says nothing about it. A `sync` or `check` typed by hand names each one:
  `stores/<folder>: for staff: its STORE_ID is <id>, but its origin is not <org>/store-<id> as the kit writes it, so the kit does not bring this folder up to date and saves nothing from it — look at its origin, and for work that is not on GitHub, before this Codespace is deleted`.
  A `save` typed in the folder says
  `save: Nothing was saved from this folder, so what is in it may be only here: do not delete this Codespace. For staff: <folder> is not one of <org>'s store repos (store-<storeId>; origin: <address>)`,
  or, where the address is another store's, `Not saved to GitHub: this folder is for one store, and its place on GitHub is for another one. …`.
  In a chat the person reads that nothing is saved to GitHub from this folder, and to ask their Stoily contact.
- **What to do:** look at the address first: `git -C stores/<folder> config --get remote.origin.url` (it can hold a
  sign-in: copy it nowhere). If it is the same store's repo, only written in another way, do steps 2 and 3 above: the folder
  stays where it is, and the next start brings it up to date again. If it is another store's repo, change nothing before
  you know which store the work in the folder is for.
