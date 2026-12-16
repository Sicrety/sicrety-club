# SICRETY website

Pre-launch React/Vite portal. Public network parameters, RPC and application contracts remain unconfigured. No wallet or financial transaction is enabled.

## Development

`npm ci` then `npm run dev`. Run `node --test tests/*.test.mjs` and `npm run build` before publication.

## Translation

The source language is English. Run `node scripts/i18n/inventory.mjs` to discover static text. Local translation uses `scripts/i18n/translate.py` and the existing CPU-only environment; generated JSON is versioned. Dynamic interface coverage remains under development.

## Publication

The GitHub Pages workflow is deliberately disabled until approval. The website builds from source and committed translation catalogs; Python, AI models and credentials are not needed at deployment.
