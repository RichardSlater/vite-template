# Bun + TypeScript + Context Mode — Copilot Template

A template repository for building TypeScript projects with [Bun](https://bun.sh), pre-configured with GitHub Copilot's [context-mode](https://github.com/context-mode/context-mode) MCP server to protect your context window during AI-assisted development.

## What's Included

| Tool | Purpose |
|------|---------|
| [Bun](https://bun.sh) | Runtime, package manager, test runner |
| [Vite](https://vitejs.dev) | Dev server and production bundler |
| [React 19](https://react.dev) | UI framework |
| [TypeScript](https://www.typescriptlang.org) | Type safety, configured for Vite's bundler resolution |
| [Biome](https://biomejs.dev) | Unified linter + formatter (replaces ESLint + Prettier) |
| [context-mode MCP](https://github.com/context-mode/context-mode) | Context window protection for Copilot agent mode |
| Dev Container | Reproducible development environment |

## Prerequisites

- [Docker](https://www.docker.com/products/docker-desktop) (for Dev Containers)
- [VS Code](https://code.visualstudio.com) with the [Dev Containers extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)

## Getting Started

1. Click **Use this template** on GitHub to create a new repository.
2. Clone your new repo and open it in VS Code.
3. When prompted, click **Reopen in Container** — this installs Bun, Node, and `context-mode` automatically.
4. Install dependencies:
   ```sh
   bun install
   ```
5. Install dependencies and start the Vite dev server:
   ```sh
   bun install
   bun dev
   ```
   Then open http://localhost:5173 in your browser.

## Available Scripts

| Script | Description |
|--------|-------------|
| `bun dev` | Start Vite dev server at http://localhost:5173 |
| `bun run build` | Typecheck + bundle to `dist/` |
| `bun run preview` | Preview the production build locally |
| `bun test` | Run tests with Bun's built-in runner |
| `bun run typecheck` | Type-check without emitting |
| `bun run lint` | Lint with Biome |
| `bun run format` | Format with Biome |

## How Context Mode Works

The `.github/hooks/context-mode.json` file registers [PreToolUse / PostToolUse hooks](https://github.com/context-mode/context-mode) that intercept Copilot agent tool calls. This prevents large command outputs (e.g. `curl`, `grep`, file reads for analysis) from flooding your context window.

The `.vscode/mcp.json` registers the `context-mode` MCP server so it is available in Copilot agent mode automatically.

Key routing rules are in [.github/copilot-instructions.md](.github/copilot-instructions.md):
- Use `ctx_batch_execute` as the primary tool for running commands
- Use `ctx_execute` for sandboxed code/shell execution
- Use `ctx_fetch_and_index` + `ctx_search` instead of `curl`/`wget`

## Project Structure

```
.
├── src/
│   ├── App.tsx           # Root React component
│   ├── index.css         # Global styles
│   ├── main.tsx          # Vite entry point
│   └── vite-env.d.ts     # Vite type references
├── index.html            # HTML entry (Vite)
├── .devcontainer/
│   └── devcontainer.json # Dev container config (Bun + Node + context-mode)
├── .github/
│   ├── copilot-instructions.md  # Copilot agent routing rules
│   ├── dependabot.yml           # Automated dependency updates
│   ├── hooks/
│   │   └── context-mode.json    # Copilot hook config
│   ├── workflows/
│   │   └── ci.yml               # CI: typecheck, lint, test, build
│   ├── CODEOWNERS               # Default reviewers
│   └── PULL_REQUEST_TEMPLATE.md
├── .vscode/
│   ├── extensions.json   # Recommended extensions
│   ├── mcp.json          # MCP server registration
│   └── settings.json     # Format on save, Biome as default formatter
├── vite.config.ts        # Vite config
├── biome.json            # Linter + formatter config
├── package.json
└── tsconfig.json
```

## Customising This Template

- Update `name` in [package.json](package.json)
- Add your GitHub username/team to [.github/CODEOWNERS](.github/CODEOWNERS)
- Update the copyright holder in [LICENSE](LICENSE)
- Add your own source files under `src/`

## License

MIT
