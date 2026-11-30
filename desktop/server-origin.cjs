'use strict';
// Single trusted Moaon server origin. Moving the server means changing this one line and shipping a signed release;
// it is deliberately not read from the environment or user settings because the app trusts every request to it.
const HARIN_ORIGIN = 'https://harin-cafe24-sync.vercel.app';
module.exports = { HARIN_ORIGIN };
