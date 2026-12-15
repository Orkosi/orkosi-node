'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Orkosi = require('..');
const { OrkosiError, OrkosiConnectionError } = Orkosi;

/** A fetch that records what it was asked and answers from a queue. */
function fakeFetch(...answers) {
  const calls = [];
  const fetch = async (url, init) => {
    calls.push({ url, method: init.method, headers: init.headers, body: init.body });
    const next = answers.length > 1 ? answers.shift() : answers[0];
    if (next instanceof Error) throw next;
    const { status = 200, body = { data: {} }, headers = {} } = next || {};
    const text = typeof body === 'string' ? body : JSON.stringify(body);
    return new globalThis.Response(status === 204 ? null : text, { status, headers });
  };
  return { fetch, calls };
}

const client = (fetch, extra = {}) => new Orkosi({ apiKey: 'ak_test', fetch, ...extra });

test('a call carries the key, the library name and the route under /api/v1/public', async () => {
  const { fetch, calls } = fakeFetch({ body: { data: { plan: 'free' } } });
  const answer = await client(fetch).account.me();
  assert.deepEqual(answer, { data: { plan: 'free' } });
  assert.equal(calls[0].url, 'https://orkosi.com/api/v1/public/me');
  assert.equal(calls[0].method, 'GET');
  assert.equal(calls[0].headers.Authorization, 'Bearer ak_test');
  assert.match(calls[0].headers['User-Agent'], /^orkosi-node\/\d+\.\d+\.\d+$/);
  assert.equal(calls[0].body, undefined);
});

test('path values are encoded, the body is JSON and the query follows the three rules', async () => {
  const { fetch, calls } = fakeFetch({});
  const orkosi = client(fetch);
  await orkosi.products.updateProduct('a/b c', { name: 'Shop' });
  assert.equal(calls[0].url, 'https://orkosi.com/api/v1/public/products/a%2Fb%20c');
  assert.equal(calls[0].method, 'PATCH');
  assert.equal(calls[0].headers['Content-Type'], 'application/json');
  assert.deepEqual(JSON.parse(calls[0].body), { name: 'Shop' });

  await orkosi.products.listProducts({ limit: 5, status: undefined, archived: false, tag: ['a', 'b'], filters: [{ dim: 'page' }] }); // prettier-ignore
  const url = new URL(calls[1].url);
  assert.equal(url.searchParams.get('limit'), '5');
  assert.equal(url.searchParams.has('status'), false);
  assert.equal(url.searchParams.get('archived'), 'false');
  assert.deepEqual(url.searchParams.getAll('tag'), ['a', 'b']);
  assert.equal(url.searchParams.get('filters'), '[{"dim":"page"}]');
});

test('signup needs no key; every other call refuses to leave without one', async () => {
  const { fetch, calls } = fakeFetch({ status: 201, body: { data: { api_key: 'ak_new' } } });
  const orkosi = new Orkosi({ apiKey: '', fetch });
  if (!process.env.ORKOSI_API_KEY) {
    await assert.rejects(orkosi.account.me(), (err) => err instanceof OrkosiError && err.code === 'NO_API_KEY');
    assert.equal(calls.length, 0);
  }
  await orkosi.account.signup({ email: 'ada@example.com' });
  const signup = calls[calls.length - 1];
  assert.equal(signup.url, 'https://orkosi.com/api/v1/public/signup');
  assert.equal(signup.headers.Authorization, undefined);
});

test('an error answer becomes an OrkosiError with the status, the code and the request id', async () => {
  const { fetch } = fakeFetch({
    status: 404,
    body: { error: 'Product not found', code: 'NOT_FOUND' },
    headers: { 'x-request-id': 'req_1' },
  });
  await assert.rejects(client(fetch).products.getProduct(9), (err) => {
    assert.ok(err instanceof OrkosiError);
    assert.equal(err.status, 404);
    assert.equal(err.code, 'NOT_FOUND');
    assert.equal(err.requestId, 'req_1');
    assert.deepEqual(err.body, { error: 'Product not found', code: 'NOT_FOUND' });
    assert.match(err.message, /GET \/products\/9: 404 Product not found/);
    return true;
  });
});

test('a rate limit is waited out and repeated, for any method, up to maxRetries', async () => {
  const limited = { status: 429, body: { error: 'Slow down', code: 'RATE_LIMITED' }, headers: { 'retry-after': '0' } };
  const first = fakeFetch(limited, { status: 201, body: { data: { id: 1 } } });
  assert.deepEqual(await client(first.fetch).tasks.createTask({ title: 'x' }), { data: { id: 1 } });
  assert.equal(first.calls.length, 2);

  const always = fakeFetch(limited);
  await assert.rejects(client(always.fetch, { maxRetries: 1 }).tasks.createTask({ title: 'x' }), (err) => err.status === 429); // prettier-ignore
  assert.equal(always.calls.length, 2);
});

test('an unreachable gateway is repeated for a read and never for a write', async () => {
  const down = { status: 503, body: 'upstream down', headers: { 'retry-after': '0' } };
  const read = fakeFetch(down, { body: { data: [] } });
  assert.deepEqual(await client(read.fetch).products.listProducts(), { data: [] });
  assert.equal(read.calls.length, 2);

  const write = fakeFetch(down);
  await assert.rejects(client(write.fetch).products.createProduct({ name: 'x' }), (err) => {
    assert.equal(err.status, 503);
    assert.equal(err.body, 'upstream down');
    return true;
  });
  assert.equal(write.calls.length, 1);
});

test('a network failure on a write is a connection error, raised once', async () => {
  const { fetch, calls } = fakeFetch(new TypeError('fetch failed'));
  await assert.rejects(client(fetch).tasks.createTask({ title: 'x' }), (err) => {
    assert.ok(err instanceof OrkosiConnectionError);
    assert.equal(err.status, 0);
    return true;
  });
  assert.equal(calls.length, 1);
});

test('the server address is an option, with or without the API prefix; an empty answer is null', async () => {
  const { fetch, calls } = fakeFetch({ status: 204 });
  assert.equal(await client(fetch, { baseUrl: 'http://localhost:3000/' }).meta.health(), null);
  assert.equal(calls[0].url, 'http://localhost:3000/api/v1/public/health');
  await client(fetch, { baseUrl: 'http://localhost:3000/api/v1/public' }).request('GET', '/me');
  assert.equal(calls[1].url, 'http://localhost:3000/api/v1/public/me');
});

test('every area of the API is on the client, and the ES module entry exports the same class', async () => {
  const orkosi = client(fakeFetch({}).fetch);
  for (const area of ['account', 'products', 'tasks', 'social', 'ads', 'billing', 'tools', 'bookings'])
    assert.equal(typeof orkosi[area], 'object', area);
  assert.equal(typeof orkosi.social.createSocialPost, 'function');
  const esm = await import('../index.mjs');
  assert.equal(esm.default, Orkosi);
  assert.equal(esm.OrkosiError, OrkosiError);
});

test('both module formats are one library: orkosi-node/index.mjs re-exports what lib/index.js exports, nothing else', async () => {
  const cjs = require('../lib/index.js');
  const esm = await import('../index.mjs');
  assert.equal(esm.default, cjs);
  assert.equal(esm.Orkosi, cjs.Orkosi);
  assert.equal(esm.OrkosiError, cjs.OrkosiError);
  assert.equal(esm.OrkosiConnectionError, cjs.OrkosiConnectionError);
  assert.equal(esm.version, cjs.version);
  assert.equal(esm.apiVersion, cjs.apiVersion);
  assert.deepEqual(Object.keys(esm).sort(), [
    'Orkosi',
    'OrkosiConnectionError',
    'OrkosiError',
    'apiVersion',
    'default',
    'version',
  ]);
  assert.match(cjs.version, /^\d+\.\d+\.\d+$/);
  const client = new esm.Orkosi({ apiKey: 'ak_test', fetch: fakeFetch({ body: { data: {} } }).fetch });
  assert.equal(typeof client.products.listProducts, 'function');
});
