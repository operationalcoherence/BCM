#!/bin/bash
# builds both files the page runs. Needs esbuild@0.24 and three@0.187.0 (npm i) on NODE_PATH
cd "$(dirname "$0")/../.." || exit 1
T=${BCM_TOOLS:-/home/claude/tools}
NODE_PATH=$T/node_modules $T/node_modules/.bin/esbuild tools/relief/relief.js --bundle --minify --format=iife --outfile=gsm-relief.js --log-level=warning
$T/node_modules/.bin/esbuild gsm-readable.js --minify --outfile=gsm-preview.js --log-level=error
