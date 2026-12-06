'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

const e = encodeURIComponent;

/** companies */
module.exports = (client) => ({
  /**
   * List companies
   * GET /companies
   * Query: limit, offset
   */
  listCompanies: (query) => client.request('GET', '/companies', { query }),

  /**
   * Create a company
   * POST /companies
   */
  createCompany: (body) => client.request('POST', '/companies', { body }),

  /**
   * Get a company
   * GET /companies/{id}
   */
  getCompany: (id) => client.request('GET', `/companies/${e(id)}`),

  /**
   * List members
   * GET /companies/{id}/members
   */
  listCompanyMembers: (id) => client.request('GET', `/companies/${e(id)}/members`),

  /**
   * Add a member
   * POST /companies/{id}/members
   */
  addCompanyMember: (id, body) => client.request('POST', `/companies/${e(id)}/members`, { body }),

  /**
   * Remove a member
   * DELETE /companies/{id}/members/{userId}
   */
  removeCompanyMember: (id, userId) => client.request('DELETE', `/companies/${e(id)}/members/${e(userId)}`),
});
