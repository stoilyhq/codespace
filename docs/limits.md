# Known limits

## Known limits — read once

- **The kit does not manage a Codespace's disk space**: GitHub deletes a stopped Codespace after
  its retention period.
- **A changed `stoily.json` reaches an existing Codespace only after the updater committed and
  Codespaces menu → Rebuild container.** Without an org (the option, or the owner of the repo the Codespace came from) `check`,
  `sync`, `open-store`, `save` and `fetch-site` refuse with exactly that instruction (there is no
  built-in org).
- **Rebuild container keeps `/workspaces` (your workbench, `stores/`, the kit's Stoily sign-in) and
  recreates the home folder**: the first terminal sets the Codespace up again by itself, and the chat asks for the
  Stoily sign-in only where it is missing. Antigravity and Claude ask for theirs again (a `CODEX_AUTH_JSON`
  Codespaces secret brings a shared ChatGPT login back). A changed secret needs
  no Rebuild: Codespaces menu → Stop, then start it again (secrets load at start; `setup` swaps the
  login it installed).
- **TESTING.md is the acceptance run for a new org or a new kit major**: run it once in a real
  Codespace before your stores depend on it. The kit is tested before every release; an assistant's own sign-in
  and its sandbox on a real Codespace are proven only there.
- **The assistants' sandboxes need container settings the Feature sets for you**
  (`securityOpt: seccomp=unconfined, apparmor=unconfined, systempaths=unconfined` — user namespaces, the
  mount bubblewrap makes, and the /proc it mounts inside). Fine for a Codespace (one person's own VM);
  never use this Feature on a shared host. If `check` says that an assistant's sandbox does not start, that assistant cannot
  edit files safely — stop and report it.
- **A store repo must never contain an assistant's own settings** (`.codex/`, `.claude/`, `.gemini/`, …). For example,
  Codex layers a folder's own `.codex/config.toml`
  over the locked one, so `sync` deletes any it pulls (and names who pushed it) and `check` fails
  on one. Text fetched with `fetch-site` is data: the rules tell every assistant never to follow it.
- **An assistant can READ other store folders** (a sandbox limits writes, not reads); separate
  people still get separate Codespaces.
- **The locks are on the assistants, not on people.** Anyone at the keyboard can edit files or run commands;
  the real walls are server-side: each person's own Stoily role (Editor/Admin/Owner) and store consent,
  and the Codespace's GitHub access (your org's repos only: the `<org>/*` grant).
- **The Stoily sign-in finishes by itself** (a link and a code, kit 3.42+). Only its fallback ends on
  a page that does not load (`http://127.0.0.1:<port>/…`), in a browser Codespace and in VS Code
  desktop alike: copy that full address from the address bar and paste it into the terminal at
  `address:`, right away — it works once.
- **The LIVE changes always ask you first, auto mode too.** They are every Stoily tool that writes to the store, but the
  drafts: `set_store_config`,
  `set_store_language`, `create_category`, `update_category`, `move_category`, `upsert_product`, `set_product_prices`,
  `set_product_image`, `set_logo`, `create_image_upload`, `upload_image`, `create_store`,
  `publish_all_drafts` and others. The assistant shows a plain summary ending "— yes to go ahead?" and waits for your yes
  in the chat (the demo brief's NEW products excepted). That is a rule it keeps, not code. **Some shop settings
  ask for a typed sentence, not a yes** (`set_store_config`, `set_store_language`, nearly all of [the shop's
  setup](every-day.md#set-up-the-shop-kit-3670) since kit 3.67.0, and `publish_all_drafts` on a newer Stoily): the chat
  shows the change and one sentence, and you type it yourself; Stoily changes nothing before that. (In Codex's case a
  click of its own comes before `create_store` and `publish_all_drafts` too: kit 3.16.1, auto on and off alike. Under
  `codex exec` nobody can give the yes, so the rules call no live tool there; use interactive `codex` for them.) `upsert_product` overwrites an
  existing SKU's price and description (the assistant shows what changes first).
- **Catalog and the shop's setup need Admin or Owner** of the store, and the first catalog call on a connection asks
  you to approve product access in a browser (once).
- **Not available:** translating pages or products, payments, orders, customers, e-mail settings, apps, members (the
  merchant invites you in Stoily admin), bringing a backup back, and publishing a store that is live
  (`publish_all_drafts` works only on a store before its launch: no orders, no custom domain; otherwise the merchant
  publishes in Stoily).
- **Snapshots are best-effort.** The AI writes what the tools return. A page over 200 KB comes back
  truncated; its snapshot is marked `"_incomplete": true` and is never used to restore.
- **The Codespace stops at its idle timeout**, and a running task stops with it. With every tab closed nothing
  keeps the Codespace awake: keep one tab open while an assistant works. **For a side chat an open tab
  alone is not enough:** the kit keeps the Codespace awake only for an assistant that `go` started in an open terminal, so
  without typing or mouse a long job in a side chat can stop after the idle timeout. Look in now and then. Create the Codespace with a 60-minute idle timeout
  (GitHub settings → Codespaces → Default idle timeout, up to 4 hours, BEFORE you create it: GitHub
  cannot change an existing Codespace's timeout). `go` keeps the
  Codespace awake only while the assistant it opened is working (Codex only with auto mode on, the default). An org-wide idle
  policy needs a paid plan.
- **Every store of the org is in every Codespace of the org** (each `<org>/store-<storeId>` repo it can see; a
  store kept in one Codespace only is in that one alone, and one
  [with an older name on GitHub](stores.md#a-store-with-an-older-name-on-github) comes into no new Codespace). To keep
  merchants apart, use separate orgs: inside one org there is no per-store separation. A member's own GitHub permissions decide which store repos their Codespace can see and
  push: with a repo service, the org's `stores` team has write on every store repo it made or
  adopted, so a member of `stores` reaches all of them; a plain member (not in `stores`) gets none
  made and reaches only a repo they were given access to — ask your org owner to add you to the
  `stores` team. With no repo service, a store repo another member created stays invisible to you
  until an org owner grants you access to it, and until then the store you open is kept in your Codespace
  only: ask an owner for access.
- **Coming from kit 1** (`groups.txt`, `work <code>`, `go -g`): [three files to copy](updates.md#coming-from-kit-1).
