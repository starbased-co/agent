// Wrapper to use the Agent's mapper service in our TUI
// Since we can't use Angular services directly, we extract the mapper logic

import { KeystrokeType } from '../uhk-common/index.js';

// Extracted scancode mappings from mapper.service.ts
class MapperService {
  private basicScanCodeTextMap: Map<number, string[]> = new Map();
  private mediaScanCodeTextMap: Map<number, string[]> = new Map();
  private systemScanCodeTextMap: Map<number, string[]> = new Map();
  private osSpecificTexts: Map<string, string> = new Map();

  constructor() {
    this.initScanCodeTextMap();
    this.initOsSpecificText();
  }

  private initOsSpecificText(): void {
    this.osSpecificTexts = new Map<string, string>();
    this.osSpecificTexts.set('leftShift', 'Shift');
    this.osSpecificTexts.set('leftCtrl', 'Ctrl');
    this.osSpecificTexts.set('leftAlt', 'Alt');
    this.osSpecificTexts.set('leftGui', 'Super');
    this.osSpecificTexts.set('rightShift', 'Shift');
    this.osSpecificTexts.set('rightCtrl', 'Ctrl');
    this.osSpecificTexts.set('rightAlt', 'Alt');
    this.osSpecificTexts.set('rightGui', 'Super');
    this.osSpecificTexts.set('Enter', 'Enter');
  }

  private initScanCodeTextMap(): void {
    this.basicScanCodeTextMap = new Map<number, string[]>();
    this.basicScanCodeTextMap.set(4, ['A']);
    this.basicScanCodeTextMap.set(5, ['B']);
    this.basicScanCodeTextMap.set(6, ['C']);
    this.basicScanCodeTextMap.set(7, ['D']);
    this.basicScanCodeTextMap.set(8, ['E']);
    this.basicScanCodeTextMap.set(9, ['F']);
    this.basicScanCodeTextMap.set(10, ['G']);
    this.basicScanCodeTextMap.set(11, ['H']);
    this.basicScanCodeTextMap.set(12, ['I']);
    this.basicScanCodeTextMap.set(13, ['J']);
    this.basicScanCodeTextMap.set(14, ['K']);
    this.basicScanCodeTextMap.set(15, ['L']);
    this.basicScanCodeTextMap.set(16, ['M']);
    this.basicScanCodeTextMap.set(17, ['N']);
    this.basicScanCodeTextMap.set(18, ['O']);
    this.basicScanCodeTextMap.set(19, ['P']);
    this.basicScanCodeTextMap.set(20, ['Q']);
    this.basicScanCodeTextMap.set(21, ['R']);
    this.basicScanCodeTextMap.set(22, ['S']);
    this.basicScanCodeTextMap.set(23, ['T']);
    this.basicScanCodeTextMap.set(24, ['U']);
    this.basicScanCodeTextMap.set(25, ['V']);
    this.basicScanCodeTextMap.set(26, ['W']);
    this.basicScanCodeTextMap.set(27, ['X']);
    this.basicScanCodeTextMap.set(28, ['Y']);
    this.basicScanCodeTextMap.set(29, ['Z']);
    this.basicScanCodeTextMap.set(30, ['1', '!']);
    this.basicScanCodeTextMap.set(31, ['2', '@']);
    this.basicScanCodeTextMap.set(32, ['3', '#']);
    this.basicScanCodeTextMap.set(33, ['4', '$']);
    this.basicScanCodeTextMap.set(34, ['5', '%']);
    this.basicScanCodeTextMap.set(35, ['6', '^']);
    this.basicScanCodeTextMap.set(36, ['7', '&']);
    this.basicScanCodeTextMap.set(37, ['8', '*']);
    this.basicScanCodeTextMap.set(38, ['9', '(']);
    this.basicScanCodeTextMap.set(39, ['0', ')']);
    this.basicScanCodeTextMap.set(40, ['Enter']);
    this.basicScanCodeTextMap.set(41, ['Esc']);
    this.basicScanCodeTextMap.set(42, ['Backspace']);
    this.basicScanCodeTextMap.set(43, ['Tab']);
    this.basicScanCodeTextMap.set(44, ['Space']);
    this.basicScanCodeTextMap.set(45, ['-', '_']);
    this.basicScanCodeTextMap.set(46, ['=', '+']);
    this.basicScanCodeTextMap.set(47, ['[', '{']);
    this.basicScanCodeTextMap.set(48, [']', '}']);
    this.basicScanCodeTextMap.set(49, ['\\', '|']);
    this.basicScanCodeTextMap.set(50, ['ISO key', '#']);
    this.basicScanCodeTextMap.set(51, [';', ':']);
    this.basicScanCodeTextMap.set(52, ["'", '"']);
    this.basicScanCodeTextMap.set(53, ['`', '~']);
    this.basicScanCodeTextMap.set(54, [',', '<']);
    this.basicScanCodeTextMap.set(55, ['.', '>']);
    this.basicScanCodeTextMap.set(56, ['/', '?']);
    this.basicScanCodeTextMap.set(57, ['Caps Lock']);
    this.basicScanCodeTextMap.set(58, ['F1']);
    this.basicScanCodeTextMap.set(59, ['F2']);
    this.basicScanCodeTextMap.set(60, ['F3']);
    this.basicScanCodeTextMap.set(61, ['F4']);
    this.basicScanCodeTextMap.set(62, ['F5']);
    this.basicScanCodeTextMap.set(63, ['F6']);
    this.basicScanCodeTextMap.set(64, ['F7']);
    this.basicScanCodeTextMap.set(65, ['F8']);
    this.basicScanCodeTextMap.set(66, ['F9']);
    this.basicScanCodeTextMap.set(67, ['F10']);
    this.basicScanCodeTextMap.set(68, ['F11']);
    this.basicScanCodeTextMap.set(69, ['F12']);
    this.basicScanCodeTextMap.set(70, ['PrtScn', 'SysRq']);
    this.basicScanCodeTextMap.set(71, ['ScrLk']);
    this.basicScanCodeTextMap.set(72, ['Pause']);
    this.basicScanCodeTextMap.set(73, ['Insert']);
    this.basicScanCodeTextMap.set(74, ['Home']);
    this.basicScanCodeTextMap.set(75, ['PgUp']);
    this.basicScanCodeTextMap.set(76, ['Del']);
    this.basicScanCodeTextMap.set(77, ['End']);
    this.basicScanCodeTextMap.set(78, ['PgDn']);
    this.basicScanCodeTextMap.set(79, ['→']);
    this.basicScanCodeTextMap.set(80, ['←']);
    this.basicScanCodeTextMap.set(81, ['↓']);
    this.basicScanCodeTextMap.set(82, ['↑']);
    // Additional scancodes
    this.basicScanCodeTextMap.set(83, ['Num Lock']);
    this.basicScanCodeTextMap.set(84, ['Num /']);
    this.basicScanCodeTextMap.set(85, ['Num *']);
    this.basicScanCodeTextMap.set(86, ['Num -']);
    this.basicScanCodeTextMap.set(87, ['Num +']);
    this.basicScanCodeTextMap.set(88, ['Num Enter']);
    this.basicScanCodeTextMap.set(89, ['Num 1']);
    this.basicScanCodeTextMap.set(90, ['Num 2']);
    this.basicScanCodeTextMap.set(91, ['Num 3']);
    this.basicScanCodeTextMap.set(92, ['Num 4']);
    this.basicScanCodeTextMap.set(93, ['Num 5']);
    this.basicScanCodeTextMap.set(94, ['Num 6']);
    this.basicScanCodeTextMap.set(95, ['Num 7']);
    this.basicScanCodeTextMap.set(96, ['Num 8']);
    this.basicScanCodeTextMap.set(97, ['Num 9']);
    this.basicScanCodeTextMap.set(98, ['Num 0']);
    this.basicScanCodeTextMap.set(99, ['Num .']);
    this.basicScanCodeTextMap.set(100, ['ISO \\']);
    // Modifier keys
    this.basicScanCodeTextMap.set(224, ['Ctrl']);
    this.basicScanCodeTextMap.set(225, ['Shift']);
    this.basicScanCodeTextMap.set(226, ['Alt']);
    this.basicScanCodeTextMap.set(227, ['Super']);
    this.basicScanCodeTextMap.set(228, ['Ctrl']);
    this.basicScanCodeTextMap.set(229, ['Shift']);
    this.basicScanCodeTextMap.set(230, ['Alt']);
    this.basicScanCodeTextMap.set(231, ['Super']);

    this.mediaScanCodeTextMap = new Map<number, string[]>();
    this.mediaScanCodeTextMap.set(176, ['Play']);
    this.mediaScanCodeTextMap.set(177, ['Pause']);
    this.mediaScanCodeTextMap.set(181, ['Next']);
    this.mediaScanCodeTextMap.set(182, ['Prev']);
    this.mediaScanCodeTextMap.set(205, ['Play/Pause']);
    this.mediaScanCodeTextMap.set(226, ['Mute']);
    this.mediaScanCodeTextMap.set(233, ['Vol+']);
    this.mediaScanCodeTextMap.set(234, ['Vol-']);

    this.systemScanCodeTextMap = new Map<number, string[]>();
    this.systemScanCodeTextMap.set(129, ['Power']);
    this.systemScanCodeTextMap.set(130, ['Sleep']);
    this.systemScanCodeTextMap.set(131, ['Wake']);
  }

  public scanCodeToText(scanCode: number, type: KeystrokeType = KeystrokeType.basic): string[] {
    let map: Map<number, string[]>;
    let prefix: string;

    switch (type) {
      case KeystrokeType.shortMedia:
      case KeystrokeType.longMedia:
        map = this.mediaScanCodeTextMap;
        prefix = 'M';
        break;
      case KeystrokeType.system:
        map = this.systemScanCodeTextMap;
        prefix = 'S';
        break;
      default:
        map = this.basicScanCodeTextMap;
        prefix = '';
        break;
    }

    return map.get(scanCode) || [prefix ? `${prefix}${scanCode}` : `${scanCode}`];
  }

  public getOsSpecificText(key: string): string {
    return this.osSpecificTexts.get(key) || key;
  }
}

// Create singleton instance
const mapperService = new MapperService();

export function scanCodeToText(scanCode: number, type: KeystrokeType = KeystrokeType.basic): string[] {
  return mapperService.scanCodeToText(scanCode, type);
}

export function getPrimaryKeyLabel(scanCode: number, type: KeystrokeType = KeystrokeType.basic): string {
  const labels = scanCodeToText(scanCode, type);
  return labels[0] || '';
}

export function getFullKeyLabel(scanCode: number, type: KeystrokeType = KeystrokeType.basic): string {
  const labels = scanCodeToText(scanCode, type);
  if (labels.length > 1 && labels[1]) {
    // Stack shift and normal characters vertically
    return `${labels[1]}\n${labels[0]}`;
  }
  return labels[0] || '';
}