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

## Typography policy

- Do not specify font sizes with pixel values, including Tailwind arbitrary values such as `text-[11px]`, CSS declarations such as `font-size: 11px`, or inline `fontSize` pixel values.
- Treat the Tailwind typography scale defined in `src/app/globals.css` as the source of truth and use its corresponding `text-*` utilities.

## Backend API documentation

- The local backend exposes Swagger UI at `http://localhost:8080/swagger-ui/index.html`.
- Before implementing or reviewing API integration code, read the OpenAPI 3.1 specification from `http://localhost:8080/api-docs` instead of asking the user to paste API definitions.
- Treat the live OpenAPI specification as the source of truth for paths, methods, authentication, request bodies, and response schemas.
- If the endpoint is unavailable, ask the user to start the local backend; do not guess the API contract.

## QMD code search policy

### Search priority

- Prefer QMD for locating relevant project code and documentation before broad filesystem exploration.
- Use the `crm-front` QMD collection as the primary search index.
- Use QMD through the configured MCP tools when available.
- If MCP tools are unavailable, use the QMD CLI when accessible.
- Do not repeatedly scan the entire repository when relevant files can be identified through QMD.
- Do not perform QMD searches when the relevant files are already known and available in the current context.

### Search strategy

1. Identify the feature, component, function, or behavior relevant to the task.
2. Search QMD for relevant files and documentation.
3. Inspect the most relevant search results.
4. Open the actual source files before making modifications.
5. Follow imports, dependencies, and references when necessary.
6. Expand the search only when the initial results are insufficient.

### Search commands

When QMD CLI access is available, prefer:

```bash
qmd search "keyword" -c crm-front
qmd vsearch "semantic description" -c crm-front
qmd query "feature or behavior" -c crm-front
```

- Use `search` for exact keywords, identifiers, and component names.
- Use `vsearch` for conceptual or behavior-based searches.
- Use `query` when hybrid retrieval is useful.
- Avoid unnecessary repeated searches for the same information.

### Source of truth

- QMD is a discovery tool, not the source of truth.
- Always verify relevant implementation details against actual source files.
- Never assume indexed content is current.
- If QMD results conflict with the current source code, trust the source code.
- For Next.js framework behavior, follow the Next.js documentation policy above.
- For backend API contracts, follow the live OpenAPI specification policy above.

### Index maintenance

- Do not run `qmd update` or `qmd embed` before every task.
- If indexed files appear outdated, run `qmd update` when appropriate.
- Run `qmd embed` only when embeddings need to be refreshed.
- Do not modify QMD collection configuration without an explicit reason.
- If QMD is unavailable or fails, fall back to standard filesystem search.

### Context efficiency

- Prefer targeted retrieval over loading large numbers of files.
- Read only the relevant sections when possible.
- Avoid repeatedly reading unchanged files.
- Reuse verified information already available in the current conversation.
- Preserve correctness and completeness over token optimization.
