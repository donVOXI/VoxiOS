#!/bin/sh

# VoxiOS Portable Boot Launcher v0.2
# Author: M. Sordam

set -eu

echo "Starting VoxiOS..."

# Start local web server
/opt/voxios/boot/start-server.sh &

# Wait for server readiness
READY=0

for i in $(seq 1 30); do
    if curl -fsS http://127.0.0.1:8080/ >/dev/null 2>&1; then
        READY=1
        break
    fi
    sleep 1
done

if [ "$READY" -ne 1 ]; then
    echo "ERROR: VoxiOS server failed to start."
    exit 1
fi

# Launch VoxiOS
exec chromium \
    --kiosk \
    --no-first-run \
    --disable-session-crashed-bubble \
    --user-data-dir="$HOME/.config/voxios-chromium" \
    http://localhost:8080
