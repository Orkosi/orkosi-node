'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

const e = encodeURIComponent;

/** The actions of the Orkosi assistant, for an assistant you bring */
module.exports = (client) => ({
  /**
   * The actions of the Orkosi assistant this key can run
   * GET /actions
   */
  listActions: () => client.request('GET', '/actions'),

  /**
   * Run one action of the Orkosi assistant for the workspace
   * POST /actions/{name}
   */
  runAction: (name, body) => client.request('POST', `/actions/${e(name)}`, { body }),

  /**
   * Send the answer of the person to a proposed change
   * POST /confirmations/{id}
   */
  decideConfirmation: (id, body) => client.request('POST', `/confirmations/${e(id)}`, { body }),
});
