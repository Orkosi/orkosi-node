'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

const e = encodeURIComponent;

/** Work orders on a product; Orkosi builds them */
module.exports = (client) => ({
  /**
   * List tasks
   * GET /tasks
   * Query: limit, offset, status, priority, product_id, assignee
   */
  listTasks: (query) => client.request('GET', '/tasks', { query }),

  /**
   * Create a task on a product
   * POST /tasks
   */
  createTask: (body) => client.request('POST', '/tasks', { body }),

  /**
   * Get a task
   * GET /tasks/{id}
   */
  getTask: (id) => client.request('GET', `/tasks/${e(id)}`),

  /**
   * Update a task
   * PATCH /tasks/{id}
   */
  updateTask: (id, body) => client.request('PATCH', `/tasks/${e(id)}`, { body }),

  /**
   * Cancel a task (status cancelled)
   * DELETE /tasks/{id}
   */
  cancelTask: (id) => client.request('DELETE', `/tasks/${e(id)}`),

  /**
   * Approve, reject or answer a task that waits for the person
   * POST /tasks/{id}/decide
   */
  decideTask: (id, body) => client.request('POST', `/tasks/${e(id)}/decide`, { body }),

  /**
   * The task report as Markdown
   * GET /tasks/{id}/report
   */
  getTaskReport: (id) => client.request('GET', `/tasks/${e(id)}/report`),
});
