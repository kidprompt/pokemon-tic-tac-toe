@../instruction/CLAUDE.md

# pokemon-tic-tac-toe

## Notes specific to this project

- A React (Vite + `@cloudflare/vite-plugin`) tic-tac-toe game, deployed as a Cloudflare Worker serving static assets (no backend/API, no `main` entry point in `wrangler.jsonc`).
- Players are Pikachu (⚡) and Charizard (🔥) instead of X/O — swap in real sprite art later if desired, currently emoji-only to avoid pulling in external image assets.
- `npm run dev` — local dev via Vite, Cloudflare-runtime-aware through the plugin.
- `npm run deploy` — builds (`vite build`) then `wrangler deploy`s the static assets.
