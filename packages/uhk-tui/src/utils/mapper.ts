// Extracted from agent/packages/uhk-web/src/app/services/mapper.service.ts
// This provides scancode to text mappings for displaying key labels

import { KeystrokeType } from 'uhk-common';

// Basic scancode to text mapping
const basicScanCodeTextMap = new Map<number, string[]>();
basicScanCodeTextMap.set(4, ['A']);
basicScanCodeTextMap.set(5, ['B']);
basicScanCodeTextMap.set(6, ['C']);
basicScanCodeTextMap.set(7, ['D']);
basicScanCodeTextMap.set(8, ['E']);
basicScanCodeTextMap.set(9, ['F']);
basicScanCodeTextMap.set(10, ['G']);
basicScanCodeTextMap.set(11, ['H']);
basicScanCodeTextMap.set(12, ['I']);
basicScanCodeTextMap.set(13, ['J']);
basicScanCodeTextMap.set(14, ['K']);
basicScanCodeTextMap.set(15, ['L']);
basicScanCodeTextMap.set(16, ['M']);
basicScanCodeTextMap.set(17, ['N']);
basicScanCodeTextMap.set(18, ['O']);
basicScanCodeTextMap.set(19, ['P']);
basicScanCodeTextMap.set(20, ['Q']);
basicScanCodeTextMap.set(21, ['R']);
basicScanCodeTextMap.set(22, ['S']);
basicScanCodeTextMap.set(23, ['T']);
basicScanCodeTextMap.set(24, ['U']);
basicScanCodeTextMap.set(25, ['V']);
basicScanCodeTextMap.set(26, ['W']);
basicScanCodeTextMap.set(27, ['X']);
basicScanCodeTextMap.set(28, ['Y']);
basicScanCodeTextMap.set(29, ['Z']);
basicScanCodeTextMap.set(30, ['1', '!']);
basicScanCodeTextMap.set(31, ['2', '@']);
basicScanCodeTextMap.set(32, ['3', '#']);
basicScanCodeTextMap.set(33, ['4', '$']);
basicScanCodeTextMap.set(34, ['5', '%']);
basicScanCodeTextMap.set(35, ['6', '^']);
basicScanCodeTextMap.set(36, ['7', '&']);
basicScanCodeTextMap.set(37, ['8', '*']);
basicScanCodeTextMap.set(38, ['9', '(']);
basicScanCodeTextMap.set(39, ['0', ')']);
basicScanCodeTextMap.set(40, ['Enter']);
basicScanCodeTextMap.set(41, ['Esc']);
basicScanCodeTextMap.set(42, ['Backspace']);
basicScanCodeTextMap.set(43, ['Tab']);
basicScanCodeTextMap.set(44, ['Space']);
basicScanCodeTextMap.set(45, ['-', '_']);
basicScanCodeTextMap.set(46, ['=', '+']);
basicScanCodeTextMap.set(47, ['[', '{']);
basicScanCodeTextMap.set(48, [']', '}']);
basicScanCodeTextMap.set(49, ['\\', '|']);
basicScanCodeTextMap.set(50, ['ISO key', '#']);
basicScanCodeTextMap.set(51, [';', ':']);
basicScanCodeTextMap.set(52, ["'", '"']);
basicScanCodeTextMap.set(53, ['`', '~']);
basicScanCodeTextMap.set(54, [',', '<']);
basicScanCodeTextMap.set(55, ['.', '>']);
basicScanCodeTextMap.set(56, ['/', '?']);
basicScanCodeTextMap.set(57, ['Caps Lock']);
basicScanCodeTextMap.set(58, ['F1']);
basicScanCodeTextMap.set(59, ['F2']);
basicScanCodeTextMap.set(60, ['F3']);
basicScanCodeTextMap.set(61, ['F4']);
basicScanCodeTextMap.set(62, ['F5']);
basicScanCodeTextMap.set(63, ['F6']);
basicScanCodeTextMap.set(64, ['F7']);
basicScanCodeTextMap.set(65, ['F8']);
basicScanCodeTextMap.set(66, ['F9']);
basicScanCodeTextMap.set(67, ['F10']);
basicScanCodeTextMap.set(68, ['F11']);
basicScanCodeTextMap.set(69, ['F12']);
basicScanCodeTextMap.set(70, ['PrtScn', 'SysRq']);
basicScanCodeTextMap.set(71, ['ScrLk']);
basicScanCodeTextMap.set(72, ['Pause']);
basicScanCodeTextMap.set(73, ['Insert']);
basicScanCodeTextMap.set(74, ['Home']);
basicScanCodeTextMap.set(75, ['PgUp']);
basicScanCodeTextMap.set(76, ['Del']);
basicScanCodeTextMap.set(77, ['End']);
basicScanCodeTextMap.set(78, ['PgDn']);
basicScanCodeTextMap.set(79, ['→']);
basicScanCodeTextMap.set(80, ['←']);
basicScanCodeTextMap.set(81, ['↓']);
basicScanCodeTextMap.set(82, ['↑']);

// Media scancode mappings
const mediaScanCodeTextMap = new Map<number, string[]>();
mediaScanCodeTextMap.set(176, ['Play']);
mediaScanCodeTextMap.set(177, ['Pause']);
mediaScanCodeTextMap.set(181, ['Next']);
mediaScanCodeTextMap.set(182, ['Prev']);
mediaScanCodeTextMap.set(183, ['Stop']);
mediaScanCodeTextMap.set(205, ['Play/Pause']);
mediaScanCodeTextMap.set(226, ['Mute']);
mediaScanCodeTextMap.set(233, ['Vol+']);
mediaScanCodeTextMap.set(234, ['Vol-']);

// System scancode mappings
const systemScanCodeTextMap = new Map<number, string[]>();
systemScanCodeTextMap.set(129, ['Power']);
systemScanCodeTextMap.set(130, ['Sleep']);
systemScanCodeTextMap.set(131, ['Wake']);

export function scanCodeToText(scanCode: number, type: KeystrokeType = KeystrokeType.basic): string[] {
  let map: Map<number, string[]>;
  let prefix: string;

  switch (type) {
    case KeystrokeType.shortMedia:
    case KeystrokeType.longMedia:
      map = mediaScanCodeTextMap;
      prefix = 'M';
      break;
    case KeystrokeType.system:
      map = systemScanCodeTextMap;
      prefix = 'S';
      break;
    default:
      map = basicScanCodeTextMap;
      prefix = '';
      break;
  }

  return map.get(scanCode) || [prefix ? `${prefix}${scanCode}` : `${scanCode}`];
}

// Get the primary label for a key (without shift character)
export function getPrimaryKeyLabel(scanCode: number, type: KeystrokeType = KeystrokeType.basic): string {
  const labels = scanCodeToText(scanCode, type);
  return labels[0] || '';
}

// Get both labels for a key (with shift character if available)
export function getFullKeyLabel(scanCode: number, type: KeystrokeType = KeystrokeType.basic): string {
  const labels = scanCodeToText(scanCode, type);
  if (labels.length > 1 && labels[1]) {
    // For single character keys, stack them vertically
    if (labels[0].length === 1 && labels[1].length === 1) {
      return `${labels[1]}\n${labels[0]}`;
    }
  }
  return labels[0] || '';
}