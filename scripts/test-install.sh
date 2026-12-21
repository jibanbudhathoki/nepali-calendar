#!/usr/bin/env bash
set -euo pipefail
root=$(git rev-parse --show-toplevel)
ref=${1:-$(git rev-parse HEAD)}
temp=$(mktemp -d)
trap 'rm -rf "$temp"' EXIT
cd "$temp"
echo '{"name":"calendar-consumer","private":true}' > package.json
npm install --offline --ignore-scripts --no-audit --no-fund "git+file://$root#$ref"
node --input-type=module <<'JS'
import assert from 'node:assert/strict'
import {accessSync} from 'node:fs'
import {createRequire} from 'node:module'
import {adToBs,iso} from '@jibanbudhathoki/nepali-calendar/core'
assert.equal(iso(adToBs({year:2026,month:12,day:21})), '2083-09-06')
accessSync(createRequire(import.meta.url).resolve('@jibanbudhathoki/nepali-calendar'))
accessSync('node_modules/@jibanbudhathoki/nepali-calendar/dist/typescript/index.d.ts')
console.log('Git install passed. Core conversion, UI entry and types found.')
JS
