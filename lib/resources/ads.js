'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

const e = encodeURIComponent;

/** Ads: campaigns, ad sets, ads and creatives, put live on Meta */
module.exports = (client) => ({
  /**
   * The ad accounts a campaign can run on
   * GET /ads/accounts
   */
  listAdAccounts: () => client.request('GET', '/ads/accounts'),

  /**
   * The objectives a campaign can have
   * GET /ads/objectives
   */
  listAdObjectives: () => client.request('GET', '/ads/objectives'),

  /**
   * Find interests or places to target
   * GET /ads/targeting/search
   * Query: q, type, country, limit
   */
  searchAdTargeting: (query) => client.request('GET', '/ads/targeting/search', { query }),

  /**
   * The campaigns of the workspace, newest first
   * GET /ads/campaigns
   * Query: limit, offset, status, product, provider
   */
  listAdCampaigns: (query) => client.request('GET', '/ads/campaigns', { query }),

  /**
   * Create a campaign as a draft
   * POST /ads/campaigns
   */
  createAdCampaign: (body) => client.request('POST', '/ads/campaigns', { body }),

  /**
   * One campaign with its ad sets and ads
   * GET /ads/campaigns/{id}
   */
  getAdCampaign: (id) => client.request('GET', `/ads/campaigns/${e(id)}`),

  /**
   * Change a campaign
   * PATCH /ads/campaigns/{id}
   */
  updateAdCampaign: (id, body) => client.request('PATCH', `/ads/campaigns/${e(id)}`, { body }),

  /**
   * Remove a campaign
   * DELETE /ads/campaigns/{id}
   */
  deleteAdCampaign: (id) => client.request('DELETE', `/ads/campaigns/${e(id)}`),

  /**
   * Put a campaign live on Meta: real spend starts
   * POST /ads/campaigns/{id}/publish
   */
  publishAdCampaign: (id, body) => client.request('POST', `/ads/campaigns/${e(id)}/publish`, { body }),

  /**
   * Pause a live campaign: the spend stops
   * POST /ads/campaigns/{id}/pause
   */
  pauseAdCampaign: (id) => client.request('POST', `/ads/campaigns/${e(id)}/pause`),

  /**
   * Resume a paused campaign: the spend starts again
   * POST /ads/campaigns/{id}/resume
   */
  resumeAdCampaign: (id, body) => client.request('POST', `/ads/campaigns/${e(id)}/resume`, { body }),

  /**
   * Impressions, reach, clicks, conversions and spend of a campaign
   * GET /ads/campaigns/{id}/metrics
   * Query: from, to, granularity
   */
  getAdCampaignMetrics: (id, query) => client.request('GET', `/ads/campaigns/${e(id)}/metrics`, { query }),

  /**
   * The ad sets of a campaign
   * GET /ads/campaigns/{id}/adsets
   */
  listAdSets: (id) => client.request('GET', `/ads/campaigns/${e(id)}/adsets`),

  /**
   * Add an ad set: an audience and its budget
   * POST /ads/campaigns/{id}/adsets
   */
  createAdSet: (id, body) => client.request('POST', `/ads/campaigns/${e(id)}/adsets`, { body }),

  /**
   * Change an ad set
   * PATCH /ads/campaigns/{id}/adsets/{setId}
   */
  updateAdSet: (id, setId, body) => client.request('PATCH', `/ads/campaigns/${e(id)}/adsets/${e(setId)}`, { body }),

  /**
   * Remove an ad set
   * DELETE /ads/campaigns/{id}/adsets/{setId}
   */
  deleteAdSet: (id, setId) => client.request('DELETE', `/ads/campaigns/${e(id)}/adsets/${e(setId)}`),

  /**
   * The ads of a campaign
   * GET /ads/campaigns/{id}/ads
   */
  listAds: (id) => client.request('GET', `/ads/campaigns/${e(id)}/ads`),

  /**
   * Add an ad: a creative shown to an ad set
   * POST /ads/campaigns/{id}/ads
   */
  createAd: (id, body) => client.request('POST', `/ads/campaigns/${e(id)}/ads`, { body }),

  /**
   * Change an ad
   * PATCH /ads/campaigns/{id}/ads/{adId}
   */
  updateAd: (id, adId, body) => client.request('PATCH', `/ads/campaigns/${e(id)}/ads/${e(adId)}`, { body }),

  /**
   * Remove an ad
   * DELETE /ads/campaigns/{id}/ads/{adId}
   */
  deleteAd: (id, adId) => client.request('DELETE', `/ads/campaigns/${e(id)}/ads/${e(adId)}`),

  /**
   * The creatives of the workspace: the text and picture of an ad
   * GET /ads/creatives
   * Query: limit, offset, product, status
   */
  listAdCreatives: (query) => client.request('GET', '/ads/creatives', { query }),

  /**
   * Add a creative from text and a picture or video you already have
   * POST /ads/creatives
   */
  createAdCreative: (body) => client.request('POST', '/ads/creatives', { body }),

  /**
   * One creative
   * GET /ads/creatives/{id}
   */
  getAdCreative: (id) => client.request('GET', `/ads/creatives/${e(id)}`),

  /**
   * Change a creative
   * PATCH /ads/creatives/{id}
   */
  updateAdCreative: (id, body) => client.request('PATCH', `/ads/creatives/${e(id)}`, { body }),

  /**
   * Remove a creative
   * DELETE /ads/creatives/{id}
   */
  deleteAdCreative: (id) => client.request('DELETE', `/ads/creatives/${e(id)}`),

  /**
   * Every campaign added up: totals, the daily series and the campaigns
   * GET /ads/metrics/overview
   * Query: from, to, product
   */
  getAdsOverview: (query) => client.request('GET', '/ads/metrics/overview', { query }),

  /**
   * Pacing per campaign: budget, spent, share of the cap, projected spend and alerts
   * GET /ads/budget
   * Query: from, to, product
   */
  getAdsBudget: (query) => client.request('GET', '/ads/budget', { query }),
});
