'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

const e = encodeURIComponent;

/** agents */
module.exports = (client) => ({
  /**
   * List agents
   * GET /agents
   * Query: limit, offset
   */
  listAgents: (query) => client.request('GET', '/agents', { query }),

  /**
   * Create a agent
   * POST /agents
   */
  createAgent: (body) => client.request('POST', '/agents', { body }),

  /**
   * Get a agent
   * GET /agents/{id}
   */
  getAgent: (id) => client.request('GET', `/agents/${e(id)}`),

  /**
   * Update a agent
   * PATCH /agents/{id}
   */
  updateAgent: (id, body) => client.request('PATCH', `/agents/${e(id)}`, { body }),

  /**
   * Archive a agent
   * DELETE /agents/{id}
   */
  deleteAgent: (id) => client.request('DELETE', `/agents/${e(id)}`),
});
