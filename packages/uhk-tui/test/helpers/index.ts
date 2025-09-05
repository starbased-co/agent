import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Load the test configuration file
 */
export function loadTestConfig(fileName: string = 'user-config-80.json') {
  const configPath = path.join(__dirname, '../../..', 'docs', fileName);
  return JSON.parse(fs.readFileSync(configPath, 'utf8'));
}

/**
 * Helper to get key actions from a specific layer and module
 * Module IDs:
 * 0 = Right keyboard half (56 keys)
 * 1 = Left keyboard half (40 keys)
 * 2-5 = External modules (key cluster, touchpad, trackball, trackpoint)
 */
export function getLayerKeyActions(config: any, keymapIndex: number = 0, layerId: string = 'base', moduleId: number = 0) {
  const keymap = config.keymaps[keymapIndex];
  const layer = keymap.layers.find((l: any) => l.id === layerId);
  const module = layer.modules.find((m: any) => m.id === moduleId);
  return module?.keyActions || [];
}

/**
 * Helper to get both modules' key actions
 */
export function getBothModulesKeyActions(config: any, keymapIndex: number = 0, layerId: string = 'base') {
  const keymap = config.keymaps[keymapIndex];
  const layer = keymap.layers.find((l: any) => l.id === layerId);
  return {
    right: layer.modules.find((m: any) => m.id === 0)?.keyActions || [],
    left: layer.modules.find((m: any) => m.id === 1)?.keyActions || []
  };
}

/**
 * Key width mapping from KeyboardLayout.tsx
 */
export function getKeyWidth(side: 'left' | 'right', rowIndex: number, colIndex: number): number {
  let width = 7; // Default
  
  if (side === 'left') {
    if (rowIndex === 2 && colIndex === 0) width = 10; // Tab
    else if (rowIndex === 3 && colIndex === 0) width = 11; // Mouse 
    else if (rowIndex === 4 && colIndex === 0) width = 14; // LShift
    else if (rowIndex === 5) {
      if (colIndex === 0) width = 8;  // LCtrl
      else if (colIndex === 1) width = 8;  // LSuper
      else if (colIndex === 2) width = 8;  // LAlt
      else if (colIndex === 3) width = 11; // Fn
      else if (colIndex === 4) width = 11; // Mod
    }
    else if (rowIndex === 6) {
      if (colIndex === 3) width = 15; // Fn2
      else if (colIndex === 4) width = 7;  // Space
    }
  } else if (side === 'right') {
    if (rowIndex === 0) {
      if (colIndex === 6) width = 11; // Print Screen
    }
    else if (rowIndex === 1) {
      if (colIndex === 6) width = 11; // Backspace
    } else if (rowIndex === 3) {
      if (colIndex === 6) width = 11; // Enter
    } else if (rowIndex === 4) {
      if (colIndex === 5) width = 8; // RShift
    } else if (rowIndex === 5) {
      if (colIndex === 0) width = 11; // Space
      else if (colIndex === 1) width = 11; // Fn
      else if (colIndex === 2) width = 8;  // RAlt
      else if (colIndex === 3) width = 8;  // RSuper
      else if (colIndex === 4) width = 8;  // RCtrl
    } else if (rowIndex === 6) {
      if (colIndex === 0) width = 7;  // Mod
      else if (colIndex === 1) width = 15; // Fn2
    }
  }
  return width;
}

/**
 * Standard key labels for testing
 */
export const KEY_LABELS = {
  left: [
    ['Esc', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6'],
    ['`', '1', '2', '3', '4', '5', '6'],
    ['Tab', 'Q', 'W', 'E', 'R', 'T', ''],
    ['Mouse', 'A', 'S', 'D', 'F', 'G', ''],
    ['LShift', '', 'Z', 'X', 'C', 'V', 'B'],
    ['LCtrl', 'LSuper', 'LAlt', 'Fn', 'Mod', '', ''],
    ['', '', '', 'Fn2', 'Space', '', '']
  ],
  right: [
    ['F7', 'F8', 'F9', 'F10', 'F11', 'F12', 'PrtScn', 'ScrLk', 'Pause', ''],
    ['7', '8', '9', '0', '-', '=', 'Backspace', 'Ins', 'Del', ''],
    ['Y', 'U', 'I', 'O', 'P', '[', ']', '\\', 'Home', 'PgUp'],
    ['H', 'J', 'K', 'L', ';', "'", 'Enter', 'End', 'PgDn', ''],
    ['N', 'M', ',', '.', '/', 'RShift', '←←', 'Up', '→→', ''],
    ['Space', 'Fn', 'RAlt', 'RSuper', 'RCtrl', 'Left', 'Down', 'Right', '', ''],
    ['Mod', 'Fn2', '', '', '', '', '', '', '', '']
  ]
};

/**
 * Test key positions and their expected values
 * These are actual array indices, not key IDs from documentation
 */
export const TEST_KEY_POSITIONS = [
  // Left module (module 1) positions
  { pos: 1, module: 1, side: 'left', desc: 'Position 1 (1 key on left)', expected: '1', scancode: 30 },
  { pos: 8, module: 1, side: 'left', desc: 'Position 8 (Q key on left)', expected: 'Q', scancode: 20 },
  
  // Right module (module 0) positions  
  { pos: 0, module: 0, side: 'right', desc: 'Position 0 (7 key on right)', expected: '7', scancode: 36 },
  { pos: 15, module: 0, side: 'right', desc: 'Position 15 (H key on right)', expected: 'H', scancode: 11 },
  { pos: 21, module: 0, side: 'right', desc: 'Position 21 (Enter key on right)', expected: 'Enter', scancode: 40 },
];

/**
 * Modifier key positions per module
 */
export const MODIFIER_KEY_POSITIONS = {
  left: [
    { pos: 19, desc: 'Left Shift', module: 1 },
    { pos: 26, desc: 'Left Ctrl', module: 1 },  
    { pos: 28, desc: 'Left Alt', module: 1 },
    { pos: 27, desc: 'Left Super', module: 1 },
  ],
  right: [
    { pos: 27, desc: 'Right Shift', module: 0 },
    { pos: 32, desc: 'Right Ctrl', module: 0 },
    { pos: 30, desc: 'Right Alt', module: 0 },
    { pos: 31, desc: 'Right Super', module: 0 },
  ]
};

/**
 * Scancode to character mapping
 */
export const SCANCODE_MAP: Record<number, string> = {
  4: 'a', 5: 'b', 6: 'c', 7: 'd', 8: 'e', 9: 'f', 10: 'g', 
  11: 'h', 12: 'i', 13: 'j', 14: 'k', 15: 'l', 16: 'm', 17: 'n',
  18: 'o', 19: 'p', 20: 'q', 21: 'r', 22: 's', 23: 't', 24: 'u',
  25: 'v', 26: 'w', 27: 'x', 28: 'y', 29: 'z',
  30: '1', 31: '2', 32: '3', 33: '4', 34: '5', 35: '6', 36: '7',
  37: '8', 38: '9', 39: '0',
  40: 'enter', 41: 'escape', 42: 'backspace', 43: 'tab', 44: 'space',
  // Add more as needed
};