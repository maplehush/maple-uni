#!/usr/bin/env bash
set -euo pipefail
BASE_URL="${1:-https://static.maplehush.cn/ui/uni/}"
BASE_URL="${BASE_URL%/}/"
for path in '' components/button components/form logo.svg; do
    curl --fail --silent --show-error --retry 3 --retry-delay 2 --max-time 30 --output /dev/null "$BASE_URL$path"
done
status="$(curl --silent --show-error --max-time 30 --output /dev/null --write-out '%{http_code}' "${BASE_URL}not-exists-deploy-check")"
[[ "$status" == 404 ]] || { printf 'Expected HTTP 404, got %s\n' "$status" >&2; exit 1; }
printf 'Smoke check passed: %s\n' "$BASE_URL"
