#!/bin/sh

# VoxiOS Application Preparation v0.1
# Author: M. Sordam

set -eu

# Run from the VoxiOS repository root
cd "$(dirname "$0")/.."

TARGET="linux/config/includes.chroot/opt/voxios"

echo "Preparing VoxiOS application files..."

mkdir -p "$TARGET/boot"

# Copy the existing VoxiOS interface
cp index.html "$TARGET/"
cp intro.html "$TARGET/"
cp voxivoice.js "$TARGET/"
cp countries.js "$TARGET/"

# Copy the boot scripts
cp boot/start-voxios.sh "$TARGET/boot/"
cp boot/start-server.sh "$TARGET/boot/"

# Make the boot scripts executable
chmod +x "$TARGET/boot/start-voxios.sh"
chmod +x "$TARGET/boot/start-server.sh"

echo "VoxiOS application files prepared."
