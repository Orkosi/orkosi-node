'use strict';

const { OrkosiError, OrkosiConnectionError } = require('./errors');
const { version } = require('./version');
const createResources = require('./resources');

const DEFAULT_ORIGIN = 'https://orkosi.com';
const API_PREFIX = '/api/v1/public';
/** Answers that mean "not processed, try again": the rate limit, and a gateway that did not reach the API. */
const RETRY_ALWAYS = new Set([429]);
const RETRY_WHEN_SAFE = new Set([502, 503, 504]);
const MAX_RETRY_WAIT_MS = 30000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const isScalar = (v) => ['string', 'number', 'boolean', 'bigint'].includes(typeof v);

/** The address of the API from a server address: https://orkosi.com → https://orkosi.com/api/v1/public. */
function apiBase(origin) {
  const clean = String(origin).replace(/\/+$/, '');
  return clean.endsWith(API_PREFIX) ? clean : clean + API_PREFIX;
}

/**
 * Query parameters as the API reads them: empty values are left out, a list of scalars repeats the key, anything
 * else (an object, a list of objects) is sent as one JSON string.
 */
function queryString(query) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query || {})) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value) && value.every(isScalar)) for (const item of value) params.append(key, String(item));
    else params.append(key, isScalar(value) ? String(value) : JSON.stringify(value));
  }
  const text = params.toString();
  return text ? `?${text}` : '';
}

function retryWait(response, attempt) {
  const header = response && response.headers.get('retry-after');
  const seconds = header === null || header === undefined || header === '' ? NaN : Number(header);
  const wait = Number.isFinite(seconds) ? seconds * 1000 : 500 * 2 ** attempt;
  return Math.min(Math.max(wait, 0), MAX_RETRY_WAIT_MS);
}

class Orkosi {
  /**
   * @param {string | { apiKey?: string, baseUrl?: string, timeout?: number, maxRetries?: number, fetch?: typeof fetch }} [options]
   *   An API key, or the options. The key defaults to ORKOSI_API_KEY and the server to ORKOSI_API_URL, then
   *   https://orkosi.com.
   */
  constructor(options = {}) {
    const o = typeof options === 'string' ? { apiKey: options } : options;
    const env = typeof process !== 'undefined' && process.env ? process.env : {};
    this.apiKey = o.apiKey || env.ORKOSI_API_KEY || null;
    this.baseUrl = apiBase(o.baseUrl || env.ORKOSI_API_URL || DEFAULT_ORIGIN);
    this.timeout = o.timeout === undefined ? 60000 : o.timeout;
    this.maxRetries = o.maxRetries === undefined ? 2 : o.maxRetries;
    this.fetch = o.fetch || globalThis.fetch;
    if (typeof this.fetch !== 'function')
      throw new OrkosiError('No fetch available: use Node.js 18 or later, or pass { fetch }.');
    Object.assign(this, createResources(this));
  }

  /**
   * One call to the API. The generated methods use it; it is also the way to reach a route this version of the
   * library does not name yet.
   * @param {string} method GET, POST, PATCH, PUT or DELETE
   * @param {string} path the route under /api/v1/public, for example /products
   * @param {{ query?: Record<string, unknown>, body?: unknown, auth?: boolean }} [options]
   * @returns {Promise<any>} the parsed JSON answer, or null when the answer has no content
   */
  async request(method, path, { query, body, auth = true } = {}) {
    if (auth && !this.apiKey)
      throw new OrkosiError(
        'No API key: pass { apiKey } or set ORKOSI_API_KEY. See https://orkosi.com/docs/ai-agents for how to get one.',
        {
          code: 'NO_API_KEY',
        },
      );
    const url = this.baseUrl + path + queryString(query);
    const headers = { Accept: 'application/json', 'User-Agent': `orkosi-node/${version}` };
    if (auth) headers.Authorization = `Bearer ${this.apiKey}`;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const init = { method, headers, body: body === undefined ? undefined : JSON.stringify(body) };

    for (let attempt = 0; ; attempt++) {
      const last = attempt >= this.maxRetries;
      let response;
      try {
        response = await this.fetch(url, { ...init, signal: AbortSignal.timeout(this.timeout) });
      } catch (cause) {
        // A request that never got an answer is repeated only when repeating it cannot act twice.
        if (method === 'GET' && !last) {
          await sleep(retryWait(null, attempt));
          continue;
        }
        const why = cause && cause.name === 'TimeoutError' ? `no answer within ${this.timeout} ms` : cause.message;
        throw new OrkosiConnectionError(`${method} ${path}: ${why}`, cause);
      }
      const retryable = RETRY_ALWAYS.has(response.status) || (method === 'GET' && RETRY_WHEN_SAFE.has(response.status));
      if (retryable && !last) {
        await sleep(retryWait(response, attempt));
        continue;
      }
      return readAnswer(response, method, path);
    }
  }
}

/** The JSON of an answer, or null when it has no content or is not JSON (a gateway's HTML or plain text). */
function parseJson(text) {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function readAnswer(response, method, path) {
  const text = await response.text();
  const json = parseJson(text);
  if (response.ok) return json;
  // The public API answers { error, code }; a gateway in front of it may answer { error: { message, code } } or text.
  const nested = json && typeof json.error === 'object' && json.error !== null ? json.error : null;
  const message =
    (nested && nested.message) || (json && typeof json.error === 'string' && json.error) || response.statusText;
  throw new OrkosiError(`${method} ${path}: ${response.status} ${message || 'request failed'}`.trim(), {
    status: response.status,
    code: (nested && nested.code) || (json && json.code) || null,
    body: json === null ? text : json,
    requestId: response.headers.get('x-request-id'),
  });
}

module.exports = { Orkosi, apiBase, queryString };
