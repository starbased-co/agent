# UHK Keymap TUI Viewer

A terminal user interface (TUI) application for visualizing Ultimate Hacking Keyboard 80 (UHK80) keymaps. Built with TypeScript, React, Ink, and Pastel.

## Features

- Visual representation of UHK80 keyboard layout with left and right halves
- Support for viewing multiple layers (Base, Mod, Mouse, Fn, Fn2)
- Color-coded keys based on action types
- Interactive navigation between layers and keymaps
- Support for key cluster and touchpad modules
- Loads configuration from UHK JSON files

## Installation

```bash
npm install
```

## Usage

### Quick Start

Run with the default Neovim configuration:
```bash
./run-tui.sh
```

Run with a specific configuration file:
```bash
./run-tui.sh docs/user-config-80.json
```

### Direct Command

```bash
npx tsx src/cli.tsx --config ../docs/uhk80-neovim-config-fixed.json
```

### Available Options

- `--config <path>` - Path to UHK configuration JSON file (default: `docs/user-config-80.json`)
- `--layer <layer>` - Initial layer to display (base, mod, mouse, fn, fn2) (default: `base`)

## Keyboard Controls

When running in an interactive terminal:

- **← / h** - Previous layer
- **→ / l** - Next layer  
- **↑ / k** - Previous keymap (if multiple keymaps exist)
- **↓ / j** - Next keymap (if multiple keymaps exist)
- **1-5** - Jump directly to layer (1=Base, 2=Mod, 3=Mouse, 4=Fn, 5=Fn2)
- **?** - Toggle help display
- **q / ESC** - Quit application

## Key Color Coding

- **Gray** - Regular keystrokes
- **Blue** - Layer switching keys
- **Yellow** - Dual-role keys (tap/hold)
- **Magenta** - Macro keys
- **Green** - Mouse actions
- **Red** - Connection switching
- **Cyan** - Active/selected items

## Configuration Files

The application reads UHK configuration JSON files. Example configurations are provided in the `docs/` directory:

- `docs/user-config-80.json` - Default UHK80 configuration with multiple keymaps
- `docs/uhk80-neovim-config-fixed.json` - Neovim-optimized QWERTY layout
- `docs/uhk80-neovim-config.json` - Alternative Neovim configuration

## Development

### Project Structure

```
tui/
├── src/
│   ├── cli.tsx                 # Pastel CLI entry point
│   ├── commands/
│   │   └── index.tsx          # Main keymap viewer component
│   ├── components/
│   │   └── KeyboardLayout.tsx # Keyboard visualization component
│   ├── types.ts               # TypeScript type definitions
│   ├── keymaps.ts            # Scancode to label mappings
│   └── uhk80-layout.ts       # UHK80 key position mappings
├── package.json
├── tsconfig.json
├── run-tui.sh
└── README.md
```

### Building

```bash
npm run build
```

### Running in Development

```bash
npm run dev
```

## Known Limitations

- Requires a TTY-compatible terminal for interactive controls
- Some keys on the left half may not display if not mapped in the configuration
- Module visualization (key cluster, touchpad) is simplified

## Troubleshooting

### "Raw mode is not supported" Error

This error occurs when running in a non-TTY environment. Use the provided `run-tui.sh` script which allocates a pseudo-terminal, or run directly in a standard terminal emulator.

### Keys Not Displaying

Some configurations may not map all physical keys. The visualization only shows keys that have actions assigned in the current layer.

### No Keyboard Input

Ensure your terminal supports raw mode. Most modern terminal emulators (iTerm2, GNOME Terminal, Windows Terminal, etc.) support this feature.

## License

Part of the UHK project. See main repository for license details.