# VoxiMind Portable Memory

Author: Melvin Sordam
Version: 0.1
Status: PREPARATION

## Purpose

Prepare persistent storage for VoxiMind
on the VoxiOS 256 GB USB installation.

## Planned Data

- Skills registry
- Learned knowledge
- Relationships
- Training history
- Voice calibration profiles
- Hardware profiles
- Recovery checkpoints

## Storage Principles

1. Keep VoxiMind data separate from system files.
2. Preserve memory during VoxiOS updates.
3. Use controlled database writes.
4. Maintain independent backups.
5. Validate data before restoration.
6. Never overwrite existing knowledge automatically.

## Planned Storage

System data directory:

/var/lib/voximind/

Future persistent USB storage:

VOXI-MEMORY

## Important

This file only prepares the directory.

It does not create a database,
mount a USB partition,
or enable persistent storage.

## Status

Architecture prepared.
USB persistence not yet implemented.
