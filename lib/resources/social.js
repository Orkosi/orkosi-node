'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

const e = encodeURIComponent;

/** Social publishing: write, schedule and publish posts on the connected accounts */
module.exports = (client) => ({
  /**
   * The social accounts connected to the workspace
   * GET /social/accounts
   */
  listSocialAccounts: () => client.request('GET', '/social/accounts'),

  /**
   * Every network a post can go to and what a post may contain on it
   * GET /social/platforms
   */
  listSocialPlatforms: () => client.request('GET', '/social/platforms'),

  /**
   * Which networks take a first comment or a thread, and the limits of a thread part
   * GET /social/capabilities
   */
  getSocialCapabilities: () => client.request('GET', '/social/capabilities'),

  /**
   * The posts of the workspace, newest first
   * GET /social/posts
   * Query: limit, offset, status, product, from, to
   */
  listSocialPosts: (query) => client.request('GET', '/social/posts', { query }),

  /**
   * Create a post: a draft, a scheduled post, or published now
   * POST /social/posts
   */
  createSocialPost: (body) => client.request('POST', '/social/posts', { body }),

  /**
   * One post with its outcome on each network
   * GET /social/posts/{id}
   */
  getSocialPost: (id) => client.request('GET', `/social/posts/${e(id)}`),

  /**
   * Edit or (re)schedule a draft, scheduled or failed post
   * PATCH /social/posts/{id}
   */
  updateSocialPost: (id, body) => client.request('PATCH', `/social/posts/${e(id)}`, { body }),

  /**
   * Remove a post from the workspace
   * DELETE /social/posts/{id}
   */
  deleteSocialPost: (id) => client.request('DELETE', `/social/posts/${e(id)}`),

  /**
   * Publish a post now
   * POST /social/posts/{id}/publish
   */
  publishSocialPost: (id) => client.request('POST', `/social/posts/${e(id)}/publish`),

  /**
   * Cancel a draft, scheduled or failed post
   * POST /social/posts/{id}/cancel
   */
  cancelSocialPost: (id) => client.request('POST', `/social/posts/${e(id)}/cancel`),

  /**
   * What the networks report for a published post
   * GET /social/posts/{id}/metrics
   */
  getSocialPostMetrics: (id) => client.request('GET', `/social/posts/${e(id)}/metrics`),

  /**
   * Followers and reach per account, and the posts that did best
   * GET /social/analytics
   * Query: from, to, account_id
   */
  getSocialAnalytics: (query) => client.request('GET', '/social/analytics', { query }),

  /**
   * A link the person opens to connect a social account, an ad account or an app
   * POST /connect/handover
   */
  createConnectHandover: (body) => client.request('POST', '/connect/handover', { body }),

  /**
   * The newest connect links of the workspace
   * GET /connect/links
   * Query: limit, offset
   */
  listConnectLinks: (query) => client.request('GET', '/connect/links', { query }),

  /**
   * Make a single-use link where one of your users connects a social account
   * POST /connect/links
   */
  createConnectLink: (body) => client.request('POST', '/connect/links', { body }),

  /**
   * One connect link: its state, and the connected account once it completed
   * GET /connect/links/{id}
   */
  getConnectLink: (id) => client.request('GET', `/connect/links/${e(id)}`),

  /**
   * Revoke a connect link that has not finished
   * DELETE /connect/links/{id}
   */
  revokeConnectLink: (id) => client.request('DELETE', `/connect/links/${e(id)}`),
});
