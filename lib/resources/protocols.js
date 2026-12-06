'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

const e = encodeURIComponent;

/** protocols */
module.exports = (client) => ({
  /**
   * List protocols
   * GET /protocols
   * Query: limit, offset
   */
  listProtocols: (query) => client.request('GET', '/protocols', { query }),

  /**
   * Create a protocol
   * POST /protocols
   */
  createProtocol: (body) => client.request('POST', '/protocols', { body }),

  /**
   * Get a protocol
   * GET /protocols/{id}
   */
  getProtocol: (id) => client.request('GET', `/protocols/${e(id)}`),

  /**
   * Run a protocol
   * POST /protocols/{id}/run
   */
  runProtocol: (id, body) => client.request('POST', `/protocols/${e(id)}/run`, { body }),
});
