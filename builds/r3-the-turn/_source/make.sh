#!/bin/sh
set -e
cd "$(dirname "$0")"
node build.mjs
npx esbuild js/main.js --bundle --splitting --format=esm --minify --outdir=../assets --entry-names=site --chunk-names=chunk-[hash] --target=es2020
npx esbuild site.css --minify --outfile=../assets/site.css
