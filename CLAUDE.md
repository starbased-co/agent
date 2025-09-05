# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Agent is the configuration application for the Ultimate Hacking Keyboard (UHK). It's built as:
- **Electron Desktop Application**: Main configuration tool for UHK owners
- **Web Application**: Browser-based demo for non-owners
- **Monorepo Structure**: Using Lerna for managing multiple packages

## Development Commands

### Initial Setup
```bash
npm install  # Installs dependencies and runs lerna bootstrap
```

### Build Commands
```bash
npm run build              # Build all packages
npm run build:web          # Build web version only
npm run electron           # Run the electron app
npm run server:web         # Run web dev server (http://localhost:8080)
npm run server:electron    # Run electron renderer in watch mode
```

### Testing & Quality
```bash
npm test                   # Run all package tests
npm run lint               # Run linting for all packages
npm run e2e                # Run end-to-end tests for web
```

### Package-specific Testing
```bash
# Run tests for specific package
lerna exec --scope uhk-common npm test
lerna exec --scope uhk-smart-macro npm test

# Run tests with coverage
lerna exec --scope uhk-common npm run coverage
```

### Release & Distribution
```bash
npm run release            # Build release packages
npm run pack               # Package the application
```

### Utility Commands
```bash
npm run sprites            # Generate SVG sprites for icons
npm run clean              # Clean all node_modules and build artifacts
npm run convert-user-config-to-bin  # Convert user config JSON to binary format
```

## Architecture Overview

### Package Structure

The monorepo contains these key packages:

- **`uhk-agent`**: Electron main process, handles native operations (USB, file system)
- **`uhk-web`**: Angular 18 frontend with NgRx state management
- **`uhk-common`**: Shared TypeScript library for models and utilities
- **`uhk-usb`**: USB communication layer for keyboard interaction
- **`uhk-smart-macro`**: Smart macro parsing and execution logic
- **`kboot`**: Kinetis bootloader protocol implementation
- **`mcumgr`**: MCU manager protocol for firmware updates
- **`usb`**: Low-level USB operations and device communication

### Technology Stack

- **Frontend**: Angular 18, NgRx, Monaco Editor, Bootstrap 5
- **Backend**: Electron 37, Node.js 22.x, Fastify
- **Build**: Webpack, TypeScript 5.5, Lerna
- **USB Communication**: node-hid, serialport
- **Testing**: Jasmine, Karma, Angular Testing

### State Management Architecture

The application uses NgRx for centralized state management:
- Actions dispatched from components
- Effects handle side effects (USB communication, file I/O)
- Reducers update immutable state
- Selectors provide efficient data queries

### Communication Flow

1. **Web → Electron**: IPC messages for privileged operations
2. **Electron → USB**: node-hid/serialport for keyboard communication  
3. **USB Protocol**: Custom binary protocol for configuration and firmware updates
4. **State Sync**: Bidirectional sync between renderer and main process

### Key Architectural Decisions

- **Monorepo**: Shared code reuse and synchronized versioning
- **TypeScript Everywhere**: Type safety across all packages
- **Angular + NgRx**: Predictable state management for complex UI
- **Electron IPC**: Secure bridge between web and native capabilities

## Adding New Features

### Adding Icons
1. Copy SVG files to `packages/uhk-web/src/svgs/icons/`
2. Run `npm run sprites`
3. Use as `.uhk-icon-<filename>` CSS selector

### Modifying USB Communication
- Protocol definitions: `packages/uhk-common/src/models/`
- USB operations: `packages/uhk-usb/src/`
- State management: `packages/uhk-web/src/app/store/`

### Angular Component Development
- Components: `packages/uhk-web/src/app/components/`
- Services: `packages/uhk-web/src/app/services/`
- Store: `packages/uhk-web/src/app/store/`

## Environment Requirements

- Node.js 22.x (enforced by package.json engines)
- npm 10.x
- libusb (Linux: `libusb-dev libudev-dev g++`, macOS: `brew install libusb libusb-compat`)

## Important Configuration Files

- `lerna.json`: Monorepo configuration
- `packages/uhk-web/angular.json`: Angular build configuration
- `packages/uhk-agent/webpack.config.js`: Electron main process bundling
- Version tracking in root `package.json`:
  - `firmwareVersion`: Current firmware version
  - `deviceProtocolVersion`: USB protocol version
  - `userConfigVersion`: Configuration format version

## Contributing Requirements

Contributors must sign the CLA before contributing (see CONTRIBUTING.md).