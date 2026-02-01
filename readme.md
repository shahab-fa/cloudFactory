# Configurable Form Builder

A small self-contained TypeScript/TSX app that lets users build a configurable form, preview it live, and export/import the configuration as JSON. The UI is implemented with plain DOM + a lightweight custom JSX runtime — no UI library is used.

Highlights
- Live, editable form builder with nested groups
- Preview panel that updates immediately as the form structure changes
- Export configuration to JSON and import configuration from pasted JSON
- Minimal client-side validation (required fields, numeric type/min/max)
- State management implemented with small custom hooks / local helpers (no external state libraries)

Features (implemented)
- Supported field types:
  - text — text input
  - number — numeric input
  - group — container for nested fields (groups may nest recursively)
- Field editing:
  - Common properties: label, required
  - Number-specific: optional min and max
  - Group-specific: children array
  - Operations: add, delete, move up, move down
- Live preview:
  - Updates instantly when structure changes
  - Validates required fields and basic number constraints
  - Shows invalid fields with a red highlight and message
- Export / Import:
  - Export button shows JSON representation of the full configuration
  - Import button opens a modal where users paste JSON; parsed config is visualized

How to run (dev / local)
1. Build TypeScript to JavaScript:
   - From project root:
     npx tsc
   - This outputs compiled files into `./dist` (per tsconfig.json).

2. Serve the project folder over HTTP (browsers need a server for ESM/import maps):
   - From project root:
     npx serve . -l 3000
   - Open: http://localhost:3000/

Notes and troubleshooting
- No UI library is used — UI controls and dialogs are built with DOM helpers and small components.
- State is handled with custom hooks / small local utilities rather than external state libraries.
- The project uses a custom TSX/JSX runtime and import map so compiled imports resolve to the runtime files in `/dist`. If you see 404s in the browser:
  - Ensure you ran `npx tsc` and `dist/src/shared/dom/jsx-runtime.js` and related files exist.
  - Serve from the project root (so `/dist/...` URLs are reachable).
  - Hard-refresh the page after rebuilds.
- If you change import specifiers or tsconfig.jsxImportSource, restart the TypeScript server / VS Code to pick up changes.

Useful commands
- Build: npx tsc
- Serve: npx serve . -l 3000
- Quick local server (Python): python3 -m http.server 3000
