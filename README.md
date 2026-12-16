# SICRETY CLUB

Independent React/Vite private membership preview. Login at `/`, public presentation at `/club`, and Member, Creator and Business previews under `/club/`. No real authentication, age verification, wallet connection, payments or messaging are enabled.

## Development

`npm ci` then `npm run dev -- --port 5174 --strictPort`. Run `node --test tests/*.test.mjs` and `npm run build` before publication.

## Translation

English source, 20 supported languages. Run `npm run i18n:inventory` to discover text. The local CPU translation engine and generated catalogs are retained. Some translations require review.

## Publication

No deployment configured. Shared theme, styles, and disabled network integration metadata are retained for compatibility.
