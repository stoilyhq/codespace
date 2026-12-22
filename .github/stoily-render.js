#!/usr/bin/env node
// Render an org's .devcontainer/devcontainer.json from the stoilyhq/codespace TEMPLATE and the org's
// own .devcontainer/stoily.json. Run by .github/workflows/stoily-update.yml (in an org's copy only):
//
//   node .github/stoily-render.js [--source <sha>] <template devcontainer.json> <stoily.json> <out devcontainer.json>
//   node .github/stoily-render.js --org <stoily.json>     prints its "org" ("" when unreadable), comments allowed
//
// --source <sha>: the stoilyhq/codespace commit the template came from, written into the GENERATED first
// line, so the next run can tell an older template from a newer one.
//
// The output is the template with its comments removed and exactly two things set from stoily.json:
//   - customizations.codespaces.repositories = { "<org>/*": { permissions: { contents: write } } }
//     (the ONE Codespaces grant: any other grant in the template is dropped);
//   - the options of the stoily Feature (ghcr.io/stoilyhq/codespace/stoily:<major>): org, owner,
//     maxHours, galleryRepo, clientPrefix ONLY when stoily.json still sets it (retired: kit 3.15 and
//     later name no repo by it; absent or "" = no key, the kit's default; the template keeps the key
//     in its place for orgs with an older copy of this file), and auto ONLY when stoily.json sets
//     it to "on" or "off" (absent or "" adds nothing — the kit's default, which is ON from kit 3.9: the render is
//     byte-identical to one without the key, and a kit older than 3.2, which does not declare auto,
//     still builds; "on" writes "auto": "on"; "off" writes "auto": "off", which needs kit 3.9 or later:
//     an older kit refuses it); record ONLY when stoily.json sets it to "on" (absent, "" or "off" =
//     recording off, the kit's default: no key at all, so the render is byte-identical to one without
//     it; "on" writes "record": "on", which records staff Codex chats from kit 3.13 — an older kit
//     records nobody), and recordDays ONLY with record "on" and a value set (otherwise no key: the
//     kit keeps 90 days) (any other option of the template is kept as it is; a record or recordDays
//     the template carries is replaced by what stoily.json says, so it is dropped when that is off).
// repoService (the URL of the org's repo service, which makes a store's private repo) is validated
// here and NEVER written into devcontainer.json (a template's own repoService is dropped too): the
// kit (3.22 and later) reads it from <org>/codespace's .devcontainer/stoily.json on GitHub at run
// time, so setting it changes no render and needs no Rebuild. "" or absent = no service. A value
// must be https://<host>[:<port 1-65535>][/<path>] with no user or password (no "@" anywhere), no
// query, no fragment, no space (JavaScript's \s, and U+0085), no ', no control character (U+0000-U+001F,
// U+007F) and no "%" that does not start a %XX escape (two hex digits) — exactly the set the kit's own
// check (ValidURL: this rule plus Go's url.Parse, which refuses a bad escape or a control character) accepts.
// addonRepo (the org add-on: a GitHub repo whose rules.md and skills the kit adds, inside its own frame,
// to Codex's locked rules) is validated the same way and NEVER written either (a template's own
// addonRepo is dropped): the kit reads it from <org>/codespace's .devcontainer/stoily.json on GitHub at
// run time, so a render with it is byte-identical to one without, and it adds NO Codespaces grant (GitHub
// grants a Codespace only repos of its own owner; the one grant stays <org>/*). "" or absent = no add-on.
// A value must be owner/name or owner/name@ref (a branch or tag): owner a GitHub login, name
// [A-Za-z0-9._-]{1,100}, not "." and not ending ".git"; ref [A-Za-z0-9._/-]{1,100} starting with a letter
// or digit, without "//" or "/.", not ending in "/" or ".", no part of it ending ".lock"; no ".." anywhere
// — exactly the set the kit's own check (addon.ParseKey) accepts.
// agents (which AI assistants the org's Codespaces offer, in the order the kit tries them) is validated the
// same way and NEVER written either (a template's own agents is dropped): the kit reads it from
// <org>/codespace's .devcontainer/stoily.json on GitHub at run time, so a render with it is byte-identical
// to one without. "" or absent = auto (kit 3.45.0: Codex and Copilot, by sign-in; a kit before 3.45.0:
// Codex only). The canonical table (the kit's internal/orgagents accepts and refuses exactly these strings;
// test/run's "agents table" block holds the same lists):
//   accepted: "" "codex" "copilot" "codex,copilot" "copilot,codex"
//   refused:  any other string (a name twice, another name, a space, another case, another separator,
//             a third item) and any non-string
// optin (assistants the org opts into BEYOND agents; agents and its table above stay exactly as they are) is
// validated by its SHAPE only and NEVER written either (a template's own optin is dropped): at most 16 names,
// comma-separated, none twice, each [a-z0-9] with an inner "-" allowed (never first or last) and at most 32
// characters; never codex or copilot (those belong in agents); "" or absent = none. Which names a kit takes is
// the kit's call (a kit that does not read the key ignores it: it reads stoily.json key by key), so a new
// assistant's name needs no new renderer. runtime (later run-time settings) is passed through the same way: it
// must be a JSON object of at most 4096 bytes as compact JSON (its content never checked further) and is NEVER
// written (a template's own runtime is dropped). A render with either key is byte-identical to one without.
// imageGeneration (Codex's image tool for the org; default off) is a run-time key too: read by the kit (3.53.0 or
// later; an older kit ignores it, which is off) from <org>/codespace's .devcontainer/stoily.json at every setup,
// NEVER a Feature option and NEVER written into devcontainer.json (a template's own imageGeneration is dropped), so
// a render with it is byte-identical to one without and setting it needs no Rebuild. Exactly "" (or absent) = off
// and "on" = on: any other string (another case, a space, "off") and any non-string is refused here, as agents
// refuses one. The kit accepts the same two values and treats any other as off.
// Everything else comes from the template unchanged. A value that is not valid (the same rules as the
// Feature's install-kit.sh, but "" is fine for clientPrefix), the placeholder YOUR-ORG, an unknown
// key or a template without exactly one
// stoily Feature is refused: exit 1, nothing written. Same inputs → byte-identical output.
'use strict';
const fs = require('fs');
const path = require('path');

const header = (sha) => `// GENERATED from stoilyhq/codespace${sha ? `@${sha}` : ''} — edit .devcontainer/stoily.json`;
// Any reference to the stoily Feature (a tag, a digest, none); exactly one is allowed, and it must be a TAG.
const FEATURE_ANY_RE = /^ghcr\.io\/stoilyhq\/codespace\/stoily([:@]|$)/;
const FEATURE_RE = /^ghcr\.io\/stoilyhq\/codespace\/stoily:[0-9A-Za-z.-]+$/;
const LOGIN_RE = /^[A-Za-z0-9]([A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;
const RULES = {
  org: [LOGIN_RE, 'a GitHub org name'],
  owner: [/^$|^[A-Za-z0-9]([A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/, 'empty or a GitHub login'],
  maxHours: [/^$|^[0-9]{1,2}$/, 'empty or whole hours (0-99)'],
  clientPrefix: [/^$|^[a-z0-9][a-z0-9-]{0,30}$/, 'empty or lowercase letters, digits and -'],
  galleryRepo: [/^$|^([A-Za-z0-9]([A-Za-z0-9-]{0,37}[A-Za-z0-9])?\/)?[A-Za-z0-9._-]{1,100}$/, 'empty, a repo name or owner/name'],
  auto: [/^$|^on$|^off$/, 'empty, "on" or "off"'],
  record: [/^$|^on$|^off$/, 'empty, "on" or "off"'],
  recordDays: [/^$|^[1-9][0-9]{0,2}$/, 'empty or whole days (1-999)'],
  repoService: [/^$|^https:\/\/[A-Za-z0-9.-]+(:[0-9]{1,5})?(\/([^\s'?#@%\u0000-\u001f\u007f\u0085]|%[0-9A-Fa-f]{2})*)?$/, 'empty or an https://host[/path] address (no user, password, query or fragment)'],
  addonRepo: [/^$|^[A-Za-z0-9]([A-Za-z0-9-]{0,37}[A-Za-z0-9])?\/[A-Za-z0-9._-]{1,100}(@[A-Za-z0-9][A-Za-z0-9._\/-]{0,99})?$/, 'empty, owner/name or owner/name@ref (a branch or tag)'],
  agents: [/^$|^(codex|copilot)(,(codex|copilot))?$/, 'empty, "codex", "copilot", "codex,copilot" or "copilot,codex"'],
  optin: [/^$|^[a-z0-9]([a-z0-9-]{0,30}[a-z0-9])?(,[a-z0-9]([a-z0-9-]{0,30}[a-z0-9])?)*$/, 'empty or up to 16 lowercase names (a-z, 0-9 and an inner -, at most 32 characters each), comma-separated, none twice'],
  imageGeneration: [/^(on)?$/, 'empty or "on"'],
};
// optin: at most this many names; and the names that belong in agents, never in optin.
const OPTIN_MAX = 16;
const AGENT_NAMES = ['codex', 'copilot'];
// runtime: at most this many bytes as compact JSON (JSON.stringify of the parsed object).
const OBJECT_MAX_BYTES = 4096;
const DEFAULTS = { owner: '', maxHours: '', clientPrefix: '', galleryRepo: '', auto: '', record: '', recordDays: '', repoService: '', addonRepo: '', agents: '', optin: '', imageGeneration: '' };
// Options written only under a condition (below), never copied as they are.
const CONDITIONAL = new Set(['auto', 'record', 'recordDays', 'repoService', 'addonRepo', 'agents', 'optin', 'imageGeneration']);
// Keys that hold a JSON object, not a string: passed through (only "is an object" is checked), never written.
const OBJECTS = { runtime: 'a JSON object' };
// Every key stoily.json may hold, in the order the unknown-key refusal lists them.
const KEYS = [...Object.keys(RULES), ...Object.keys(OBJECTS)];

// repoService: beyond its regex, refuse any "@" (userinfo, even an empty one: https://@h, https://:@h)
// and a port outside 1-65535. Defence in depth: the regex alone already refuses "@" in host and path,
// so no test can catch this check's removal (kept on purpose: the rule must not rest on one regex).
function repoServiceOk(url) {
  if (url === '') return true;
  if (url.includes('@')) return false;
  const m = /^https:\/\/[A-Za-z0-9.-]+:([0-9]+)/.exec(url);
  if (m && (Number(m[1]) < 1 || Number(m[1]) > 65535)) return false;
  return true;
}

// addonRepo: what its regex cannot say (the kit's addon.ParseKey refuses the same): no ".." anywhere; the
// name (between "/" and the first "@") not "." and not ending ".git"; the ref (after the first "@") without
// "//" or "/.", not ending in "/" or ".", and no "/"-separated part of it ending ".lock".
function addonRepoOk(key) {
  if (key === '') return true;
  if (key.includes('..')) return false;
  const at = key.indexOf('@');
  const repo = at < 0 ? key : key.slice(0, at);
  const name = repo.slice(repo.indexOf('/') + 1);
  if (name === '.' || name.endsWith('.git')) return false;
  if (at < 0) return true;
  const ref = key.slice(at + 1);
  if (ref.includes('//') || ref.includes('/.') || ref.endsWith('/') || ref.endsWith('.')) return false;
  return !ref.split('/').some((part) => part.endsWith('.lock'));
}

// agents: what its regex cannot say — the same name twice ("codex,codex", "copilot,copilot") is refused.
function agentsOk(list) {
  const names = list === '' ? [] : list.split(',');
  return new Set(names).size === names.length;
}

// optin: what its regex cannot say — a name twice ("x,x", "x,y,x") and more than OPTIN_MAX names are refused.
function optinOk(list) {
  const names = list === '' ? [] : list.split(',');
  return names.length <= OPTIN_MAX && new Set(names).size === names.length;
}

function die(msg) { process.stderr.write(`stoily-render: ${msg}\n`); process.exit(1); }

// JSON with comments (// and /* */, outside strings) and trailing commas → plain JSON text.
function stripJsonc(src) {
  let out = '', i = 0, inStr = false;
  while (i < src.length) {
    const c = src[i], n = src[i + 1];
    if (inStr) {
      out += c;
      if (c === '\\') { out += n === undefined ? '' : n; i += 2; continue; }
      if (c === '"') inStr = false;
      i++; continue;
    }
    if (c === '"') { inStr = true; out += c; i++; continue; }
    if (c === '/' && n === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (c === '/' && n === '*') {
      const end = src.indexOf('*/', i + 2);
      if (end < 0) throw new Error('an unterminated /* comment');
      i = end + 2; continue;
    }
    out += c; i++;
  }
  // trailing commas, outside strings: a second pass that again skips strings
  let res = ''; inStr = false;
  for (let j = 0; j < out.length; j++) {
    const c = out[j];
    if (inStr) { res += c; if (c === '\\') { res += out[++j] || ''; } else if (c === '"') inStr = false; continue; }
    if (c === '"') { inStr = true; res += c; continue; }
    if (c === ',') { let k = j + 1; while (/\s/.test(out[k] || '')) k++; if (out[k] === '}' || out[k] === ']') continue; }
    res += c;
  }
  return res;
}

function readJsonc(file, what) {
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch (e) { die(`cannot read ${what} ${file}: ${e.code || e.message}`); }
  try { return JSON.parse(stripJsonc(text)); } catch (e) { die(`${what} ${file} is not valid JSON: ${e.message}`); }
}

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

function main(argv) {
  if (argv[0] === '--org') { // the placeholder check: never fails, "" when it cannot read the file
    let org = '';
    try { const c = JSON.parse(stripJsonc(fs.readFileSync(argv[1], 'utf8'))); if (isObj(c) && typeof c.org === 'string') org = c.org; } catch (_) { /* "" */ }
    process.stdout.write(`${org}\n`);
    return;
  }
  let sha = '';
  if (argv[0] === '--source') {
    sha = argv[1] || '';
    if (!/^[0-9a-f]{40}$/.test(sha)) die(`--source ${JSON.stringify(sha)} is not a commit sha`);
    argv = argv.slice(2);
  }
  if (argv.length !== 3) die('usage: stoily-render.js [--source <sha>] <template devcontainer.json> <stoily.json> <out devcontainer.json>');
  const [tplFile, cfgFile, outFile] = argv;
  const tpl = readJsonc(tplFile, 'the template');
  const cfg = readJsonc(cfgFile, '.devcontainer/stoily.json');

  // ── stoily.json: exactly the known keys, each a valid string (runtime: an object) ──
  if (!isObj(cfg)) die('.devcontainer/stoily.json must be a JSON object');
  for (const k of Object.keys(cfg)) if (!KEYS.includes(k)) die(`.devcontainer/stoily.json: unknown key "${k}" (allowed: ${KEYS.join(', ')})`);
  const v = Object.assign({}, DEFAULTS, cfg);
  if (!('org' in cfg)) die('.devcontainer/stoily.json: "org" is missing — set it to your GitHub org');
  for (const [k, [re, want]] of Object.entries(RULES)) {
    if (typeof v[k] !== 'string') die(`.devcontainer/stoily.json: "${k}" must be a string (${want})`);
    if (!re.test(v[k]) || (k === 'galleryRepo' && v[k].includes('..')) || (k === 'repoService' && !repoServiceOk(v[k])) || (k === 'addonRepo' && !addonRepoOk(v[k])) || (k === 'agents' && !agentsOk(v[k])) || (k === 'optin' && !optinOk(v[k]))) die(`.devcontainer/stoily.json: "${k}" = ${JSON.stringify(v[k])} is not ${want}`);
  }
  const inAgents = v.optin === '' ? [] : v.optin.split(',').filter((n) => AGENT_NAMES.includes(n));
  if (inAgents.length > 0) die(`.devcontainer/stoily.json: "optin" = ${JSON.stringify(v.optin)} names ${inAgents.join(' and ')}: Codex and Copilot belong in "agents", never in "optin"`);
  for (const [k, want] of Object.entries(OBJECTS)) {
    if (!Object.hasOwn(cfg, k)) continue;
    if (!isObj(cfg[k])) die(`.devcontainer/stoily.json: "${k}" must be ${want}`);
    const bytes = Buffer.byteLength(JSON.stringify(cfg[k]), 'utf8');
    if (bytes > OBJECT_MAX_BYTES) die(`.devcontainer/stoily.json: "${k}" is ${bytes} bytes as JSON (at most ${OBJECT_MAX_BYTES})`);
  }
  if (v.org.toUpperCase() === 'YOUR-ORG') die('.devcontainer/stoily.json: "org" is still the placeholder YOUR-ORG — set it to your GitHub org');

  // ── the template: exactly one stoily Feature ──
  if (!isObj(tpl) || !isObj(tpl.features)) die('the template has no "features" object');
  const keys = Object.keys(tpl.features).filter((k) => FEATURE_ANY_RE.test(k));
  if (keys.length !== 1) die(`the template must reference the stoily Feature exactly once (found ${keys.length})`);
  if (!FEATURE_RE.test(keys[0])) die(`the template's stoily Feature ${JSON.stringify(keys[0])} is not ghcr.io/stoilyhq/codespace/stoily:<tag>`);
  const fk = keys[0];
  // stoily.json's options first, in RULES' order, then the template's others: an org that still sends
  // clientPrefix gets it where it always stood, also once the template no longer carries it.
  const own = isObj(tpl.features[fk]) ? tpl.features[fk] : {};
  const opts = {};
  for (const k of Object.keys(RULES)) if (!CONDITIONAL.has(k)) opts[k] = v[k];
  for (const k of Object.keys(own)) if (!Object.hasOwn(opts, k)) opts[k] = own[k];
  // clientPrefix: retired (kit#79). "" or absent = no key, a template's own included.
  if (v.clientPrefix === '') delete opts.clientPrefix;
  // auto: written only when "on" or "off"; "" = no key at all (the kit's default; never "auto": "",
  // which a 3.1 kit would refuse). "off" is the opt-out and needs kit 3.9 or later.
  delete opts.auto;
  if (v.auto === 'on' || v.auto === 'off') opts.auto = v.auto;
  // record: written only when "on" ("", "off" and absent = off = no key: a kit older than 3.13 never
  // sees it, and the render is byte-identical to one without it). recordDays: only with record "on"
  // and a value (no key = the kit's 90 days). Deleted first, so a template's own value never counts.
  delete opts.record;
  delete opts.recordDays;
  if (v.record === 'on') {
    opts.record = 'on';
    if (v.recordDays !== '') opts.recordDays = v.recordDays;
  }
  // repoService and addonRepo: never written (the kit reads both from GitHub at run time); a template's own is dropped.
  // Both are CONDITIONAL too, so stoily.json's value is never copied in above. That entry is defence in depth:
  // this delete alone also keeps stoily.json's value out, so removing only the CONDITIONAL entry fails no test;
  // the delete is the one guard that also drops a template's own value.
  delete opts.repoService;
  delete opts.addonRepo;
  // agents: never written either (the kit reads it from GitHub at run time); CONDITIONAL keeps stoily.json's
  // value out, and this delete drops a template's own (the one test that pins it: a template carrying agents).
  delete opts.agents;
  // optin and runtime: never written either (a kit that reads them reads them from GitHub at run time, as agents); a
  // template's own is dropped.
  // optin is CONDITIONAL and runtime is no RULES key, so stoily.json's value is never copied in above; these deletes
  // are the guards that drop a template's own (removing only optin's CONDITIONAL entry fails no test: the delete
  // covers it, as for repoService).
  delete opts.optin;
  delete opts.runtime;
  // imageGeneration: never written either (the kit reads it from GitHub at every setup; it is no Feature option, and a
  // rendered change would roll a Rebuild across the org); CONDITIONAL keeps stoily.json's value out, and this delete
  // drops a template's own (removing only the CONDITIONAL entry fails no test: the delete covers it, as for optin).
  delete opts.imageGeneration;
  tpl.features[fk] = opts;

  // ── the ONE Codespaces grant: <org>/* (built fresh: no other grant survives) ──
  if (tpl.customizations !== undefined && !isObj(tpl.customizations)) die('the template\'s "customizations" is not an object');
  tpl.customizations = tpl.customizations || {};
  if (tpl.customizations.codespaces !== undefined && !isObj(tpl.customizations.codespaces)) die('the template\'s "customizations.codespaces" is not an object');
  tpl.customizations.codespaces = tpl.customizations.codespaces || {};
  tpl.customizations.codespaces.repositories = { [`${v.org}/*`]: { permissions: { contents: 'write' } } };

  const text = `${header(sha)}\n${JSON.stringify(tpl, null, 2)}\n`;
  const tmp = path.join(path.dirname(outFile), `.${path.basename(outFile)}.tmp-${process.pid}`);
  try {
    fs.writeFileSync(tmp, text);
    fs.renameSync(tmp, outFile);
  } catch (e) {
    try { fs.unlinkSync(tmp); } catch (_) { /* never written */ }
    die(`cannot write ${outFile}: ${e.code || e.message}`);
  }
}

main(process.argv.slice(2));
