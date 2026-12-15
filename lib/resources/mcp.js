'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

const e = encodeURIComponent;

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

  /**
   * Transport note: this address answers POST only (no server-sent events)
   * GET /mcp/{profile}
   */
  mcpDirectoryInfo: (profile) => client.request('GET', `/mcp/${e(profile)}`, { auth: false }),

  /**
   * The same endpoint with the reduced tool list an assistant directory is given
   * POST /mcp/{profile}
   */
  mcpDirectory: (profile, body) => client.request('POST', `/mcp/${e(profile)}`, { body }),
});
