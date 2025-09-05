import { getFullKeyLabel, getPrimaryKeyLabel } from './utils/mapper-wrapper.js';
import { KeystrokeType } from './uhk-common/index.js';

// Mouse action labels
export const MOUSE_ACTION_LABELS: Record<string, string> = {
  leftClick: 'L-Clk',
  rightClick: 'R-Clk',
  middleClick: 'M-Clk',
  scrollUp: 'Scr↑',
  scrollDown: 'Scr↓',
  scrollLeft: 'Scr←',
  scrollRight: 'Scr→',
  moveUp: 'Mv↑',
  moveDown: 'Mv↓',
  moveLeft: 'Mv←',
  moveRight: 'Mv→',
  accelerate: 'Spd+',
  decelerate: 'Spd-'
};

// Secondary role labels
export const SECONDARY_ROLE_LABELS: Record<string, string> = {
  fn: 'Fn',
  mod: 'Mod',
  mouse: 'Mouse',
  leftShift: 'Shift',
  rightShift: 'Shift',
  leftCtrl: 'Ctrl',
  rightCtrl: 'Ctrl',
  leftAlt: 'Alt',
  rightAlt: 'Alt',
  leftGui: 'Super',
  rightGui: 'Super'
};

// Layer switch labels
export const LAYER_LABELS: Record<string, string> = {
  base: 'Base',
  mod: 'Mod',
  mouse: 'Mouse',
  fn: 'Fn',
  fn2: 'Fn2',
  fn3: 'Fn3',
  fn4: 'Fn4',
  fn5: 'Fn5'
};

// Helper to format key label with modifiers
export function formatKeyLabel(action: any): string {
  if (!action) return '';
  
  switch (action.keyActionType) {
    case 'keystroke':
    case 'keystrokeWithModifiers': {
      // Handle modifier-only keys (no scancode, just modifierMask)
      if (action.modifierMask && !action.scancode) {
        // These are modifier keys themselves
        if (action.modifierMask === 1) return 'Ctrl';
        if (action.modifierMask === 2) return 'Shift';
        if (action.modifierMask === 4) return 'Alt';
        if (action.modifierMask === 8) return 'Super';
        if (action.modifierMask === 16) return 'Ctrl';
        if (action.modifierMask === 32) return 'Shift';
        if (action.modifierMask === 64) return 'Alt';
        if (action.modifierMask === 128) return 'Super';
        return '⌨ Mod';
      }
      
      const type = action.type === 'media' ? KeystrokeType.shortMedia : 
                   action.type === 'system' ? KeystrokeType.system :
                   KeystrokeType.basic;
      
      // Handle scancode 100 specifically as Shift
      if (action.scancode === 100) {
        return 'Shift';
      }
      
      let label = getFullKeyLabel(action.scancode, type);
      
      if (action.modifierMask && action.scancode) {
        const modifiers: string[] = [];
        if (action.modifierMask & 1) modifiers.push('C');
        if (action.modifierMask & 2) modifiers.push('S');
        if (action.modifierMask & 4) modifiers.push('A');
        if (action.modifierMask & 8) modifiers.push('G');
        if (action.modifierMask & 16) modifiers.push('C');
        if (action.modifierMask & 32) modifiers.push('S');
        if (action.modifierMask & 64) modifiers.push('A');
        if (action.modifierMask & 128) modifiers.push('G');
        
        if (modifiers.length > 0) {
          const keyLabel = getPrimaryKeyLabel(action.scancode, type);
          // For arrow keys, show them with full names
          if (action.scancode >= 79 && action.scancode <= 82) {
            const arrowNames: Record<number, string> = {
              79: '→',
              80: '←',
              81: '↓',
              82: '↑'
            };
            return `${modifiers.join('')}${arrowNames[action.scancode]}`;
          }
          return `${modifiers.join('')}-${keyLabel}`;
        }
      }
      return label;
    }
    
    case 'dualRoleKeystroke': {
      const type = action.type === 'media' ? KeystrokeType.shortMedia : 
                   action.type === 'system' ? KeystrokeType.system :
                   KeystrokeType.basic;
      const primary = getPrimaryKeyLabel(action.scancode, type);
      const secondary = SECONDARY_ROLE_LABELS[action.secondaryRoleAction] || action.secondaryRoleAction;
      return `${primary}\n@ ${secondary}`;
    }
    
    case 'switchLayer': {
      const layerName = LAYER_LABELS[action.layer] || action.layer;
      // Use hold instead of toggle since switchLayerMode property exists
      const isToggle = action.toggle || action.switchLayerMode === 'toggle';
      if (isToggle) return `⇋ ${layerName}`;
      // For layer switches, just display the layer name
      return layerName;
    }
    
    case 'switchKeymap': {
      return `⌨ ${action.keymapAbbreviation || 'Keymap'}`;
    }
    
    case 'playMacro': {
      return `▶ Macro ${action.macroIndex}`;
    }
    
    case 'mouse': {
      return MOUSE_ACTION_LABELS[action.mouseAction] || `Mouse ${action.mouseAction}`;
    }
    
    case 'none':
      return '';
      
    case 'connectionSwitch': {
      const connId = action.connectionId;
      if (connId === 255) return '⇄ Last';
      if (connId === 254) return '⇄ Next';
      if (connId === 253) return '⇄ Prev';
      return `⇄ ${connId}`;
    }
    
    default:
      return `[${action.keyActionType}]`;
  }
}

// Media and special key symbols for better visualization
export const SPECIAL_SYMBOLS: Record<string, string> = {
  // Media
  play: '▶',
  pause: '⏸',
  stop: '⏹',
  previous: '⏮',
  next: '⏭',
  volumeUp: '🔊',
  volumeDown: '🔉',
  mute: '🔇',
  
  // Navigation
  up: '↑',
  down: '↓',
  left: '←',
  right: '→',
  upArrow: '⬆',
  downArrow: '⬇',
  leftArrow: '⬅',
  rightArrow: '➡',
  
  // Modifiers
  shift: '⇧',
  ctrl: '⌃',
  alt: '⌥',
  super: '⌘',
  
  // Other
  backspace: '⌫',
  delete: '⌦',
  escape: '⎋',
  tab: '⇥',
  enter: '⏎',
  space: '␣'
};