<img src=".github/brand/logo.svg" width="68" alt="" />

# Aladdin Ali’s engineering portfolio

My portfolio at [naxe.dev](https://naxe.dev/). The demos run in your browser.

## Run locally

```sh
npm ci
npm run dev
```

For the production export, run `npm run build` and serve the resulting `out/` folder with `python3 scripts/serve-preview.py --port 8000`. Open [localhost:8000](http://localhost:8000/). The labs under `public/labs/` are standalone documents and also work from the static export.

## Where to look

The [project catalog](lib/project-index.ts) holds the descriptions, demos and source links. [Previous URLs](app/projects/%5Bslug%5D/slugs.ts) point straight to the current pages. The [global styles](app/globals.css) set the palette. The site hosts Geist and Geist Mono locally.

To refresh the migration explorer, run `node scripts/record-efvet.mjs RECORDINGS_DIRECTORY` with `version.txt` from `efvet --version`, the JSON results, source files and explanation from the same run.

The Pages workflow publishes changes merged into the default branch. [Live portfolio](https://naxe.dev/) · [MIT license](LICENSE)

To refresh a lab, build its original project, then run `node scripts/mirror-lab.mjs LAB EXPORT_DIRECTORY PUBLIC_SOURCE_URL UPSTREAM_LICENSE_FILE`. The script copies the reviewed files, adds return navigation and preserves the upstream license. Each lab’s `provenance.json` records SHA-256 hashes for both the original and served files.
