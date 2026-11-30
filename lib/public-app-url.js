'use strict';
// Public Moaon server origin for links and server-to-server calls. Set PUBLIC_APP_URL when the server moves;
// the default keeps the current deployment so nothing changes until that variable is set.
const DEFAULT_PUBLIC_APP_URL = 'https://harin-cafe24-sync.vercel.app';

function publicAppUrl(env = process.env) {
  const value = String(env.PUBLIC_APP_URL || '').trim().replace(/\/+$/, '');
  return /^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(value) ? value : DEFAULT_PUBLIC_APP_URL;
}

module.exports = { publicAppUrl, DEFAULT_PUBLIC_APP_URL };
