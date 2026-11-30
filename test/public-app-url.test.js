'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { publicAppUrl, DEFAULT_PUBLIC_APP_URL } = require('../lib/public-app-url.js');

test('defaults to the current deployment when PUBLIC_APP_URL is unset or blank', () => {
  assert.equal(publicAppUrl({}), DEFAULT_PUBLIC_APP_URL);
  assert.equal(publicAppUrl({ PUBLIC_APP_URL: '   ' }), DEFAULT_PUBLIC_APP_URL);
});

test('uses an https PUBLIC_APP_URL and trims trailing slashes', () => {
  assert.equal(publicAppUrl({ PUBLIC_APP_URL: 'https://moaon.example.com/' }), 'https://moaon.example.com');
  assert.equal(publicAppUrl({ PUBLIC_APP_URL: 'https://moaon.example.com:8443' }), 'https://moaon.example.com:8443');
});

test('rejects non-https or path-bearing values instead of linking to them', () => {
  assert.equal(publicAppUrl({ PUBLIC_APP_URL: 'http://moaon.example.com' }), DEFAULT_PUBLIC_APP_URL);
  assert.equal(publicAppUrl({ PUBLIC_APP_URL: 'https://moaon.example.com/api' }), DEFAULT_PUBLIC_APP_URL);
  assert.equal(publicAppUrl({ PUBLIC_APP_URL: 'javascript:alert(1)' }), DEFAULT_PUBLIC_APP_URL);
});
