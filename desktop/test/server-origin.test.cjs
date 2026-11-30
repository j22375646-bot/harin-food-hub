'use strict';
// Guards the server move: the trusted origin lives in server-origin.cjs only, so changing servers is one edit.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { HARIN_ORIGIN } = require('../server-origin.cjs');
const policy = require('../connection-policy.cjs');

const desktop = path.join(__dirname, '..');
// Sandboxed renderer scripts cannot require the module, so they repeat the origin and must stay in sync.
const RENDERER_COPIES = [
  ['ui/assistant-ads.js', /copyEventText\('(https:\/\/[^/']+)\/api\/reports\//g],
  ['ui/assistant-hermes-guide.js', /BASE='(https:\/\/[^/']+)\/integrations\//g],
];

test('connection policy trusts exactly the origin declared in server-origin.cjs', () => {
  assert.equal(policy.HARIN_ORIGIN, HARIN_ORIGIN);
  assert.match(HARIN_ORIGIN, /^https:\/\/[a-z0-9.-]+$/);
});

test('every main-process module is listed in the installer file list', () => {
  // build.files is an explicit allowlist; a module left out ships an app that fails on require at startup.
  const files = require('../package.json').build.files;
  const missing = fs.readdirSync(desktop).filter(name => name.endsWith('.cjs') && !files.includes(name));
  assert.deepEqual(missing, []);
});

test('no main-process module hardcodes a server origin outside server-origin.cjs', () => {
  const offenders = fs.readdirSync(desktop)
    .filter(name => name.endsWith('.cjs') && name !== 'server-origin.cjs')
    .filter(name => /https:\/\/harin-cafe24-sync\.vercel\.app|https:\/\/[a-z0-9-]+\.vercel\.app/.test(fs.readFileSync(path.join(desktop, name), 'utf8')));
  assert.deepEqual(offenders, []);
});

test('renderer copies of the origin match server-origin.cjs', () => {
  for (const [rel, pattern] of RENDERER_COPIES) {
    const source = fs.readFileSync(path.join(desktop, rel), 'utf8');
    const origins = [...source.matchAll(pattern)].map(m => m[1]);
    assert.ok(origins.length > 0, `${rel} should contain the server origin`);
    for (const origin of origins) assert.equal(origin, HARIN_ORIGIN, `${rel} still points at ${origin}`);
  }
});
