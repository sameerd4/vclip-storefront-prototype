#!/bin/zsh
set -e
cd "$(dirname "$0")"
PORT="${PORT:-4173}"
URL="http://localhost:${PORT}/#/"

echo "Starting VClip storefront prototype at ${URL}"
echo "Press Control-C to stop it."
python3 -m http.server "$PORT" >/tmp/vclip-storefront-prototype.log 2>&1 &
SERVER_PID=$!
trap 'kill "$SERVER_PID" >/dev/null 2>&1 || true' EXIT INT TERM
sleep 1
open "$URL"
wait "$SERVER_PID"
