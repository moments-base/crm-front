<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Build policy

- Do not run a production build by default.
- Run a build only when it is necessary to validate the requested change or when the user explicitly asks for it.

## Brand color policy

- Always preserve and use the existing brand colors when responding to design modification requests.
- Treat the following CSS custom properties as the source of truth for brand colors:

```css
--brand-deep: #224248;
--brand-teal: #325e6a;
--brand-cyan: #44a1a4;
--brand-amber: #ff9a00;
```

## Backend API documentation

- The local backend exposes Swagger UI at `http://localhost:8080/swagger-ui/index.html`.
- Before implementing or reviewing API integration code, read the OpenAPI 3.1 specification from `http://localhost:8080/api-docs` instead of asking the user to paste API definitions.
- Treat the live OpenAPI specification as the source of truth for paths, methods, authentication, request bodies, and response schemas.
- If the endpoint is unavailable, ask the user to start the local backend; do not guess the API contract.
