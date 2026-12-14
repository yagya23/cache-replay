# Cache Replay

Compare FIFO and LRU eviction policies on the same request trace.

## Try it

With Node.js 24.2+ (tested on Node 26), run `npm start` and open http://127.0.0.1:4216. No dependencies or API keys. Run `npm test` for the calculation and HTTP tests.

First line: capacity from 1 to 25. Next lines: space-separated keys, up to 500 requests. The oldest entry appears on the left.

```text
3
A B C A D A B C D
```

Use **Run** to evaluate edits without saving. **Save run** keeps a snapshot locally. Choose a saved run to reproduce its calculation or export the result as JSON. The latest 30 inputs are retained.

## Architecture

The browser sends JSON to a loopback-only Node HTTP server. The pure calculation is in [model.js](model.js). See [app.test.js](app.test.js) for worked assertions. POST /api with `{"input":"...","save":false}` returns the summary and table. GET /api lists saved inputs. SQLite writes use a transaction. The database lives in data.sqlite beside the server.

This is a local single-user tool. Use sample data, keep the service on loopback and avoid sensitive information. Storage is unencrypted. Stop the server before removing the database to clear history.

Built with OpenAI Codex for yagya23 as part of a series of independent tools sharing a small browser and SQLite framework.
