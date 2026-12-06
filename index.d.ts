import type { Resources } from './types/resources';

export type { Resources, PathValue, Query, Body } from './types/resources';

export interface OrkosiOptions {
  /** The API key (ak_…). Defaults to the ORKOSI_API_KEY environment variable. */
  apiKey?: string;
  /** The server address. Defaults to ORKOSI_API_URL, then https://orkosi.com. */
  baseUrl?: string;
  /** Milliseconds one attempt may take. Default 60000. */
  timeout?: number;
  /** Repeats after a rate limit (any call) or an unreachable gateway (GET only). Default 2. */
  maxRetries?: number;
  /** A fetch to use instead of the global one. */
  fetch?: typeof fetch;
}

export interface RequestOptions {
  query?: Record<string, unknown>;
  body?: unknown;
  /** false for the routes that take no key (signup, health). */
  auth?: boolean;
}

export interface Orkosi extends Resources {}
export class Orkosi {
  constructor(options?: string | OrkosiOptions);
  readonly apiKey: string | null;
  readonly baseUrl: string;
  /** One call to the API: the way to reach a route this version does not name yet. */
  request(method: string, path: string, options?: RequestOptions): Promise<any>;
}

/** The API answered with a status outside 2xx. */
export class OrkosiError extends Error {
  /** The HTTP status, 0 when no answer arrived. */
  status: number;
  /** The stable machine code of the API, for example NOT_FOUND. */
  code: string | null;
  /** The parsed answer, as the API sent it. */
  body: unknown;
  /** The X-Request-Id of the answer. */
  requestId: string | null;
}

/** No answer arrived: the network failed or the request ran past its timeout. */
export class OrkosiConnectionError extends OrkosiError {
  cause: unknown;
}

export const version: string;
export const apiVersion: string;
export default Orkosi;
