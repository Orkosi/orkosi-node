# Orkosi Node.js library

The official Node.js library for the [Orkosi](https://orkosi.com) API. Create products, run tasks, publish to social
networks, manage ads and read analytics from your own code or from an agent you run.

- No dependencies. Node.js 18 or later.
- Works from CommonJS and ES modules, with TypeScript declarations included.
- Every route of the public API is a method: see the [method reference](API.md).

## Install

```bash
npm install github:Orkosi/orkosi-node
```

## First call

Get an API key ([how](https://orkosi.com/docs/ai-agents)) and keep it in the `ORKOSI_API_KEY` environment variable.

```js
import Orkosi from '@orkosi/node';

const orkosi = new Orkosi(); // reads ORKOSI_API_KEY

const { data: me } = await orkosi.account.me();
console.log(me);

const { data: products } = await orkosi.products.listProducts({ limit: 10 });

const { data: task } = await orkosi.tasks.createTask({
  product_id: products[0].id,
  title: 'Add a pricing page with three plans',
});
console.log(task.id, task.status);
```

CommonJS works the same way:

```js
const Orkosi = require('@orkosi/node');
const orkosi = new Orkosi({ apiKey: process.env.ORKOSI_API_KEY });
```

## How a method is shaped

One property per area of the API (`account`, `products`, `tasks`, `social`, `ads`, `billing`, `bookings`, `radar`,
`tools` and more), one method per route. The arguments are always in the same order:

1. the values of the route, in order (`getProduct(id)`, `updateAdSet(id, setId, body)`);
2. `body`, the JSON to send, when the route takes one;
3. `query`, the query parameters, when the route has any.

Every method returns a promise of the parsed JSON answer, as the API sent it: `{ data, meta }` for a list,
`{ data }` for one item.

```js
await orkosi.social.createSocialPost({ content: 'We are live', platforms: ['linkedin'] });
await orkosi.products.getProductAnalytics(42, { period: '30d' });
```

A route this version does not name yet is one call away:

```js
await orkosi.request('GET', '/products', { query: { limit: 1 } });
```

## Errors

A status outside 2xx throws an `OrkosiError`:

```js
import Orkosi, { OrkosiError } from '@orkosi/node';

try {
  await orkosi.products.getProduct(999);
} catch (err) {
  if (err instanceof OrkosiError) {
    err.status; // 404
    err.code; // 'NOT_FOUND', the stable code of the API
    err.message; // 'GET /products/999: 404 Product not found'
    err.requestId; // quote it when you ask for support
    err.body; // the answer as the API sent it
  }
}
```

When no answer arrives (network, timeout) the error is an `OrkosiConnectionError`, with status 0.

## Configuration

```js
const orkosi = new Orkosi({
  apiKey: 'ak_...', // default: ORKOSI_API_KEY
  baseUrl: 'https://orkosi.com', // default: ORKOSI_API_URL, then https://orkosi.com
  timeout: 60000, // milliseconds per attempt
  maxRetries: 2, // see below
  fetch: globalThis.fetch, // bring your own fetch
});
```

Retries: a rate limit (429) is waited out and repeated for any call, following the `Retry-After` header. An
unreachable gateway (502, 503, 504) or a network failure is repeated for a read (GET) only, so a write is never
sent twice.

## Other ways to use Orkosi

- From an AI assistant: the [MCP server](https://orkosi.com/build-with) at `https://orkosi.com/api/v1/public/mcp`.
- The API document: [OpenAPI 3.1](https://orkosi.com/api/v1/public/openapi.json).
- Documentation: [orkosi.com/docs](https://orkosi.com/docs).

## Support

Questions and problems: [orkosi.com/support](https://orkosi.com/support). Service state:
[status.orkosi.com](https://status.orkosi.com).

## License

[MIT](LICENSE)
