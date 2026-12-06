'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

const e = encodeURIComponent;

/** Brand radar: what is said about a business on the web, Reddit, X and elsewhere, which mentions are harmful, and who is behind each website */
module.exports = (client) => ({
  /**
   * The brand radar of one product
   * GET /radar
   * Query: product_slug
   */
  getBrandRadar: (query) => client.request('GET', '/radar', { query }),

  /**
   * Set the brand radar up for a product, or change what it watches
   * PUT /radar/monitor
   */
  saveBrandRadarMonitor: (body) => client.request('PUT', '/radar/monitor', { body }),

  /**
   * Every monitor of the workspace
   * GET /radar/monitors
   */
  listBrandRadarMonitors: () => client.request('GET', '/radar/monitors'),

  /**
   * One monitor: figures, last scans, the watched website
   * GET /radar/monitors/{id}
   */
  getBrandRadarMonitor: (id) => client.request('GET', `/radar/monitors/${e(id)}`),

  /**
   * The last scans of a monitor
   * GET /radar/monitors/{id}/scans
   */
  listBrandRadarScans: (id) => client.request('GET', `/radar/monitors/${e(id)}/scans`),

  /**
   * Start a scan now
   * POST /radar/monitors/{id}/scans
   */
  startBrandRadarScan: (id) => client.request('POST', `/radar/monitors/${e(id)}/scans`),

  /**
   * The mentions a monitor holds
   * GET /radar/monitors/{id}/mentions
   * Query: source, sentiment, harmful, status, q, limit, offset
   */
  listBrandRadarMentions: (id, query) => client.request('GET', `/radar/monitors/${e(id)}/mentions`, { query }),

  /**
   * What the watched website shows to the outside
   * GET /radar/monitors/{id}/site
   * Query: fresh
   */
  getBrandRadarOwnSite: (id, query) => client.request('GET', `/radar/monitors/${e(id)}/site`, { query }),

  /**
   * One mention with what is known about its website
   * GET /radar/mentions/{id}
   * Query: fresh
   */
  getBrandRadarMention: (id, query) => client.request('GET', `/radar/mentions/${e(id)}`, { query }),

  /**
   * Mark a mention reviewed, dismissed or new again
   * PATCH /radar/mentions/{id}
   */
  updateBrandRadarMention: (id, body) => client.request('PATCH', `/radar/mentions/${e(id)}`, { body }),

  /**
   * Hand a mention to the product’s agents as a task
   * POST /radar/mentions/{id}/task
   */
  createBrandRadarMentionTask: (id) => client.request('POST', `/radar/mentions/${e(id)}/task`),
});
