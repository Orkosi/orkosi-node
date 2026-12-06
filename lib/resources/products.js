'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

const e = encodeURIComponent;

/** The products (apps, sites, SaaS) of the workspace */
module.exports = (client) => ({
  /**
   * List products
   * GET /products
   * Query: limit, offset, status
   */
  listProducts: (query) => client.request('GET', '/products', { query }),

  /**
   * Create a product
   * POST /products
   */
  createProduct: (body) => client.request('POST', '/products', { body }),

  /**
   * Get a product
   * GET /products/{id}
   */
  getProduct: (id) => client.request('GET', `/products/${e(id)}`),

  /**
   * Rename, describe, pause, resume or archive a product
   * PATCH /products/{id}
   */
  updateProduct: (id, body) => client.request('PATCH', `/products/${e(id)}`, { body }),

  /**
   * Archive a product (nothing is deleted)
   * DELETE /products/{id}
   */
  archiveProduct: (id) => client.request('DELETE', `/products/${e(id)}`),

  /**
   * Status of a product: hosting environments, latest builds/deploys and tasks
   * GET /products/{id}/status
   */
  getProductStatus: (id) => client.request('GET', `/products/${e(id)}/status`),

  /**
   * Analytics of a product: visitors, visits, pageviews, bounce rate, visit duration and the chart
   * GET /products/{id}/analytics
   * Query: period, date, from, to, tz, interval, compare, filters
   */
  getProductAnalytics: (id, query) => client.request('GET', `/products/${e(id)}/analytics`, { query }),

  /**
   * Analytics of a product grouped by one dimension (pages, sources, countries, devices, events…)
   * GET /products/{id}/analytics/breakdown
   * Query: dimension, period, date, from, to, tz, interval, compare, filters, limit, offset, search
   */
  getProductAnalyticsBreakdown: (id, query) =>
    client.request('GET', `/products/${e(id)}/analytics/breakdown`, { query }),

  /**
   * Revenue of a product by source: which channel the visitors, sign-ups, customers and revenue came from
   * GET /products/{id}/revenue-sources
   * Query: range, by, model
   */
  getProductRevenueSources: (id, query) => client.request('GET', `/products/${e(id)}/revenue-sources`, { query }),
});
