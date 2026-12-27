# Sign-ins

## Sign-ins: ChatGPT and Stoily

Each Codespace has your Stoily sign-in, which every assistant uses, and one sign-in for each assistant you
use, with your own account there ([Which assistant](../README.md#which-assistant)). They are kept apart.

- **One login for each assistant and one Stoily identity per Codespace.** Antigravity asks twice: its side chat and
  `agy` in the terminal each need their own Google sign-in, once per Codespace. Separate Stoily identities (another
  agency, another person) are separate Codespaces — and usually separate orgs.
- These sign-ins are files, never the OS keyring; `check` reports whether each one is there and never
  prints them.
- The Stoily one, ChatGPT's and GitHub Copilot's sit under `/workspaces`, so they are kept across a Rebuild. Antigravity's
  and Claude's are in the home folder, which a Rebuild makes anew. Deleting the Codespace deletes them all.

### The Stoily sign-in

**Who asks for it.** A side chat (Antigravity, Claude or Codex) signs you in at your first message. A `go` you type in
a terminal does it too. A terminal that opens by itself asks for none (kit 3.62.0). It is made once; later starts
reuse it.

1. The chat, or `go`, shows a link to Stoily's sign-in page and a code (like `BCDF-GHJK`). Open the link on any
   device and sign in with this Codespace's Stoily account.
2. The page shows the code: go on only if it is the one your chat or terminal shows and you started this
   sign-in yourself, just now (a code a website, an email or another person gave you: cancel). It
   names the app **Stoily Codespace** and lists your stores: tick **"All my stores, including future
   ones"** (or only the stores this Codespace may reach, up to 50) and press **Authorize**.
3. It finishes by itself (kit 3.42+): nothing to paste. The code lasts 10 minutes. When it
   runs out, ask the chat for a new one, or press Enter in the terminal. When the chat says that its Stoily tools
   come in a new chat, start one. Only if Stoily cannot offer the code does `go`
   fall back to the older way: your browser lands on an address starting `http://127.0.0.1:` that
   does not load; copy that whole address and paste it into the terminal at `address:`, right away:
   it works once.

The kit asks for every scope its tools need in that one sign-in, records them, and signs in again
only when there is no sign-in, when it can no longer be refreshed, or when a new kit needs other
scopes (then `go` asks you first, and **n** keeps the sign-in you have). The kit holds the Stoily sign-in, never an assistant. When the kit asks for a permission this Stoily server
does not offer yet, the sign-in is refused with `invalid_scope`: `go` says which one and signs in without it (retried
a day later).

**To sign in again** (another account, other ticked stores, a store that is missing): say it in a side chat, or in a
terminal: `/usr/local/share/stoily-codespace/libexec/stoily mcp-proxy --sign-out`, then `go`.

**A new sign-in changes nothing else.** Your stores, drafts and settings stay as they are, and a store that Codex made
with an earlier sign-in can still be published. A sign-in that a kit before 3.10 left in Codex's home
(`~/.codex/.credentials.json`) is cancelled at Stoily and deleted by `go`, which then signs in once more.

### One more sign-in with kit 3.67.1

With kit 3.67.1 your assistant can [set up the shop](every-day.md#set-up-the-shop-kit-3671). It needs four more
permissions for that, so everybody signs in to Stoily once more, one time in each Codespace. It is the same page as the
first time: check the code, tick **"All my stores, including future ones"** again (the box is empty each time) and press
**Authorize**. The four new permissions:

- **Domains:** connect a web address to the shop, check it and get its certificate.
- **Store settings:** make a connected address the main one, or take one off the shop.
- **Backups:** look at them. Nothing more.
- **Shipping and tax:** read and change delivery methods, prices, countries and tax.

**When it comes:**

- **In a side chat** when you ask for something that needs it. Until then the chat goes on with the sign-in you have.
  (GitHub Copilot's side chat cannot sign you in: it tells you to do it in one of the other three.)
- **In a terminal** when you type `go`: `Sign in to Stoily once more: this version needs another permission.` You choose:
  **Enter** signs you in now. **n** and Enter opens your assistant as before, only the new tools wait, and the next `go`
  asks you again. (With no answer your assistant opens by itself after 15 minutes. If you begin the sign-in and do not
  finish it, it opens too, with the sign-in from before.) Is the sign-in open in a side chat already? Then `go` does not
  ask: finish it there.
  A terminal that opens by itself does not ask. It says:
  `You are signed in to Stoily. For the new tools your side chat asks for one new sign-in when you need them, or type go.`

**Until then everything goes on as before:** your pages, products, prices and settings, publishing and saving. A new
language, the words on buttons, the old addresses that lead on, and a look at a web address (its state, its DNS and
e-mail records) need no new sign-in either. These wait for it: to connect a web address, check it, ask again for its
certificate, make it the main one or take it off; backups; delivery and tax. The sign-in you have stays in use until the
new one is finished.

### Where the sign-ins are

Codex has ONE home, `~/.codex`, outside every git repo (a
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
 │                    stoily program reads it, no assistant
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

### ChatGPT: a login the org shares

Codex signs in with your own ChatGPT account (`codex login --device-auth` once, or the side chat's own sign-in), or
with one the org shares:

- **A shared ChatGPT login (optional): the Codespaces secret `CODEX_AUTH_JSON`** (base64 of a
  `~/.codex/auth.json`). Set it on the org's `codespace` repo (repository level) and every Codespace
  of that repo starts signed in to that ChatGPT account. Each start, `setup` decides:

  ```
   no login here            → install the secret
   installed from the SAME  → keep (this copy never
     secret                   renews itself)
   installed from an OLDER  → replace: a Stop + Start is
     secret                   enough to switch accounts
   signed in here yourself  → never touched
   no secret any more       → the shared login is
                              removed; one you made
                              here yourself stays
  ```

  A shared copy never renews: renewing it in one Codespace would sign all the others out. When it runs out, Codex cannot
  reach ChatGPT until a Stop + Start installs the login the secret holds then, so keep the secret fresh.
  `setup` records only a hash of the secret and the account id it installed, never the login.
  `check` says which you have: `shared: the CODEX_AUTH_JSON secret` or `signed in here`.
- **An org that signs in itself:** give its `codespace` repo no `CODEX_AUTH_JSON` (and no org- or
  user-level one that reaches it). Codex then asks for a sign-in with the account that org
  uses (`go` with a device code).
- **Taking the shared login away:** delete the secret. The next start of each Codespace removes the shared login there and
  says so in one line (`⚠ shared ChatGPT login withdrawn: …`). A login a person made there themselves stays. After that
  each person signs in with their own account, in the side chat or with `go`.
- **No egress proxy** (kit 3.47.1 removed the 3.20.0 one): Codex's own traffic goes straight out from
  the Codespace. No kit from 3.47.1 on reads the Codespaces secret `CODEX_PROXY_URL`, so an org that
  still sets it can delete it (it changes nothing).
- If Codex says **please sign in again**, the shared login has run out, or was renewed somewhere else: share a fresh
  login as the secret, then Stop + Start the Codespace.
- A repository-level secret reaches **everyone** who can create a Codespace from that repo: share it
  only with repos whose members may all use that ChatGPT account.

### GitHub Copilot's sign-in

Only where the owner did not leave Copilot out ([The org's AI
assistants](org-settings.md#the-orgs-ai-assistants-agents)): the person's own GitHub account, made at
`go`'s step `4/6 sign in to GitHub Copilot` and kept by Copilot in its own folder,
`/workspaces/.stoily-copilot/` ([GitHub Copilot](assistants.md#github-copilot)).
