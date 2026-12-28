# Working on your stores, day by day

You say everything on this page in a chat, in your own words, to the assistant you use: Antigravity, Claude, Codex or
GitHub Copilot. The few commands on it are for people who work in [a terminal](terminal.md).

## Every day

- **Side chat first.** Open your assistant's side chat in VS Code and write `open <store>`; the next day, in a
  new chat, `continue <store>`. Another store: a new chat. Your work is saved to GitHub by itself.
- **The first line names the store:** "You are working on `<name>` — `<domain>`". Then say what you want. The
  assistant keeps a copy of what it changes, before and after, in `stoily/`, and writes drafts. Publish the drafts in
  Stoily (Content → Pages → Drafts).
- **Several at once.** Side chats and terminals run beside each other, each on its own store.
- **KEEP ONE TAB OPEN while an assistant works, and look in now and then:** with every tab closed the Codespace may stop
  after its idle timeout, even mid-answer. An open tab alone does not keep it awake for a side chat: with no typing and no
  mouse, a long job there can stop after the idle timeout too. Only an assistant that `go` started in a terminal is kept
  awake while it works ([the idle timeout](limits.md#known-limits--read-once)).
- A small edit (kit 3.14: a text, a link, an image, one button, one section's content, a menu label,
  a header or footer line) reads and writes only what it touches: the assistant finds the page, block, menu
  or chrome that holds it (its local copies only point the way), reads that one thing fresh from
  Stoily, writes it once, snapshots only it, and saves. A new page, a
  redesign, a theme change, a new section or a clone is a build and runs in full, as before.
- Undo before publish: ask for it ("undo that"), or say "discard the draft of the About page" (`discard_draft`).
  Discarding drops the WHOLE open draft of that page, other people's changes in it too, and it cannot be brought back.
  The assistant shows first what goes, and you type a sentence. After publish: an Owner or Admin brings an earlier
  version back in the History tab of the page's editor in Stoily admin ([Who changed what](#who-changed-what-and-undo)).
- The merchant's own photos and logo: drag them in the VS Code Explorer into the store folder's
  `stoily/inputs/` (photos in `stoily/inputs/photos/`, the logo as `stoily/inputs/logo.svg`, `.png`
  or `.jpg`); the assistant uses them from there as they are, and saving sends them with the store. Claude cannot make
  or copy a picture file: for the logo or a photo of your own, open the store in a new chat with another assistant.
- Store clones stay current by themselves: every start of the Codespace tries to refresh all of them
  in the background, and `go` refreshes the store it opens; neither ever touches unsaved work. A
  clone whose repo GitHub answers not found is left as it is, and `sync` says
  `⚠ stores/<folder> was not updated: GitHub answers that its repo was not found (deleted, or this account cannot see it) — tell an admin`.
- A brief: in a store's chat say "build demo-store" (the kit's example) or "build `<brief>`" (yours, in
  `prompts/`). In a terminal: `go -b demo-store <folder>` or `go -b prompts/<brief>.md <folder>` (Codex runs it).
- The demo's products are live and in stock (quantity 99, kit 3.16.1): add to cart and the cart page
  are fine to test, but **never place an order** on a demo store. Any order permanently ends publishing
  from a chat on that store (Stoily publishes only a store with no orders), and check/money order
  needs no payment (no assistant can switch it off).
- **The home page is rebuilt in place** (kit 3.16.2, with Stoily's `replaceLegacy`, as the store's Owner or
  Admin): on a store whose home
  is still Stoily's stock page, the assistant builds the new home as a draft of that same page, so Publish all
  replaces `/` itself — no second home page and no home-page setting to change. A store whose home
  already points at another page keeps that page; on an older Stoily, or as an Editor (who cannot read the home
  setting), it builds `home-page` as before and the merchant makes it the home.

## Create, clone, manage (what to ask)

| You want | Ask | It uses |
|---|---|---|
| a new page | "build a FAQ page with 6 questions" | `create_page` + `apply_page_changes` (primitives) |
| a whole site for a store | "open `<store>`", then describe the site: the intake writes a plan and builds after you approve; or name a brief ("build demo-store", or your org's own). The store does not exist yet: [A new store](stores.md#a-new-store) | research (web search) → catalog → `photos` → `logo` → `create_image_upload` + `upload-images` → theme → settings → pages → menus → you publish → `site-check <host>` |
| a page cloned from a website | "rebuild `<url>` as a draft page"; it asks first if that site's content may be reused. In a terminal with auto mode off: run `fetch-site <url>` first, then "rebuild source/… as a draft page" | `list_verified_domains`, `fetch-site`, then `create_page` + `apply_page_changes` |
| change what exists | "make the hero headline shorter", "brand colour #0a7", "add FAQ to the footer menu", "footer copyright line" | `read_page` → `apply_page_changes`, `set_theme_tokens`, `set_menu`, `set_chrome`, `set_page_meta`; the browser title is `set_store_config` `design/head/default_title` |
| undo before publish | "discard the draft of the About page" | `discard_draft`, after a sentence you type |
| what changed, and undo | "what changed today", "who changed the phone number", "undo that" | the open drafts and `git log`; the undo is shown first and waits for your answer ([Who changed what](#who-changed-what-and-undo)) |
| categories and products (LIVE, Admin/Owner) | "add a Clocks category and these 4 products" | `list_categories` → `create_category` → `upsert_product` (by SKU) → `set_product_image` |
| the store logo (LIVE; not with Claude, which cannot make a picture file) | "draw a logo and set it" | `logo` (SVG → PNG) → `create_image_upload` + `upload-images <host>` → `set_logo` |

**Cloning and copyright:** The assistant copies words and images from a domain the store has proven it
owns (`list_verified_domains`: its own storefront and DNS-verified domains) or, since kit 3.40, from a
site the merchant confirms in their own words is theirs to reuse (an intake asks that question up front
and records the answer). From any other site it takes layout and style only, writes fresh copy and says
so. **Images** go through `create_image_upload` (one-shot
upload URLs, up to 30 at a time) and `upload-images <host>` (the assistant runs it; in a terminal with auto mode off, you do), then `upload_image` /
`set_product_image` / `set_logo` with the upload id — never as base64 inside the AI's message. Photos
from the web come only through `photos` (Wikimedia Commons, CC0 / public domain / CC BY / CC BY-SA,
credited from `stoily/assets/sources.json`).

## Set up the shop (kit 3.67.1)

Your assistant can also set up the shop itself, when you ask for it. You need to be an Owner or Admin of the store
in Stoily.

| You want | Ask | Good to know |
|---|---|---|
| your own web address | "connect shop.example.com to this store" | The chat shows the DNS records. You enter them where you bought the address and leave its mail records as they are; then the chat checks them. A website that runs on the address today goes away. Publish first: from the moment the address is connected, even before you enter a DNS record, the store can be published in Stoily admin only, no longer from a chat. |
| one more language | "add French to the shop" | Shoppers do not see it until you say so. Pages and products are not translated by this: you do that in Stoily admin. |
| other words on buttons and in messages | "call the cart a basket" | For a shop in American English, French or Chinese; not for a shop with a Magento theme. |
| delivery prices | "delivery costs 5 for every order" | One price, free delivery (also from an amount on), or prices by weight, amount or number of items. Carriers, handling fees and pickup are set in Stoily admin. |
| tax | "set up the sales tax" | You say the percentages; let your accountant confirm them. |
| old addresses that lead to your new pages | "send /old-tea to /tea/green" | After the new pages are published. |
| to know if there is a backup | "when was the last backup?" | It only looks. An Owner or Admin brings a backup back in Stoily admin. |

**Who can do it:** all four assistants, with one difference. Tax and backups are not in Antigravity and not in GitHub
Copilot's side chat: ask Claude, Codex or GitHub Copilot in a terminal, or do it in Stoily admin.

**One yes for a list of changes (kit 3.71.0).** These changes are live at once, so nothing waits as a draft. Ask for
several in one message: the chat shows ONE numbered list, with the old and new values that Stoily gives.

> **Acme Tea (acme.example.com): 3 changes**
>
> | # | What | Now | New |
> |---|---|---|---|
> | 1 | store phone | `555-0100` | `555-0101` |
> | 2 | opening hours | `Mon-Fri 10:00-18:00` | `Mon-Sat 10:00-19:00` |
> | 3 | shop text "Add to Cart" | `Add to Cart` | `Buy now` |
>
> Type yes to make all 3 changes.

Type `yes`, 是 or 好 as your very next message, with nothing else in it. Any other answer changes nothing.

**A sentence for an important change.** It is asked alone. The chat says what stops working and shows one sentence, and
you type that sentence yourself; a "yes" changes nothing. Capitals, spaces and punctuation do not matter, the numbers do.
Important are: your web address, tax, the shop's currency and VAT number, showing or hiding a language, publishing, and
taking something away (a delivery price, a product's photo, also when a new one replaces it, a question or a choice on a
product, a draft that is not published).

**Read the list before you answer.** In Codex and Claude the Codespace checks that you typed the answer yourself. In
Antigravity and GitHub Copilot nothing can check it.

Products, stock, prices, promotions, the order in a category, a free photo and asking again for an address's certificate
(the lock in the browser) take a yes in the chat, as before. Looking needs no yes. What the first table lists is not part
of building a site: ask for it during a build, and it comes after (only a free photo can be part of the build).

**Back again.** Say "undo". Putting something back is a live change too, so the chat asks first, for a yes or a sentence.

- **For 30 days:** shop settings, delivery, tax and the words on buttons.
- **With no time limit:** the old addresses that lead on (not one that somebody changed since), the order in a category,
  and which address is the main one.
- **A connected address** can be taken off again, but not while it is the main one.
- **A language** can be hidden again, but not the shop's main language.
- **Only in Stoily admin:** to take away a language, a tax rate, a tax rule or a tax class that was made.

**This stays in Stoily admin:** payments, orders, customers, e-mail settings, apps, the people who work on the store, and
your account. The chat buys no web address and changes no DNS record.

Your Stoily sign-in needs four more permissions for this: [One more sign-in](sign-ins.md#one-more-sign-in-with-kit-3671).

## Who changed what, and undo

A store's folder keeps copies of what the assistant changed, before and after (`stoily/`). Saving puts them on GitHub
**under the name of the person who made the change** (their GitHub name). Ask in plain words:

- **"what changed"** (today, this week, on the About page) — when, who and what, one line each.
- **"who changed the phone number"** (a price, a page) — the person and when.
- **"undo that"**, for a change that is NOT published yet — the assistant shows what goes back (before → after) and
  waits for your yes. It puts the old version back as a DRAFT the merchant publishes, or drops the WHOLE open draft
  (every change since the last publish, other people's too; here you type a sentence), and says which. When it has no
  copy of the old value it answers: "I can't undo that change automatically — I didn't get its old value. Tell me what it should be and I'll set it (with your yes)."
- **"undo the price change"** — for 30 days, when only the price or the sale price was changed. A price that was changed
  together with something else of the product (its name, its text, …) has no way back: it can only be set again.
- **"undo the delivery change"**, or one of a shop setting, of tax, of the words on buttons, of a web address, of an old
  address that leads on, of the order in a category or of a language that shoppers see: [Set up the
  shop](#set-up-the-shop-kit-3671) says what can go back.

**Any other live change has no undo from the chat.** The assistant says so before you say yes: "This changes the live
store at once. I can't undo it afterwards, only set it again." It can set the old value again, switch a new product
off or hide a new category; each is a new change with a new yes. A page or block that is published already: an
Owner or Admin brings an earlier version back in the History tab of its editor in Stoily admin.

**Shop settings** (the phone number, the opening hours, the page title, …) and publishing from a chat ask in the same way
as [the shop's setup](#set-up-the-shop-kit-3671): one yes for a list, a sentence for an important change.

Stoily keeps a history of its own: in Stoily admin an Owner or Admin sees the live changes made through an assistant
(who, when and which tool, for 90 days) under System › Action Logs › AI Connector Activity. Kits before 3.47.1 also
kept a record of every change in the store's repo, in `stoily/log/` and `stoily/state/`. Those files stay, and the
assistants still read them for "what changed"; newer kits write none.

When two people change the same thing from two Codespaces, nothing is lost, and the kit never merges
a file: it settles its own records and store values by itself (re-reading the values from Stoily).
For a file of your own that someone else changed on GitHub too, the kit pushes your version to a
branch `conflict/<your login>-<UTC time>` on GitHub and changes nothing in your folder, and `save`
stops with one line: "Someone else changed `<file1>`, `<file2>` at the same time — your version is
kept on GitHub branch `<branch>`. …" The assistant passes the line on and says that you can keep working and
should tell an admin. It never settles a clash by itself, auto mode too. Until an admin does, the
store's main on GitHub waits: each later save, also the kit's own (see below), brings that ONE branch
up to date instead (kit 3.58; before it, each save made a new branch).

**For an admin (settling a clash):** open the store's repo on GitHub and merge the person's
`conflict/<login>-*` branch into main with a normal merge commit, never a squash or a rebase (it holds
the person's full history; where GitHub asks, pick which version of each named file to keep). Merge it
also when you do not want their version: then keep the lines main has. Do not just delete it: their
next change would make a new one. The person's next save goes through. (A second branch of the same
person appears only when somebody else added a commit to the first one: merge both.)

**Saving happens by itself (kit 3.58).** About 3 minutes after the last change in a store that was
opened in a Codespace, the kit puts `stoily/` and `AGENTS.md` on GitHub, whichever chat or terminal
made the change, also after the tab is closed, as long as the Codespace runs; what is left goes at the
next start. It never publishes, never forces a push and never changes a file in your folder. **GitHub Copilot's chat does
not start it:** when that is the only chat you used, the work goes to GitHub once you open a chat with Antigravity, Claude
or Codex, type `go`, or start the Codespace again. Its commits are named `Saved by itself`. `save "<what>"` still works, and gives the work a good name.

## Designs: the org's gallery

An org can keep its page designs in a gallery repo ([GALLERY.md](../GALLERY.md) is the format: one
directory per design). `sync` clones it into `<workbench>/gallery`; the assistant reads it and drives Stoily's
tools, because Stoily itself never reads GitHub. Ask:

- **"list designs"** — the gallery's designs (title, tags).
- **"use design `<name>`"** — a new page from that design, rebuilt from Stoily primitives (layout only;
  Stoily's design catalogue is empty, so the design's own style is not applied — the assistant says so).
- **"save design `<name>`"** — writes the current page in the gallery format to `stoily/designs/<name>/`;
  then YOU run `save --design <name>` in a terminal to validate it and push it to the gallery repo.

Keeping several orgs' galleries in step with one private master gallery is the master owner's own
GitHub Action in their own repo, not part of this kit.

## Chat language (kit 3.24.0)

Ask the assistant in the chat to reply in another language and it does, for that session; nothing is kept
for the next one. It changes the chat only: never files, commit messages or the store's own language
(that is "set the store language to …", a LIVE change that asks for its yes). Lines the kit gives
word for word (the store card, the repo question) stay in English, and the commands you type stay
English ("open a store", "done"). The kits 3.15.2–3.23 had a `language` program that kept a reply
language for a Codespace; it is gone.
