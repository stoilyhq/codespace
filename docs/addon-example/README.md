# An example org add-on

A sample of the files an org add-on repo holds ([Org add-on](../org-settings.md#org-add-on-addonrepo)).
Copy them into your own add-on repo (a small private repo of the same org as `<org>/codespace`,
holding only the add-on), write your own rules and skills over them, and run `addon check` in that
folder before every commit. This README is ignored by the kit, like a top-level `LICENSE` or
`CHANGELOG.md`.

```
 someone/addon
 ├─ addon.json      the name and version check shows
 ├─ rules.md        standing rules, at most 8192 bytes
 └─ skills/
    └─ example-playbook/
       └─ SKILL.md  one playbook, at most 32768 bytes
```

- `addon.json`: only `name` and `version` (optional: without it, the name is the repo's and the
  version `unversioned`).
- `rules.md`: added to the assistants' rules after the Stoily rules, inside the kit's frame: it can only add.
  No `#` or `##` heading (those are the kit's): use `###` and below.
- `skills/<name>/SKILL.md`: the folder's name is the skill's `name`; it starts with exactly the four
  front-matter lines shown in the example. At most 12 skills.

Then, in `<org>/codespace`'s `.devcontainer/stoily.json`: `"addonRepo": "someone/addon@v1"` (your
repo, and a branch or tag).
