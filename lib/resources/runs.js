'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

const e = encodeURIComponent;

/** runs */
module.exports = (client) => ({
  /**
   * List agent runs
   * GET /runs
   * Query: limit, offset
   */
  listRuns: (query) => client.request('GET', '/runs', { query }),

  /**
   * Get an agent run
   * GET /runs/{id}
   */
  getRun: (id) => client.request('GET', `/runs/${e(id)}`),
});
