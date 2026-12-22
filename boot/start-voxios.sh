#!/bin/sh

# VoxiOS Boot Launcher v0.1
# Author: M. Sordam

echo "Starting VoxiOS..."

# Wait for the graphical environment
sleep 3

# Launch VoxiOS in Chromium kiosk mode
chromium --kiosk \
    --no-first-run \
    --disable-session-crashed-bubble \
    "http://localhost:8080"
