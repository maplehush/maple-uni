#!/usr/bin/env bash
# GitHub runner entry point. Does not install or reload server Nginx.
set -euo pipefail

: "${DEPLOY_HOST:?Set DOCS_DEPLOY_HOST secret}"
: "${DEPLOY_USER:?Set DOCS_DEPLOY_USER secret}"
: "${DEPLOY_SSH_KEY:?Set DOCS_DEPLOY_SSH_KEY secret}"
: "${GITHUB_SHA:?Missing commit SHA}"
PORT="${DEPLOY_PORT:-22}"
[[ "$PORT" =~ ^[0-9]{1,5}$ && "$PORT" -ge 1 && "$PORT" -le 65535 ]] || { echo 'Invalid SSH port' >&2; exit 1; }
[[ "$DEPLOY_HOST" =~ ^[a-zA-Z0-9][a-zA-Z0-9.-]*$ && "$DEPLOY_USER" =~ ^[a-zA-Z_][a-zA-Z0-9_-]*$ ]] || { echo 'Invalid deploy host/user' >&2; exit 1; }
[[ "$GITHUB_SHA" =~ ^[0-9a-f]{40}$ ]] || { echo 'Invalid commit SHA' >&2; exit 1; }
RELEASES_DIR=/var/www/releases/maple-uni-docs
LIVE_LINK=/var/www/static.maplehush.cn/ui/uni
RUN_ID="${GITHUB_RUN_ID:-0}"
RUN_ATTEMPT="${GITHUB_RUN_ATTEMPT:-1}"
[[ "$RUN_ID" =~ ^[0-9]+$ && "$RUN_ATTEMPT" =~ ^[0-9]+$ ]] || { echo 'Invalid run ID/attempt' >&2; exit 1; }
RELEASE_ID="$(date -u +%Y%m%d%H%M%S)-${GITHUB_SHA:0:7}-${RUN_ID}-${RUN_ATTEMPT}"
TARGET_DIR="$RELEASES_DIR/$RELEASE_ID"
DIST_DIR=docs/.vitepress/dist
[[ -s "$DIST_DIR/index.html" && -s "$DIST_DIR/404.html" && -d "$DIST_DIR/assets" ]] || { echo 'Build artifact missing' >&2; exit 1; }

SSH_DIR="$(mktemp -d)"
trap 'rm -rf "$SSH_DIR"' EXIT
chmod 700 "$SSH_DIR"
printf '%s\n' "$DEPLOY_SSH_KEY" > "$SSH_DIR/deploy_key"
chmod 600 "$SSH_DIR/deploy_key"
SSH_OPTS=(-p "$PORT" -i "$SSH_DIR/deploy_key" -o BatchMode=yes -o IdentitiesOnly=yes -o "UserKnownHostsFile=$SSH_DIR/known_hosts" -o ServerAliveInterval=30)
if [[ -n "${DEPLOY_KNOWN_HOSTS:-}" ]]; then
    printf '%s\n' "$DEPLOY_KNOWN_HOSTS" > "$SSH_DIR/known_hosts"
    SSH_OPTS+=(-o StrictHostKeyChecking=yes)
else
    SSH_OPTS+=(-o StrictHostKeyChecking=accept-new)
fi
DESTINATION="$DEPLOY_USER@$DEPLOY_HOST"
# SSH parses remote commands in a shell. All paths/IDs here are fixed or validated.
remote_release() {
    ssh "${SSH_OPTS[@]}" "$DESTINATION" bash -s -- "$1" "$RELEASES_DIR" "$LIVE_LINK" "$RELEASE_ID" < deploy/docs/remote-release.sh
}
remote_release prepare
printf -v RSYNC_SSH '%q ' ssh "${SSH_OPTS[@]}"
rsync -az --delete -e "$RSYNC_SSH" "$DIST_DIR/" "$DESTINATION:$TARGET_DIR/"
remote_release activate
# Only remove history after the public deployment is reachable.
bash deploy/docs/smoke-check.sh https://static.maplehush.cn/ui/uni/
remote_release prune
