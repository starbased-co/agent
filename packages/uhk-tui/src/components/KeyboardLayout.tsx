import React from 'react';
import { Box, Text } from 'ink';
import { Layer } from '../types.js';
import { formatKeyLabel } from '../keymaps.js';
import { scanCodeToText } from '../utils/mapper-wrapper.js';
import { KeystrokeType } from '../uhk-common/index.js';

// Define the layout structure (positions and widths) for each half
// The keys arrays will be populated from the layer data
// Left module uses positions 0-39 in its own module
const LEFT_LAYOUT_STRUCTURE = [
  // Row 0: Function keys (positions 33-39: Esc, F1-F6)
  { positions: [33, 34, 35, 36, 37, 38, 39], widths: [7, 7, 7, 7, 7, 7, 7], indent: 0 },
  // Row 1: Number row (positions 0-6: `, 1, 2, 3, 4, 5, 6)
  { positions: [0, 1, 2, 3, 4, 5, 6], widths: [7, 7, 7, 7, 7, 7, 7], indent: 0 },
  // Row 2: Tab row (positions 7-12: Tab, Q, W, E, R, T)
  { positions: [7, 8, 9, 10, 11, 12], widths: [10, 7, 7, 7, 7, 7], indent: 0 },
  // Row 3: Mouse row (positions 13-18: Mouse, A, S, D, F, G)
  { positions: [13, 14, 15, 16, 17, 18], widths: [11, 7, 7, 7, 7, 7], indent: 0 },
  // Row 4: Shift row (positions 19, 21-25: LShift, Z, X, C, V, B - skipping ISO at 20)
  { positions: [19, 21, 22, 23, 24, 25], widths: [14, 7, 7, 7, 7, 7], indent: 0 },
  // Row 5: Control row (positions 26-30: LCtrl, LSuper, LAlt, Fn, Mod)
  { positions: [26, 27, 28, 29, 30], widths: [8, 8, 8, 11, 11], indent: 0 },
  // Row 6: Space row (positions 32, 31: Fn2, Space)
  { positions: [32, 31], widths: [15, 7], indent: 24 }
];

const RIGHT_LAYOUT_STRUCTURE = [
  // Row 0: Function keys
  { positions: [35, 36, 37, 38, 39, 40, 41, 44, 45], widths: [7, 7, 7, 7, 7, 7, 11, 7, 7], indent: 3 },
  // Row 1: Number row
  { positions: [0, 1, 2, 3, 4, 5, 6, 43, 42], widths: [7, 7, 7, 7, 7, 7, 11, 7, 7], indent: 3 },
  // Row 2: Y row
  { positions: [7, 8, 9, 10, 11, 12, 13, 14, 46, 47], widths: [7, 7, 7, 7, 7, 7, 7, 7, 7, 7], indent: 0 },
  // Row 3: H row
  { positions: [15, 16, 17, 18, 19, 20, 21, 48, 49], widths: [7, 7, 7, 7, 7, 7, 11, 7, 7], indent: 3 },
  // Row 4: N row
  { positions: [22, 23, 24, 25, 26, 27, 50, 51, 52], widths: [7, 7, 7, 7, 7, 8, 7, 7, 7], indent: 6 },
  // Row 5: Space row
  { positions: [28, 29, 30, 31, 32, 53, 54, 55], widths: [11, 11, 8, 8, 8, 7, 7, 7], indent: 3 },
  // Row 6: Mod row
  { positions: [33, 34], widths: [7, 15], indent: 3 }
];

// Static key labels for special keys that don't come from the layer data
// These are only for keys that aren't properly mapped in the keyActions
const SPECIAL_KEY_LABELS: Record<number, string> = {};

// Function to get the key label from the layer data or use default
const getKeyLabel = (layer: Layer, position: number, side: 'left' | 'right'): string => {
  // Check if we have a special label for this position
  if (SPECIAL_KEY_LABELS[position]) {
    return SPECIAL_KEY_LABELS[position];
  }

  // Get the correct module for this half
  // Module 0 is the right half, Module 1 is the left half
  const moduleId = side === 'left' ? 1 : 0;
  const module = layer.modules.find(m => m.id === moduleId);
  if (!module || !module.keyActions) {
    return '';
  }

  const action = module.keyActions[position];
  if (!action) {
    return '';
  }

  // For basic keystrokes, get the label by joining all parts
  if (action.keyActionType === 'keystroke' && action.scancode) {
    const type = action.type === 'media' ? KeystrokeType.shortMedia : 
                 action.type === 'system' ? KeystrokeType.system :
                 KeystrokeType.basic;
    const labels = scanCodeToText(action.scancode, type);
    
    // Simply join all labels (e.g., ['1', '!'] becomes '1!')
    return labels.join('');
  }

  // For other action types, use the standard formatting
  const label = formatKeyLabel(action);
  
  // For multi-line labels, only take the first line for display
  const lines = label.split('\n');
  return lines[0] || '';
};

// Function to center text within a given width
const centerText = (text: string, width: number): string => {
  const availableWidth = width - 2; // Account for borders
  
  // Handle multi-line text by taking only the first line
  const lines = text.split('\n');
  const displayText = lines[0] || '';
  
  if (displayText.length >= availableWidth) {
    return displayText.slice(0, availableWidth);
  }
  
  // For dual-character keys (like "1!", "2@"), center on the first character
  // This gives better visual alignment for the primary character
  if (displayText.length === 2) {
    // Center as if it were just the first character, then append the second
    const totalPadding = availableWidth - 1; // Padding for just the first char
    const leftPadding = Math.floor(totalPadding / 2);
    const rightPadding = totalPadding - leftPadding - 1; // -1 for the second char
    return ' '.repeat(leftPadding) + displayText + ' '.repeat(rightPadding);
  }
  
  // For all other text, center normally
  const totalPadding = availableWidth - displayText.length;
  const leftPadding = Math.floor(totalPadding / 2);
  const rightPadding = totalPadding - leftPadding;
  return ' '.repeat(leftPadding) + displayText + ' '.repeat(rightPadding);
};

// Function to render a single row as plain text with box characters
const renderRow = (keys: string[], widths: number[], indent: number): string[] => {
  const topLine = ' '.repeat(indent) + keys.map((_, i) => '┌' + '─'.repeat((widths[i] ?? 7) - 2) + '┐').join('');
  const midLine = ' '.repeat(indent) + keys.map((_, i) => '│' + centerText(keys[i] ?? '', widths[i] ?? 7) + '│').join('');
  const botLine = ' '.repeat(indent) + keys.map((_, i) => '└' + '─'.repeat((widths[i] ?? 7) - 2) + '┘').join('');
  
  return [topLine, midLine, botLine];
};

const renderKeyboardHalf = (layer: Layer, side: 'left' | 'right'): string[] => {
  const layoutStructure = side === 'left' ? LEFT_LAYOUT_STRUCTURE : RIGHT_LAYOUT_STRUCTURE;
  
  // Build the complete text output for this half
  const lines: string[] = [];
  
  layoutStructure.forEach(row => {
    // Get the key labels from the layer data
    const keys = row.positions.map(pos => getKeyLabel(layer, pos, side));
    const rowLines = renderRow(keys, row.widths, row.indent);
    lines.push(...rowLines);
  });
  
  return lines;
};


interface KeyboardLayoutProps {
  layer: Layer;
  hasLeftModule?: boolean;
  hasRightModule?: boolean;
  leftModuleType?: 'KeyClusterLeft' | 'TrackballLeft' | 'TrackpointLeft';
  rightModuleType?: 'TouchpadRight' | 'TrackballRight' | 'TrackpointRight';
}

export const KeyboardLayout: React.FC<KeyboardLayoutProps> = ({ 
  layer
}) => {
  // Get the lines for both halves
  const leftLines = renderKeyboardHalf(layer, 'left');
  const rightLines = renderKeyboardHalf(layer, 'right');
  
  // Combine both halves side by side with minimal spacing
  const combinedLines: string[] = [];
  const maxLines = Math.max(leftLines.length, rightLines.length);
  const spacing = '  '; // 2 spaces between halves
  
  for (let i = 0; i < maxLines; i++) {
    const leftLine = leftLines[i] || '';
    const rightLine = rightLines[i] || '';
    // Ensure left half has consistent width before adding spacing
    const paddedLeft = leftLine.padEnd(52, ' ');
    combinedLines.push(paddedLeft + spacing + rightLine);
  }
  
  // Don't center - just add a small left margin
  const leftMargin = 2;
  
  const centeredLines = combinedLines.map(line => 
    ' '.repeat(leftMargin) + line.trimEnd()
  );
  
  return (
    <Box flexDirection="column">
      {centeredLines.map((line, i) => (
        <Text key={i} color="whiteBright">{line}</Text>
      ))}
    </Box>
  );
};