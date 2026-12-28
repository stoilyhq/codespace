# Stoily Codespace

This is for people whom an active Stoily partner has invited. Without an invitation you cannot open a store here.

Build and run your [Stoily](https://stoily.com) stores by chatting with an AI assistant, in your browser. There
are no commands to remember: you say what you want in your own words, and the assistant guides you.

## Start here

**You need:** a GitHub account, and two invitations from your team that you have accepted: one to the team on GitHub,
one to your store in Stoily. Both come by email.

1. **Create your Codespace, once.** Go to your team's page, `github.com/<your team>/codespace` (your team sends you the
   link) → **Code** → **Codespaces** → **Create codespace**. When GitHub asks, choose **Authorize and continue**.
   The first time takes about 5 minutes. When it is open, bookmark the page. From then on use the bookmark and never
   press Create again: this one Codespace is for all your stores.
2. **Click your assistant's icon** in the side bar: Antigravity, Claude or Codex. None of them is the default: take the
   one you have an account for ([which assistant](#which-assistant)). GitHub Copilot can join after these first steps.
3. **Sign in** there with your own account.
4. **Write `open <store name>`.** The first time, the chat gives you a link and a code for Stoily. Open the link,
   sign in, check that the page shows the same code, tick **All my stores, including future ones** and press
   **Authorize**. Go back to the chat and write `done`: the chat tells you the next step. When it shows your store and
   asks if it is the right one, answer `yes`.
5. **Say what you want:** "make the headline shorter", "add a page about delivery", "what can you do?".

Changes to your pages wait as **drafts**. Your customers see them only after somebody publishes them in Stoily
admin (Content → Pages → Drafts). A change that goes live at once, such as a price, a product or the logo, always
waits for your yes in the chat first. Several shop settings at once are one list, with one yes. For an important change,
such as your web address or tax, you type a short sentence instead
([how the chat asks](docs/every-day.md#set-up-the-shop-kit-3671)).

**Your work saves itself**, about 3 minutes after the last change. There is nothing to press.

**Tomorrow:** open your bookmark, start a new chat and write `continue <store name>`. For another store, start a
new chat too.

**When something looks wrong:**

| What you see | What to do |
|---|---|
| Your assistant's icon is not there yet | In the first minutes that is normal: wait a little, then load the page again. Still not there after 10 minutes: stop the Codespace and open it again (below). |
| The chat does not know Stoily or your store | Start a new chat and write the same words again. Still wrong: stop the Codespace and open it again. |
| You want to stop the Codespace and open it again | Open github.com in a new tab, then the menu at the top left (☰) → **Codespaces** → **…** next to yours → **Stop codespace**. Then open your bookmark. |
| The Codespace stopped while you were away | That is normal, and it saves money. Open it again and write `continue <store name>`. During a long job keep the page open and look in now and then: with no typing and no mouse it can stop. |
| It is wrong again, or the chat says your work is not saved | Ask your Stoily contact the same day. Never delete the Codespace: work that is not saved yet is only there. |

### Which assistant

All four work on the same stores, by the same rules, and you can use several at once. The order here is only the
alphabet's.

| Assistant | The account it needs |
|---|---|
| **Antigravity** (`agy`) | A personal Google account, 18 or older, in a country Google lists. A company account works only when its admin switched Antigravity on. The free plan is small and for trying; daily work needs Pro. Google may use your chats to improve its products, until you switch that off: `/config` → Enable Telemetry. |
| **Claude** (`claude`) | A Claude account with a paid plan. |
| **Codex** (`codex`) | A ChatGPT account. Where your org shares one ChatGPT login, there is nothing to do. |
| **GitHub Copilot** (`copilot`) | A GitHub account with a Copilot plan or seat. It joins after the first steps: sign in to Stoily, and open each store for the first time, in one of the other three chats. Its own chat does not start the saving: open one of the other three as well, and the work saves itself. The owner of your org can leave Copilot out ([`agents`](docs/org-settings.md#the-orgs-ai-assistants-agents)). |

You do not need the terminal, the black window at the bottom. It is there if you like it: type `agy`, `claude`,
`codex` or `copilot`, and the same assistant opens. Claude and Codex use the sign-in of their side chat there.
Antigravity's side chat and `agy` in the terminal each need their own Google sign-in, once per Codespace.

## For staff

### How it works

- **One Codespace serves many stores.** Each store has its own private GitHub repo, `<org>/store-<storeId>` (made by
  default since kit 3.21; say "no GitHub repo" to keep a store out), cloned into `stores/<storeId>/`. A chat works
  on one store only. The store id never changes; the store's name and domain can, and the kit picks them up by
  itself.
- **Drafts and live changes.** Every design change lands as a DRAFT the merchant publishes. The LIVE changes
  (catalog, prices, logo, images, store settings) always ask first.
- **Who did what.** The work in a store's repo is saved under the name of the person who made it, so "what
  changed", "who changed the phone number" and "undo that" are questions for the chat
  ([what can be undone](docs/every-day.md#who-changed-what-and-undo)).
- **The Stoily sign-in is the Codespace's**, one for all its assistants. The side chat makes it at the first
  message; a `go` typed in a terminal does too. A terminal that opens by itself asks for no sign-in (kit 3.62.0).
- **The real walls are on the server:** each person's own role on each Stoily store, and GitHub's permissions on
  each repo. An assistant's rules and locks come on top ([what a lock does not
  do](docs/assistants.md#what-the-lock-does-not-do)).

### A new person

1. Invite them to the GitHub org and to its `stores` team, and invite their Stoily account to each store they work on
   ([the owner's steps](docs/org-owner.md#the-orgs-repo-service-kit-322)).
2. Before they make the Codespace: in their GitHub account, Settings → Codespaces → **Default idle timeout** →
   60 minutes. It counts only for Codespaces made after it.
3. Do "Start here" with them. **Authorize and continue** matters: with "Continue without authorizing" no work can
   reach GitHub.
4. Let them change one small thing, wait 5 minutes, and look for it in the store's repo on GitHub.

### A new org

An org is set up once, on github.com, in a few minutes: [Set up an org](docs/org-owner.md#set-up-an-org-all-on-githubcom).
The kit (everything that runs inside a Codespace) then updates itself at a start:
[Updates and versions](docs/updates.md#updates-and-versions).

## All the pages

Each line keeps the title this part had when it still stood in this README.

**Working on stores: [docs/every-day.md](docs/every-day.md) and [docs/stores.md](docs/stores.md)**

- <a name="every-day"></a>[Every day](docs/every-day.md#every-day)
- <a name="create-clone-manage-what-to-ask"></a>[Create, clone, manage (what to ask)](docs/every-day.md#create-clone-manage-what-to-ask)
- [Set up the shop (kit 3.67.1)](docs/every-day.md#set-up-the-shop-kit-3671): your own address, languages, delivery, tax
- <a name="who-changed-what-and-undo"></a>[Who changed what, and undo](docs/every-day.md#who-changed-what-and-undo)
- <a name="designs-the-orgs-gallery"></a>[Designs: the org's gallery](docs/every-day.md#designs-the-orgs-gallery) (its format: [GALLERY.md](GALLERY.md))
- <a name="chat-language-kit-3240"></a>[Chat language (kit 3.24.0)](docs/every-day.md#chat-language-kit-3240)
- <a name="a-new-store"></a>[A new store](docs/stores.md#a-new-store), its GitHub repo, and a store
  [with an older name on GitHub](docs/stores.md#a-store-with-an-older-name-on-github)

**For the owner of an org: [docs/org-owner.md](docs/org-owner.md) and [docs/org-settings.md](docs/org-settings.md)**

- <a name="set-up-an-org-all-on-githubcom"></a>[Set up an org (all on github.com)](docs/org-owner.md#set-up-an-org-all-on-githubcom)
- <a name="the-orgs-repo-service-kit-322"></a>[The org's repo service (kit 3.22)](docs/org-owner.md#the-orgs-repo-service-kit-322)
- <a name="billing-who-pays-for-a-codespace"></a>[Billing: who pays for a Codespace](docs/org-owner.md#billing-who-pays-for-a-codespace)
- <a name="several-people-several-codespaces"></a>[Several people, several Codespaces](docs/org-owner.md#several-people-several-codespaces)
- <a name="members-codespaces"></a>[Members' Codespaces](docs/org-owner.md#members-codespaces)
- <a name="feature-options"></a>[Feature options](docs/org-settings.md#feature-options): every setting in `stoily.json`
- <a name="the-orgs-ai-assistants-agents"></a>[The org's AI assistants (`agents`)](docs/org-settings.md#the-orgs-ai-assistants-agents)
- <a name="optin-and-runtime"></a>[`optin` and `runtime`](docs/org-settings.md#optin-and-runtime)
- <a name="imagegeneration"></a>[`imageGeneration`](docs/org-settings.md#imagegeneration)
- <a name="org-add-on-addonrepo"></a>[Org add-on (`addonRepo`)](docs/org-settings.md#org-add-on-addonrepo): your own rules and playbooks
- <a name="recording-staff-chats-kit-313"></a>[Recording staff chats (kit 3.13)](docs/org-settings.md#recording-staff-chats-kit-313): retired

**The assistants and their sign-ins: [docs/assistants.md](docs/assistants.md) and [docs/sign-ins.md](docs/sign-ins.md)**

- [Antigravity](docs/assistants.md#antigravity), [Claude](docs/assistants.md#claude),
  [Codex](docs/assistants.md#codex) and [GitHub Copilot](docs/assistants.md#github-copilot), one by one
- <a name="the-locked-settings-etccodexrequirementstoml"></a>[The locked settings (`/etc/codex/requirements.toml`)](docs/assistants.md#the-locked-settings-etccodexrequirementstoml)
- <a name="sign-ins-chatgpt-and-stoily"></a>[Sign-ins: ChatGPT and Stoily](docs/sign-ins.md#sign-ins-chatgpt-and-stoily), and a login the org shares

**For people who work in a terminal: [docs/terminal.md](docs/terminal.md)**

- [A new terminal](docs/terminal.md#a-new-terminal) and [the programs](docs/terminal.md#the-programs)
- <a name="auto-mode-on-by-default"></a>[Auto mode (on by default)](docs/terminal.md#auto-mode-on-by-default)

**How it is built and updated: [docs/updates.md](docs/updates.md), [docs/limits.md](docs/limits.md) and
[docs/this-repo.md](docs/this-repo.md)**

- <a name="updates-and-versions"></a>[Updates and versions](docs/updates.md#updates-and-versions)
- <a name="known-limits--read-once"></a>[Known limits — read once](docs/limits.md#known-limits--read-once)
- <a name="this-repo-and-the-kit"></a>[This repo and the kit](docs/this-repo.md#this-repo-and-the-kit)
- <a name="developing-this-repo"></a>[Developing this repo](docs/this-repo.md#developing-this-repo)
- [TESTING.md](TESTING.md): the acceptance run for a new org or a new kit major

## License

MIT — see [LICENSE](LICENSE).
