#!/usr/bin/env bash
set -euo pipefail
dir=$(mktemp -d)
ln -s "$PWD/out" "$dir/nepali-calendar"
python3 -m http.server 4317 --bind 127.0.0.1 --directory "$dir" > "$dir/requests.log" 2>&1 &
pid=$!
trap 'kill "$pid" || true; rm -rf "$dir"' EXIT
node test.mjs
