'use strict';

/** The API answered with a status outside 2xx. */
class OrkosiError extends Error {
  /**
   * @param {string} message
   * @param {{ status?: number, code?: string|null, body?: unknown, requestId?: string|null }} [details]
   */
  constructor(message, { status = 0, code = null, body = null, requestId = null } = {}) {
    super(message);
    this.name = 'OrkosiError';
    /** The HTTP status, 0 when no answer arrived. */
    this.status = status;
    /** The stable machine code of the API, for example NOT_FOUND or VALIDATION_ERROR. */
    this.code = code;
    /** The parsed answer, as the API sent it. */
    this.body = body;
    /** The X-Request-Id of the answer, to quote when asking for support. */
    this.requestId = requestId;
  }
}

/** No answer arrived: the network failed or the request ran past its timeout. */
class OrkosiConnectionError extends OrkosiError {
  constructor(message, cause) {
    super(message, { status: 0, code: 'CONNECTION_ERROR' });
    this.name = 'OrkosiConnectionError';
    this.cause = cause;
  }
}

module.exports = { OrkosiError, OrkosiConnectionError };
