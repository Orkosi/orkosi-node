'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

const e = encodeURIComponent;

/** templates */
module.exports = (client) => ({
  /**
   * List templates
   * GET /templates
   * Query: limit, offset
   */
  listTemplates: (query) => client.request('GET', '/templates', { query }),

  /**
   * Create a template
   * POST /templates
   */
  createTemplate: (body) => client.request('POST', '/templates', { body }),

  /**
   * Get a template
   * GET /templates/{id}
   */
  getTemplate: (id) => client.request('GET', `/templates/${e(id)}`),

  /**
   * Update a template
   * PATCH /templates/{id}
   */
  updateTemplate: (id, body) => client.request('PATCH', `/templates/${e(id)}`, { body }),

  /**
   * Archive a template
   * DELETE /templates/{id}
   */
  deleteTemplate: (id) => client.request('DELETE', `/templates/${e(id)}`),
});
