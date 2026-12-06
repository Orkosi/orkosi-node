'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

/** Sign up and identity */
module.exports = (client) => ({
  /**
   * Create an account and get an API key
   * POST /signup
   */
  signup: (body) => client.request('POST', '/signup', { body, auth: false }),

  /**
   * Who am I: workspace, plan, scopes and credit balance
   * GET /me
   */
  me: () => client.request('GET', '/me'),
});
