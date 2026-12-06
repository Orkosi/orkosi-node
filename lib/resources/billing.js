'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

/** billing */
module.exports = (client) => ({
  /**
   * Spend summary of the workspace
   * GET /costs
   */
  costs: () => client.request('GET', '/costs'),

  /**
   * Credit balance of the workspace
   * GET /credits
   */
  getCredits: () => client.request('GET', '/credits'),

  /**
   * Credit charges of the last days, per task
   * GET /credits/ledger
   * Query: days, limit
   */
  getCreditsLedger: (query) => client.request('GET', '/credits/ledger', { query }),

  /**
   * A payment link for the person: the plan, or a credit pack
   * POST /billing/payment-link
   */
  createPaymentLink: (body) => client.request('POST', '/billing/payment-link', { body }),
});
