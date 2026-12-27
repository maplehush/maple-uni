#!/usr/bin/env bash
# Run ON THE SERVER from a checkout/copy containing remote-release.sh.
set -euo pipefail
RELEASE_ID="${1:?Usage: bash rollback.sh RELEASE_ID}"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd -P)"
bash "$SCRIPT_DIR/remote-release.sh" activate /var/www/releases/maple-uni-docs /var/www/static.maplehush.cn/ui/uni "$RELEASE_ID"
# Deliberately do not prune during rollback.
