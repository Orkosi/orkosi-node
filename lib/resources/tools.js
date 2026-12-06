'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

const e = encodeURIComponent;

/** Free utilities that run without credits: SEO, text, data, developer, business */
module.exports = (client) => ({
  /**
   * The free tools an agent can run, with their input schema
   * GET /tools
   * Query: lang
   */
  listFreeTools: (query) => client.request('GET', '/tools', { query, auth: false }),

  /**
   * Run one free tool
   * POST /tools/{slug}/run
   * Query: lang
   */
  runFreeTool: (slug, body, query) => client.request('POST', `/tools/${e(slug)}/run`, { body, query }),
});
