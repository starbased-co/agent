#!/bin/bash
# Run the UHK keymap TUI viewer

# Default to the user-config-80.json if no argument provided
CONFIG=${1:-../docs/user-config-80.json}

# Use script command to allocate a pseudo-terminal for proper raw mode support
exec script -qc "npx tsx src/cli.tsx --config $CONFIG" /dev/null