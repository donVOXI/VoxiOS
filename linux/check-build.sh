#!/bin/sh

# VoxiOS Build Preparation Check v0.1
# Author: Melvin Sordam

set -eu

echo "================================"
echo " VoxiOS Build Preparation Check"
echo "================================"

echo ""
echo "[1] Checking live-build"

if command -v lb >/dev/null 2>&1; then
    echo "OK: live-build available"
else
    echo "ERROR: live-build missing"
    exit 1
fi

echo ""
echo "[2] Checking build configuration"

if [ ! -f "auto/config" ]; then
    echo "ERROR: auto/config missing"
    exit 1
fi

echo "OK: auto/config found"

echo ""
echo "[3] Checking package lists"

if [ ! -d "config/package-lists" ]; then
    echo "ERROR: package lists missing"
    exit 1
fi

echo "OK: package lists found"

echo ""
echo "[4] Checking hooks"

if [ ! -d "config/hooks/live" ]; then
    echo "ERROR: hooks directory missing"
    exit 1
fi

echo "OK: hooks directory found"

echo ""
echo "================================"
echo " VoxiOS build preparation complete"
echo "================================"
