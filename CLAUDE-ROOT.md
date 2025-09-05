# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

The Ultimate Hacking Keyboard (UHK) workspace contains three main components:

1. @./firmware/CLAUDE.md - Keyboard firmware for UHK60 and UHK80 devices (C, Zephyr RTOS, McuXpresso SDK)
2. @./agent/CLAUDE.md - Electron desktop application for keyboard configuration (TypeScript, Angular 18, NgRx)
3. **`docs/`** - Comprehensive documentation for firmware, agent, and macro development. [See below](#documentation).

Each component has its own CLAUDE.md with detailed instructions. This root-level file provides workspace navigation and cross-component understanding.

## Documentation

Essential documentation references for macro development and configuration:

- Firmware User Guide: @./docs/firmware-user-guide.md
- Smart Macro Guide & Reference: @./docs/smart-macro-reference.md
- Keyboard Layout Reference: @./docs/UHK80_Keyboard_Layout_Guide.md
- Configuration Guide: @./docs/UHK_JSON_Configuration_Guide.md
- Macro Engine Commands: @./docs/firmware-manual-part1.md
- Advanced Macro Grammar: ./docs/firmware-manual-part2.md

## Component Selection Guide

### Work in `firmware/` for

- Keyboard firmware development (UHK60, UHK80)
- Module firmware (trackball, trackpoint, keycluster)
- Bluetooth/wireless functionality (UHK80)
- USB protocol implementation
- Macro engine development
- Hardware-level features

### Work in `agent/` for

- Desktop application UI/UX
- Configuration management
- Firmware flashing utilities
- Smart macro editor
- Angular frontend development
- Electron main process features

## Quick Commands

### Firmware Development

```bash
cd firmware
./build.sh uhk-80-right build flash   # Build and flash UHK80 right
./build.sh uhk-80-left build flash    # Build and flash UHK80 left
./build.sh rightv2 build flashUsb      # Build and flash UHK60 v2 via USB
./build.sh all build                   # Build all devices

# Debugging
./build.sh uart                        # Open UART monitor for debugging
./build.sh uhk-80-right clean build    # Clean rebuild

# Release packaging
scripts/make-release.mjs --allowSha    # Create release package (development)
```

### Agent Development

```bash
cd agent
npm install                             # Install dependencies
npm run build                           # Build all packages
npm run electron                        # Run desktop application
npm run server:web                      # Run web demo (http://localhost:8080)

# Testing
npm test                                # Run all package tests
npm run lint                           # Lint all packages
lerna exec --scope uhk-common npm test # Test specific package
```

### USB Configuration Tools

```bash
cd agent/packages/usb
./read-config.ts                       # Read configuration from keyboard
./write-user-config.ts <path>          # Write configuration to keyboard
./exec-macro-command.ts "command"      # Execute macro command directly
./update-firmwares.ts                  # Update keyboard firmware
./user-config-json-to-bin.ts uhk60|uhk80 output.bin  # Convert JSON to binary
```

## Architecture Overview

### Communication Flow

```
User → Agent (Electron) → USB/Serial → Firmware (Device) → Hardware
         ↓                               ↓
    Configuration                    Execution
    Smart Macros                     Key Scanning
    Firmware Updates                 LED Control
```

### Technology Stack

- **Firmware**: C, Zephyr RTOS (UHK80), McuXpresso SDK (UHK60)
- **Agent**: TypeScript, Angular 18, Electron 37, NgRx

### Key Architectural Patterns

**Firmware Architecture**

- **State Synchronization**: UHK80 halves sync via `state_sync.c` using BLE NUS protocol
- **Macro Engine**: Located in `device/src/macros/`, implements runtime macro recording and conditional execution
- **Module Protocol**: I2C-based communication defined in `shared/slave_protocol.h`
- **Configuration**: 32KB EEPROM storage with binary serialization/deserialization

**Agent Architecture**

- **NgRx State Management**: Actions → Effects → Reducers → Selectors pattern
- **IPC Bridge**: Electron main process handles privileged operations (USB, file system)
- **USB Protocol**: Custom binary protocol with chunked transfers and CRC validation
- **Configuration Models**: TypeScript classes in `uhk-common` with JSON ↔ Binary conversion

## Important Notes

### Working Directory

- Commands in `firmware/CLAUDE.md` assume working directory is `firmware/`
- Commands in `agent/CLAUDE.md` assume working directory is `agent/`
- Always `cd` to the appropriate directory before running commands

### Dual SDK Setup (Firmware)

The firmware uses two different SDKs:

- **nRF Connect SDK**: For UHK80 devices (Nordic chipset, Bluetooth)
- **McuXpresso SDK**: For UHK60 devices and modules (Kinetis chipset)

Use `./build.sh switchZephyr` or `./build.sh switchMcux` to switch between them.

### Monorepo Structure (Agent)

The Agent uses Lerna to manage multiple packages. Always run `npm install` at the Agent root to bootstrap all packages correctly.

## Component Documentation

For detailed information about each component:

- **Firmware**: See `firmware/CLAUDE.md`
- **Agent**: See `agent/CLAUDE.md`

## Development Workflow

1. **Identify the component** - Determine if the task involves firmware or Agent
2. **Navigate to directory** - `cd firmware` or `cd agent`
3. **Follow component guide** - Use the respective CLAUDE.md for specific commands
4. **Test integration** - Changes may require testing both firmware and Agent together

## Macro Development

### Key Concepts

- **Macro Events**: Special macros like `$onInit`, `$onKeymapChange`, `$onLayerChange` that execute automatically
- **Conditions**: `ifShift`, `ifDoubletap`, `ifInterrupted`, `ifPlaytime` for conditional execution
- **Key Actions**: `holdKey`, `tapKey`, `pressKey`, `releaseKey` for key simulation
- **Layers**: `holdLayer`, `toggleLayer`, `switchKeymap` for layer/keymap control
- **Commands**: Extended command set for module control, configuration, and advanced features

### Common Macro Patterns

```
# Doubletap to Caps Lock
holdKey iLS
ifDoubletap tapKey capsLock

# Smart layer toggle (tap to lock, hold for momentary)
holdLayer mouse
ifNotInterrupted toggleLayer mouse

# Module speed configuration
set module.trackball.baseSpeed 0.5
set module.trackball.speed 1.0
set module.trackball.xceleration 0.5
```

### Testing Macros

```bash
cd agent/packages/usb
./exec-macro-command.ts "write Hello World!"    # Test text macro
./exec-macro-command.ts "printStatus"           # Get keyboard status
```

## Cross-Component Dependencies

- Agent version tracks firmware version in `agent/package.json:firmwareVersion`
- Protocol versions must match between Agent and firmware
- Agent includes firmware flashing utilities in `agent/packages/usb/`
- Firmware provides USB commands that Agent consumes

## Build Prerequisites

### Firmware

- ARM GCC toolchain (set `ARM_GCC_DIR` environment variable)
- West tool (`pip3 install west`)
- nrfutil for UHK80 development
- Node.js for release packaging

### Agent

- Node.js 22.x
- npm 10.x
- libusb (platform-specific installation)

## Release Process

Releases require coordination between both components:

1. Build firmware release package: `cd firmware && scripts/make-release.mjs`
2. Update Agent with new firmware: Update version in `agent/package.json`
3. Build Agent release: `cd agent && npm run release`
