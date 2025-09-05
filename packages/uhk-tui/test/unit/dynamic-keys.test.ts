import { describe, it, expect, beforeAll } from 'vitest';
import { loadTestConfig, getBothModulesKeyActions, TEST_KEY_POSITIONS, MODIFIER_KEY_POSITIONS } from '../helpers';

describe('Dynamic Key Functionality', () => {
  let config: any;
  let keyActions: { right: any[], left: any[] };

  beforeAll(() => {
    config = loadTestConfig();
    keyActions = getBothModulesKeyActions(config);
  });

  describe('Configuration Loading', () => {
    it('should load configuration successfully', () => {
      expect(config).toBeDefined();
      expect(config.keymaps).toBeDefined();
      expect(config.keymaps.length).toBeGreaterThan(0);
    });

    it('should have valid keymap structure', () => {
      const firstKeymap = config.keymaps[0];
      expect(firstKeymap).toHaveProperty('name');
      expect(firstKeymap).toHaveProperty('abbreviation');
      expect(firstKeymap).toHaveProperty('layers');
      expect(firstKeymap.layers.length).toBeGreaterThan(0);
    });

    it('should have base layer with key actions for both modules', () => {
      expect(keyActions).toBeDefined();
      expect(keyActions.right).toBeDefined();
      expect(keyActions.left).toBeDefined();
      expect(Array.isArray(keyActions.right)).toBe(true);
      expect(Array.isArray(keyActions.left)).toBe(true);
      expect(keyActions.right.length).toBe(56); // Right module has 56 keys
      expect(keyActions.left.length).toBe(40);  // Left module has 40 keys
    });
  });

  describe('Key Mappings', () => {
    TEST_KEY_POSITIONS.forEach(({ pos, module, desc, expected, scancode }) => {
      it(`should have correct mapping for ${desc}`, () => {
        const moduleActions = module === 0 ? keyActions.right : keyActions.left;
        const action = moduleActions[pos];
        
        expect(action).toBeDefined();
        expect(action.keyActionType).toBe('keystroke');
        
        if (scancode !== undefined) {
          expect(action.scancode).toBe(scancode);
        }
      });
    });

    it('should have modifier keys properly configured', () => {
      // Check left modifier keys
      MODIFIER_KEY_POSITIONS.left.forEach(({ pos, desc, module }) => {
        const action = keyActions.left[pos];
        if (action) { // Some modifiers might not be simple keystrokes
          expect(['keystroke', 'dualRoleKeystroke', 'switchLayer'].includes(action.keyActionType)).toBe(true);
        }
      });
      
      // Check right modifier keys  
      MODIFIER_KEY_POSITIONS.right.forEach(({ pos, desc, module }) => {
        const action = keyActions.right[pos];
        expect(action).toBeDefined();
        // Right modifiers should be keystrokes with modifier masks
        expect(action.keyActionType).toBe('keystroke');
        expect(action.modifierMask).toBeDefined();
      });
    });
  });

  describe('Layer Actions', () => {
    it('should have layer switching keys configured', () => {
      // Check for layer switching keys in left module
      const leftLayerKey = keyActions.left[13]; // Mouse layer key position
      if (leftLayerKey && leftLayerKey.keyActionType === 'switchLayer') {
        expect(leftLayerKey).toHaveProperty('layer');
        expect(leftLayerKey.layer).toBe('mouse');
      }
      
      // Check for Fn/Mod keys which might be in different positions
      // These are typically found in the modifier row positions
      keyActions.left.forEach((action, index) => {
        if (action && action.keyActionType === 'switchLayer') {
          expect(action).toHaveProperty('layer');
          expect(['fn', 'mod', 'mouse', 'fn2'].includes(action.layer)).toBe(true);
        }
      });
    });
  });

  describe('Dual Role Keys', () => {
    it('should identify dual role keys', () => {
      const allActions = [...keyActions.right, ...keyActions.left];
      const dualRoleKeys = allActions.filter(action => 
        action && action.keyActionType === 'dualRoleKeystroke'
      );

      dualRoleKeys.forEach(action => {
        expect(action).toHaveProperty('scancode');
        expect(action).toHaveProperty('secondaryRoleAction');
      });
    });
  });

  describe('Special Actions', () => {
    it('should identify macro actions', () => {
      const allActions = [...keyActions.right, ...keyActions.left];
      const macroActions = allActions.filter(action => 
        action && action.keyActionType === 'playMacro'
      );

      macroActions.forEach(action => {
        expect(action).toHaveProperty('macroId');
      });
    });

    it('should identify mouse actions', () => {
      const allActions = [...keyActions.right, ...keyActions.left];
      const mouseActions = allActions.filter(action => 
        action && action.keyActionType === 'mouse'
      );

      mouseActions.forEach(action => {
        expect(action).toHaveProperty('mouseAction');
      });
    });

    it('should identify none actions (disabled keys)', () => {
      const allActions = [...keyActions.right, ...keyActions.left];
      const noneActions = allActions.filter(action => 
        action && action.keyActionType === 'none'
      );

      // Just verify structure, not necessarily that there are any
      noneActions.forEach(action => {
        expect(action.keyActionType).toBe('none');
      });
    });
  });
});