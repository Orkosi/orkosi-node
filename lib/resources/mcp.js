'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

/** Model Context Protocol transport */
module.exports = (client) => ({
  /**
   * Transport note: this server answers POST only (no server-sent events)
   * GET /mcp
   */
  mcpInfo: () => client.request('GET', '/mcp', { auth: false }),

  /**
   * Model Context Protocol endpoint (Streamable HTTP, stateless)
   * POST /mcp
   */
  mcp: (body) => client.request('POST', '/mcp', { body }),
});
