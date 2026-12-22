#!/bin/sh

# VoxiOS Local Web Server v0.1
# Author: M. Sordam

echo "Starting VoxiOS local server..."

cd /opt/voxios || exit 1

exec python3 -m http.server 8080 --bind 127.0.0.1
