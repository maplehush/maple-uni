#!/usr/bin/env bash
# Runs on the Linux server; Darwin support allows isolated local smoke tests.
set -euo pipefail

MODE="${1:?Usage: remote-release.sh prepare|activate|prune RELEASES_DIR LIVE_LINK RELEASE_ID}"
RELEASES_DIR="${2:?Missing releases directory}"
LIVE_LINK="${3:?Missing live link}"
RELEASE_ID="${4:?Missing release ID}"

RELEASE_PATTERN='^[0-9]{14}-[0-9a-f]{7,40}(-[0-9]+){0,2}$'

fail() { printf 'Error: %s\n' "$*" >&2; exit 1; }
[[ "$MODE" == prepare || "$MODE" == activate || "$MODE" == prune ]] || fail 'Unknown operation'
[[ "$RELEASE_ID" =~ $RELEASE_PATTERN ]] || fail 'Invalid release ID'
[[ "$RELEASES_DIR" == /* && "$RELEASES_DIR" != / ]] || fail 'Releases directory must be an absolute non-root path'
[[ "$LIVE_LINK" == /* && "$LIVE_LINK" != / && "$LIVE_LINK" != */ ]] || fail 'Invalid live link'
mkdir -p "$RELEASES_DIR" "$(dirname "$LIVE_LINK")"
RELEASES_DIR="$(cd "$RELEASES_DIR" && pwd -P)"
LIVE_LINK="$(cd "$(dirname "$LIVE_LINK")" && pwd -P)/$(basename "$LIVE_LINK")"
TARGET_DIR="$RELEASES_DIR/$RELEASE_ID"
[[ "$LIVE_LINK" != "$RELEASES_DIR" && "$LIVE_LINK" != "$RELEASES_DIR/"* ]] || fail 'Live link must be outside releases'
if [[ -e "$LIVE_LINK" && ! -L "$LIVE_LINK" ]]; then
    fail "$LIVE_LINK is a real file/directory; migrate it manually first"
fi
[[ ! -L "$TARGET_DIR" ]] || fail 'Release directory must not be a symlink'
mkdir -p "$RELEASES_DIR/.assets-manifests" "$RELEASES_DIR/.complete" "$RELEASES_DIR/.retained"

if [[ "$MODE" == prepare ]]; then
    # Refuse to overwrite any existing version, including incomplete uploads.
    [[ ! -e "$TARGET_DIR" ]] || fail 'Release already exists'
    mkdir "$TARGET_DIR"
    exit 0
fi

[[ -d "$TARGET_DIR" && -s "$TARGET_DIR/index.html" && -s "$TARGET_DIR/404.html" && -d "$TARGET_DIR/assets" ]] || fail 'Release is incomplete'
LOCK_DIR="$RELEASES_DIR/.deploy-lock"
mkdir "$LOCK_DIR" 2>/dev/null || fail 'Another activation/rollback is running; inspect .deploy-lock if a process was killed'
TMP_LINK=''
cleanup() {
    if [[ -n "$TMP_LINK" ]]; then rm -f "$TMP_LINK"; fi
    rmdir "$LOCK_DIR"
}
trap cleanup EXIT

# Keep the target, the previously active version, then newest completed releases.
# Metadata lives outside the web root and records only each build's OWN assets.
retained_ids() {
    printf '%s\n' "$RELEASE_ID"
    local live='' id dir count=1
    if [[ -L "$LIVE_LINK" ]]; then
        live="$(readlink "$LIVE_LINK")"
        if [[ "$live" == "$RELEASES_DIR/"* && -f "$RELEASES_DIR/.complete/$(basename "$live")" ]]; then
            live="$(basename "$live")"
        else
            live=''
        fi
    fi
    if [[ -n "$live" && "$live" != "$RELEASE_ID" ]]; then
        printf '%s\n' "$live"
        count=$((count + 1))
    fi
    while IFS= read -r id; do
        [[ "$id" == "$RELEASE_ID" || "$id" == "$live" ]] && continue
        [[ "$count" -lt 5 ]] || break
        printf '%s\n' "$id"
        count=$((count + 1))
    done < <(
        for dir in "$RELEASES_DIR"/*; do
            [[ -d "$dir" && ! -L "$dir" ]] || continue
            id="$(basename "$dir")"
            [[ "$id" =~ $RELEASE_PATTERN && -f "$RELEASES_DIR/.complete/$id" ]] || continue
            printf '%s\n' "$id"
        done | LC_ALL=C sort -r
    )
}

RETENTION_FILE="$RELEASES_DIR/.retained/$RELEASE_ID"
if [[ "$MODE" == activate ]]; then
    retained_ids > "$RETENTION_FILE"
    MANIFEST="$RELEASES_DIR/.assets-manifests/$RELEASE_ID"
    if [[ ! -f "$MANIFEST" ]]; then
        (cd "$TARGET_DIR" && find assets -type f -print | LC_ALL=C sort) > "$MANIFEST"
    fi
    # Old tabs may still request hashed chunks from retained versions after swap.
    while IFS= read -r id; do
        [[ "$id" != "$RELEASE_ID" && -f "$RELEASES_DIR/.assets-manifests/$id" ]] || continue
        while IFS= read -r asset; do
            [[ "$asset" == assets/* && "$asset" != *'/../'* ]] || fail 'Invalid asset manifest entry'
            [[ -f "$RELEASES_DIR/$id/$asset" ]] || fail 'Retained asset is missing'
            if [[ ! -e "$TARGET_DIR/$asset" ]]; then
                mkdir -p "$(dirname "$TARGET_DIR/$asset")"
                cp -p "$RELEASES_DIR/$id/$asset" "$TARGET_DIR/$asset"
            fi
        done < "$RELEASES_DIR/.assets-manifests/$id"
    done < "$RETENTION_FILE"

    TMP_LINK="${LIVE_LINK}.tmp.$$"
    ln -s "$TARGET_DIR" "$TMP_LINK"
    case "$(uname -s)" in
        Linux) mv -Tf "$TMP_LINK" "$LIVE_LINK" ;;
        Darwin) mv -fh "$TMP_LINK" "$LIVE_LINK" ;;
        *) fail 'Unsupported server OS (expected Linux)' ;;
    esac
    TMP_LINK=''
    touch "$RELEASES_DIR/.complete/$RELEASE_ID"
    printf 'Activated release: %s\n' "$TARGET_DIR"
    exit 0
fi

[[ -L "$LIVE_LINK" && "$(readlink "$LIVE_LINK")" == "$TARGET_DIR" ]] || fail 'Refusing to prune: expected release is not active'
[[ -f "$RETENTION_FILE" ]] || fail 'Retention plan missing'
KEEP_IDS="$(cat "$RETENTION_FILE")"
for dir in "$RELEASES_DIR"/*; do
    [[ -d "$dir" && ! -L "$dir" ]] || continue
    id="$(basename "$dir")"
    [[ "$id" =~ $RELEASE_PATTERN && -f "$RELEASES_DIR/.complete/$id" ]] || continue
    if ! printf '%s\n' "$KEEP_IDS" | grep -Fxq -- "$id"; then
        rm -rf -- "$dir"
        rm -f "$RELEASES_DIR/.assets-manifests/$id" "$RELEASES_DIR/.complete/$id" "$RELEASES_DIR/.retained/$id"
    fi
done
