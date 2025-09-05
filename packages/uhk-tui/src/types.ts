export interface KeyAction {
  keyActionType: string;
  scancode?: number;
  modifierMask?: number;
  type?: string;
  secondaryRoleAction?: string;
  layer?: string;
  toggle?: boolean;
  keymapAbbreviation?: string;
  macroIndex?: number;
  mouseAction?: string;
  direction?: string;
  text?: string;
}

export interface Module {
  id: number;
  keyActions: (KeyAction | null)[];
}

export interface Layer {
  id: string;
  modules: Module[];
}

export interface Keymap {
  abbreviation: string;
  name: string;
  description?: string;
  isDefault: boolean;
  layers: Layer[];
}

export interface ModuleConfiguration {
  id: string;
  navigationModeBaseLayer?: string;
  navigationModeModLayer?: string;
  navigationModeFnLayer?: string;
  navigationModeMouseLayer?: string;
  speed?: number;
  baseSpeed?: number;
  xceleration?: number;
  scrollSpeedDivisor?: number;
  caretSpeedDivisor?: number;
  scrollAxisLock?: boolean;
  caretAxisLock?: boolean;
  axisLockFirstTickSkew?: number;
  axisLockSkew?: number;
  invertScrollDirectionX?: boolean;
  invertScrollDirectionY?: boolean;
}

export interface Macro {
  isLooped: boolean;
  isPrivate: boolean;
  name: string;
  macroActions: any[];
}

export interface UserConfiguration {
  userConfigMajorVersion: number;
  userConfigMinorVersion: number;
  userConfigPatchVersion: number;
  deviceName?: string;
  doubleTapSwitchLayerTimeout?: number;
  doubletapTimeout?: number;
  mouseScrollInitialSpeed?: number;
  keymaps: Keymap[];
  macros: Macro[];
  moduleConfigurations?: ModuleConfiguration[];
}

export type LayerId = 'base' | 'mod' | 'mouse' | 'fn' | 'fn2' | 'fn3' | 'fn4' | 'fn5';

// Key position mappings for UHK80
// The keyActions array uses a non-sequential mapping that groups keys differently
// Import the actual layout from the dedicated layout file
import { UHK80_VISUAL_LAYOUT } from './uhk80-layout.js';

export const UHK80_KEY_POSITIONS = UHK80_VISUAL_LAYOUT;

// Module key positions
export const MODULE_KEY_POSITIONS = {
  leftModule: {
    rows: 2,
    cols: 3,
    keys: [
      [0, 1, 2],    // Key cluster keys
      [3, 4, 5]     // Key cluster buttons
    ]
  },
  rightModule: {
    rows: 1,
    cols: 2,
    keys: [
      [0, 1]        // Touchpad left/right buttons
    ]
  }
};