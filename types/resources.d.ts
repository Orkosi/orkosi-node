// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

/** A value placed in the route: an id or a slug. */
export type PathValue = string | number;
/** Query parameters: scalars, lists of scalars (repeated), anything else is sent as one JSON string. */
export type Query = Record<string, unknown>;
/** A JSON request body. */
export type Body = Record<string, unknown>;

/** Sign up and identity */
export interface AccountResource {
  /** Create an account and get an API key. POST /signup */
  signup(body: Body): Promise<any>;
  /** Who am I: workspace, plan, scopes and credit balance. GET /me */
  me(): Promise<any>;
}

/** The products (apps, sites, SaaS) of the workspace */
export interface ProductsResource {
  /** List products. GET /products. Query: limit, offset, status */
  listProducts(query?: Query): Promise<any>;
  /** Create a product. POST /products */
  createProduct(body: Body): Promise<any>;
  /** Get a product. GET /products/{id} */
  getProduct(id: PathValue): Promise<any>;
  /** Rename, describe, pause, resume or archive a product. PATCH /products/{id} */
  updateProduct(id: PathValue, body: Body): Promise<any>;
  /** Archive a product (nothing is deleted). DELETE /products/{id} */
  archiveProduct(id: PathValue): Promise<any>;
  /** Status of a product: hosting environments, latest builds/deploys and tasks. GET /products/{id}/status */
  getProductStatus(id: PathValue): Promise<any>;
  /** Analytics of a product: visitors, visits, pageviews, bounce rate, visit duration and the chart. GET /products/{id}/analytics. Query: period, date, from, to, tz, interval, compare, filters */
  getProductAnalytics(id: PathValue, query?: Query): Promise<any>;
  /** Analytics of a product grouped by one dimension (pages, sources, countries, devices, events…). GET /products/{id}/analytics/breakdown. Query: dimension, period, date, from, to, tz, interval, compare, filters, limit, offset, search */
  getProductAnalyticsBreakdown(id: PathValue, query?: Query): Promise<any>;
  /** Revenue of a product by source: which channel the visitors, sign-ups, customers and revenue came from. GET /products/{id}/revenue-sources. Query: range, by, model */
  getProductRevenueSources(id: PathValue, query?: Query): Promise<any>;
}

/** Work orders on a product; Orkosi builds them */
export interface TasksResource {
  /** List tasks. GET /tasks. Query: limit, offset, status, priority, product_id, assignee */
  listTasks(query?: Query): Promise<any>;
  /** Create a task on a product. POST /tasks */
  createTask(body: Body): Promise<any>;
  /** Get a task. GET /tasks/{id} */
  getTask(id: PathValue): Promise<any>;
  /** Update a task. PATCH /tasks/{id} */
  updateTask(id: PathValue, body: Body): Promise<any>;
  /** Cancel a task (status cancelled). DELETE /tasks/{id} */
  cancelTask(id: PathValue): Promise<any>;
  /** Approve, reject or answer a task that waits for the person. POST /tasks/{id}/decide */
  decideTask(id: PathValue, body: Body): Promise<any>;
  /** The task report as Markdown. GET /tasks/{id}/report */
  getTaskReport(id: PathValue): Promise<any>;
}

/** agents */
export interface AgentsResource {
  /** List agents. GET /agents. Query: limit, offset */
  listAgents(query?: Query): Promise<any>;
  /** Create a agent. POST /agents */
  createAgent(body: Body): Promise<any>;
  /** Get a agent. GET /agents/{id} */
  getAgent(id: PathValue): Promise<any>;
  /** Update a agent. PATCH /agents/{id} */
  updateAgent(id: PathValue, body: Body): Promise<any>;
  /** Archive a agent. DELETE /agents/{id} */
  deleteAgent(id: PathValue): Promise<any>;
}

/** templates */
export interface TemplatesResource {
  /** List templates. GET /templates. Query: limit, offset */
  listTemplates(query?: Query): Promise<any>;
  /** Create a template. POST /templates */
  createTemplate(body: Body): Promise<any>;
  /** Get a template. GET /templates/{id} */
  getTemplate(id: PathValue): Promise<any>;
  /** Update a template. PATCH /templates/{id} */
  updateTemplate(id: PathValue, body: Body): Promise<any>;
  /** Archive a template. DELETE /templates/{id} */
  deleteTemplate(id: PathValue): Promise<any>;
}

/** companies */
export interface CompaniesResource {
  /** List companies. GET /companies. Query: limit, offset */
  listCompanies(query?: Query): Promise<any>;
  /** Create a company. POST /companies */
  createCompany(body: Body): Promise<any>;
  /** Get a company. GET /companies/{id} */
  getCompany(id: PathValue): Promise<any>;
  /** List members. GET /companies/{id}/members */
  listCompanyMembers(id: PathValue): Promise<any>;
  /** Add a member. POST /companies/{id}/members */
  addCompanyMember(id: PathValue, body: Body): Promise<any>;
  /** Remove a member. DELETE /companies/{id}/members/{userId} */
  removeCompanyMember(id: PathValue, userId: PathValue): Promise<any>;
}

/** protocols */
export interface ProtocolsResource {
  /** List protocols. GET /protocols. Query: limit, offset */
  listProtocols(query?: Query): Promise<any>;
  /** Create a protocol. POST /protocols */
  createProtocol(body: Body): Promise<any>;
  /** Get a protocol. GET /protocols/{id} */
  getProtocol(id: PathValue): Promise<any>;
  /** Run a protocol. POST /protocols/{id}/run */
  runProtocol(id: PathValue, body?: Body): Promise<any>;
}

/** runs */
export interface RunsResource {
  /** List agent runs. GET /runs. Query: limit, offset */
  listRuns(query?: Query): Promise<any>;
  /** Get an agent run. GET /runs/{id} */
  getRun(id: PathValue): Promise<any>;
}

/** billing */
export interface BillingResource {
  /** Spend summary of the workspace. GET /costs */
  costs(): Promise<any>;
  /** Credit balance of the workspace. GET /credits */
  getCredits(): Promise<any>;
  /** Credit charges of the last days, per task. GET /credits/ledger. Query: days, limit */
  getCreditsLedger(query?: Query): Promise<any>;
  /** A payment link for the person: the plan, or a credit pack. POST /billing/payment-link */
  createPaymentLink(body?: Body): Promise<any>;
}

/** The actions of the Orkosi assistant, for an assistant you bring */
export interface WorkspaceResource {
  /** The actions of the Orkosi assistant this key can run. GET /actions */
  listActions(): Promise<any>;
  /** Run one action of the Orkosi assistant for the workspace. POST /actions/{name} */
  runAction(name: PathValue, body?: Body): Promise<any>;
  /** Send the answer of the person to a proposed change. POST /confirmations/{id} */
  decideConfirmation(id: PathValue, body?: Body): Promise<any>;
}

/** Free utilities that run without credits: SEO, text, data, developer, business */
export interface ToolsResource {
  /** The free tools an agent can run, with their input schema. GET /tools. Query: lang */
  listFreeTools(query?: Query): Promise<any>;
  /** Run one free tool. POST /tools/{slug}/run. Query: lang */
  runFreeTool(slug: PathValue, body: Body, query?: Query): Promise<any>;
}

/** Social publishing: write, schedule and publish posts on the connected accounts */
export interface SocialResource {
  /** The social accounts connected to the workspace. GET /social/accounts */
  listSocialAccounts(): Promise<any>;
  /** Every network a post can go to and what a post may contain on it. GET /social/platforms */
  listSocialPlatforms(): Promise<any>;
  /** Which networks take a first comment or a thread, and the limits of a thread part. GET /social/capabilities */
  getSocialCapabilities(): Promise<any>;
  /** The posts of the workspace, newest first. GET /social/posts. Query: limit, offset, status, product, from, to */
  listSocialPosts(query?: Query): Promise<any>;
  /** Create a post: a draft, a scheduled post, or published now. POST /social/posts */
  createSocialPost(body: Body): Promise<any>;
  /** One post with its outcome on each network. GET /social/posts/{id} */
  getSocialPost(id: PathValue): Promise<any>;
  /** Edit or (re)schedule a draft, scheduled or failed post. PATCH /social/posts/{id} */
  updateSocialPost(id: PathValue, body: Body): Promise<any>;
  /** Remove a post from the workspace. DELETE /social/posts/{id} */
  deleteSocialPost(id: PathValue): Promise<any>;
  /** Publish a post now. POST /social/posts/{id}/publish */
  publishSocialPost(id: PathValue): Promise<any>;
  /** Cancel a draft, scheduled or failed post. POST /social/posts/{id}/cancel */
  cancelSocialPost(id: PathValue): Promise<any>;
  /** What the networks report for a published post. GET /social/posts/{id}/metrics */
  getSocialPostMetrics(id: PathValue): Promise<any>;
  /** Followers and reach per account, and the posts that did best. GET /social/analytics. Query: from, to, account_id */
  getSocialAnalytics(query?: Query): Promise<any>;
  /** A link the person opens to connect a social account, an ad account or an app. POST /connect/handover */
  createConnectHandover(body: Body): Promise<any>;
  /** The newest connect links of the workspace. GET /connect/links. Query: limit, offset */
  listConnectLinks(query?: Query): Promise<any>;
  /** Make a single-use link where one of your users connects a social account. POST /connect/links */
  createConnectLink(body: Body): Promise<any>;
  /** One connect link: its state, and the connected account once it completed. GET /connect/links/{id} */
  getConnectLink(id: PathValue): Promise<any>;
  /** Revoke a connect link that has not finished. DELETE /connect/links/{id} */
  revokeConnectLink(id: PathValue): Promise<any>;
}

/** Ads: campaigns, ad sets, ads and creatives, put live on Meta */
export interface AdsResource {
  /** The ad accounts a campaign can run on. GET /ads/accounts */
  listAdAccounts(): Promise<any>;
  /** The objectives a campaign can have. GET /ads/objectives */
  listAdObjectives(): Promise<any>;
  /** Find interests or places to target. GET /ads/targeting/search. Query: q, type, country, limit */
  searchAdTargeting(query?: Query): Promise<any>;
  /** The campaigns of the workspace, newest first. GET /ads/campaigns. Query: limit, offset, status, product, provider */
  listAdCampaigns(query?: Query): Promise<any>;
  /** Create a campaign as a draft. POST /ads/campaigns */
  createAdCampaign(body: Body): Promise<any>;
  /** One campaign with its ad sets and ads. GET /ads/campaigns/{id} */
  getAdCampaign(id: PathValue): Promise<any>;
  /** Change a campaign. PATCH /ads/campaigns/{id} */
  updateAdCampaign(id: PathValue, body: Body): Promise<any>;
  /** Remove a campaign. DELETE /ads/campaigns/{id} */
  deleteAdCampaign(id: PathValue): Promise<any>;
  /** Put a campaign live on Meta: real spend starts. POST /ads/campaigns/{id}/publish */
  publishAdCampaign(id: PathValue, body: Body): Promise<any>;
  /** Pause a live campaign: the spend stops. POST /ads/campaigns/{id}/pause */
  pauseAdCampaign(id: PathValue): Promise<any>;
  /** Resume a paused campaign: the spend starts again. POST /ads/campaigns/{id}/resume */
  resumeAdCampaign(id: PathValue, body: Body): Promise<any>;
  /** Impressions, reach, clicks, conversions and spend of a campaign. GET /ads/campaigns/{id}/metrics. Query: from, to, granularity */
  getAdCampaignMetrics(id: PathValue, query?: Query): Promise<any>;
  /** The ad sets of a campaign. GET /ads/campaigns/{id}/adsets */
  listAdSets(id: PathValue): Promise<any>;
  /** Add an ad set: an audience and its budget. POST /ads/campaigns/{id}/adsets */
  createAdSet(id: PathValue, body: Body): Promise<any>;
  /** Change an ad set. PATCH /ads/campaigns/{id}/adsets/{setId} */
  updateAdSet(id: PathValue, setId: PathValue, body: Body): Promise<any>;
  /** Remove an ad set. DELETE /ads/campaigns/{id}/adsets/{setId} */
  deleteAdSet(id: PathValue, setId: PathValue): Promise<any>;
  /** The ads of a campaign. GET /ads/campaigns/{id}/ads */
  listAds(id: PathValue): Promise<any>;
  /** Add an ad: a creative shown to an ad set. POST /ads/campaigns/{id}/ads */
  createAd(id: PathValue, body: Body): Promise<any>;
  /** Change an ad. PATCH /ads/campaigns/{id}/ads/{adId} */
  updateAd(id: PathValue, adId: PathValue, body: Body): Promise<any>;
  /** Remove an ad. DELETE /ads/campaigns/{id}/ads/{adId} */
  deleteAd(id: PathValue, adId: PathValue): Promise<any>;
  /** The creatives of the workspace: the text and picture of an ad. GET /ads/creatives. Query: limit, offset, product, status */
  listAdCreatives(query?: Query): Promise<any>;
  /** Add a creative from text and a picture or video you already have. POST /ads/creatives */
  createAdCreative(body: Body): Promise<any>;
  /** One creative. GET /ads/creatives/{id} */
  getAdCreative(id: PathValue): Promise<any>;
  /** Change a creative. PATCH /ads/creatives/{id} */
  updateAdCreative(id: PathValue, body: Body): Promise<any>;
  /** Remove a creative. DELETE /ads/creatives/{id} */
  deleteAdCreative(id: PathValue): Promise<any>;
  /** Every campaign added up: totals, the daily series and the campaigns. GET /ads/metrics/overview. Query: from, to, product */
  getAdsOverview(query?: Query): Promise<any>;
  /** Pacing per campaign: budget, spent, share of the cap, projected spend and alerts. GET /ads/budget. Query: from, to, product */
  getAdsBudget(query?: Query): Promise<any>;
}

/** Brand radar: what is said about a business on the web, Reddit, X and elsewhere, which mentions are harmful, and who is behind each website */
export interface RadarResource {
  /** The brand radar of one product. GET /radar. Query: product_slug */
  getBrandRadar(query?: Query): Promise<any>;
  /** Set the brand radar up for a product, or change what it watches. PUT /radar/monitor */
  saveBrandRadarMonitor(body: Body): Promise<any>;
  /** Every monitor of the workspace. GET /radar/monitors */
  listBrandRadarMonitors(): Promise<any>;
  /** One monitor: figures, last scans, the watched website. GET /radar/monitors/{id} */
  getBrandRadarMonitor(id: PathValue): Promise<any>;
  /** The last scans of a monitor. GET /radar/monitors/{id}/scans */
  listBrandRadarScans(id: PathValue): Promise<any>;
  /** Start a scan now. POST /radar/monitors/{id}/scans */
  startBrandRadarScan(id: PathValue): Promise<any>;
  /** The mentions a monitor holds. GET /radar/monitors/{id}/mentions. Query: source, sentiment, harmful, status, q, limit, offset */
  listBrandRadarMentions(id: PathValue, query?: Query): Promise<any>;
  /** What the watched website shows to the outside. GET /radar/monitors/{id}/site. Query: fresh */
  getBrandRadarOwnSite(id: PathValue, query?: Query): Promise<any>;
  /** One mention with what is known about its website. GET /radar/mentions/{id}. Query: fresh */
  getBrandRadarMention(id: PathValue, query?: Query): Promise<any>;
  /** Mark a mention reviewed, dismissed or new again. PATCH /radar/mentions/{id} */
  updateBrandRadarMention(id: PathValue, body: Body): Promise<any>;
  /** Hand a mention to the product’s agents as a task. POST /radar/mentions/{id}/task */
  createBrandRadarMentionTask(id: PathValue): Promise<any>;
}

/** The appointment book of a product: services, team, free times, appointments and clients */
export interface BookingsResource {
  /** The services that can be booked. GET /bookings/services. Query: product_id */
  listBookingServices(query?: Query): Promise<any>;
  /** The team members that can be given an appointment. GET /bookings/staff. Query: product_id */
  listBookingStaff(query?: Query): Promise<any>;
  /** The free times of a service, day by day. GET /bookings/availability. Query: product_id, service_id, staff_id, from, days */
  getBookingAvailability(query?: Query): Promise<any>;
  /** The appointments, by start time. GET /bookings/appointments. Query: product_id, from, to, status, staff_id, include_cancelled, limit, offset */
  listBookingAppointments(query?: Query): Promise<any>;
  /** Book a client into a free time. POST /bookings/appointments. Query: product_id */
  createBookingAppointment(body: Body, query?: Query): Promise<any>;
  /** One appointment, by its id or its reference code. GET /bookings/appointments/{id}. Query: product_id */
  getBookingAppointment(id: PathValue, query?: Query): Promise<any>;
  /** Move an appointment, hand it to someone else, mark it or edit its note. PATCH /bookings/appointments/{id}. Query: product_id */
  updateBookingAppointment(id: PathValue, body: Body, query?: Query): Promise<any>;
  /** Cancel an appointment. POST /bookings/appointments/{id}/cancel. Query: product_id */
  cancelBookingAppointment(id: PathValue, body: Body, query?: Query): Promise<any>;
  /** The clients of the business, by name. GET /bookings/clients. Query: product_id, q, limit, offset */
  listBookingClients(query?: Query): Promise<any>;
}

/** Model Context Protocol transport */
export interface McpResource {
  /** Transport note: this server answers POST only (no server-sent events). GET /mcp */
  mcpInfo(): Promise<any>;
  /** Model Context Protocol endpoint (Streamable HTTP, stateless). POST /mcp */
  mcp(body: Body): Promise<any>;
  /** Transport note: this address answers POST only (no server-sent events). GET /mcp/{profile} */
  mcpDirectoryInfo(profile: PathValue): Promise<any>;
  /** The same endpoint with the reduced tool list an assistant directory is given. POST /mcp/{profile} */
  mcpDirectory(profile: PathValue, body: Body): Promise<any>;
}

/** meta */
export interface MetaResource {
  /** This document. GET /openapi.json */
  openapi(): Promise<any>;
  /** API health. GET /health */
  health(): Promise<any>;
}

export interface Resources {
  account: AccountResource;
  products: ProductsResource;
  tasks: TasksResource;
  agents: AgentsResource;
  templates: TemplatesResource;
  companies: CompaniesResource;
  protocols: ProtocolsResource;
  runs: RunsResource;
  billing: BillingResource;
  workspace: WorkspaceResource;
  tools: ToolsResource;
  social: SocialResource;
  ads: AdsResource;
  radar: RadarResource;
  bookings: BookingsResource;
  mcp: McpResource;
  meta: MetaResource;
}
