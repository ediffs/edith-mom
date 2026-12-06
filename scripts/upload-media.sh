#!/usr/bin/env bash
# Uploads public/media to the R2 bucket with wrangler, skipping files already uploaded.
# Safe to stop (Ctrl+C) and re-run: a file is only recorded after its upload succeeds.
#
# Usage (from the project root):  bash scripts/upload-media.sh
# Progress is kept in .r2-uploaded.log. Delete that file to start over.
# Needs: npx wrangler login done once, and bash 4+ / GNU xargs (Linux is fine).

set -u
BUCKET="${R2_BUCKET:-croakerverse-media}"
JOBS="${JOBS:-6}"                       # uploads running at the same time
ROOT="$PWD"
LOG="$ROOT/.r2-uploaded.log"
SRC="$ROOT/public/media"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

touch "$LOG"

# work out what is left to do: every file minus the ones already in the log
(cd "$SRC" && find . -type f | sed 's#^\./##' | sort) > "$TMP/all.txt"
sort -u "$LOG" > "$TMP/done.txt"
comm -23 "$TMP/all.txt" "$TMP/done.txt" > "$TMP/todo.txt"

echo "$(wc -l < "$TMP/all.txt") files, $(wc -l < "$TMP/done.txt") already uploaded, $(wc -l < "$TMP/todo.txt") to go"

upload() {
  key="$1"
  case "${key##*.}" in
    jpg|jpeg) ct=image/jpeg;; png) ct=image/png;; webp) ct=image/webp;; gif) ct=image/gif;;
    mp4) ct=video/mp4;; mov) ct=video/quicktime;; mp3) ct=audio/mpeg;; *) ct=application/octet-stream;;
  esac
  if (cd "$SRC" && npx wrangler r2 object put "$BUCKET/$key" --file "$key" \
        --content-type "$ct" --cache-control "public, max-age=31536000, immutable" --remote) >/dev/null 2>&1; then
    echo "$key" >> "$LOG"                # one short line per append, so parallel jobs don't clash
    echo "uploaded $key"
  else
    echo "FAILED   $key" >&2
  fi
}
export -f upload
export BUCKET LOG SRC

xargs -a "$TMP/todo.txt" -d '\n' -P "$JOBS" -I{} bash -c 'upload "$1"' _ {}

echo "done. Anything marked FAILED was not recorded, so just run the script again."
