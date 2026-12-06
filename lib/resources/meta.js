'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

/** meta */
module.exports = (client) => ({
  /**
   * This document
   * GET /openapi.json
   */
  openapi: () => client.request('GET', '/openapi.json', { auth: false }),

  /**
   * API health
   * GET /health
   */
  health: () => client.request('GET', '/health', { auth: false }),
});
