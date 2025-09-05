import { describe, it, expect, beforeAll } from 'vitest';
import { loadTestConfig, getKeyWidth, KEY_LABELS } from '../helpers';

describe('UHK80 Keyboard Layout', () => {
  let config: any;
  let layout: any;

  beforeAll(async () => {
    config = loadTestConfig();
    // Dynamically import the layout module
    const layoutModule = await import('../../dist/uhk80-layout.js');
    layout = layoutModule.UHK80_VISUAL_LAYOUT;
  });

  describe('Layout Structure', () => {
    it('should have both left and right sides', () => {
      expect(layout).toHaveProperty('left');
      expect(layout).toHaveProperty('right');
    });

    it('should have correct number of rows for left side', () => {
      expect(layout.left.keys).toHaveLength(7);
    });

    it('should have correct number of rows for right side', () => {
      expect(layout.right.keys).toHaveLength(7);
    });
  });

  describe('Key Width Calculations', () => {
    const testCases = [
      { side: 'left' as const, row: 2, col: 0, expected: 10, key: 'Tab' },
      { side: 'left' as const, row: 3, col: 0, expected: 11, key: 'Mouse' },
      { side: 'left' as const, row: 4, col: 0, expected: 14, key: 'LShift' },
      { side: 'left' as const, row: 5, col: 0, expected: 8, key: 'LCtrl' },
      { side: 'right' as const, row: 1, col: 6, expected: 11, key: 'Backspace' },
      { side: 'right' as const, row: 3, col: 6, expected: 11, key: 'Enter' },
      { side: 'right' as const, row: 4, col: 5, expected: 8, key: 'RShift' },
    ];

    testCases.forEach(({ side, row, col, expected, key }) => {
      it(`should calculate correct width for ${key} key on ${side} side`, () => {
        const width = getKeyWidth(side, row, col);
        expect(width).toBe(expected);
      });
    });
  });

  describe('Key Positions', () => {
    it('should have correct key positions for left side', () => {
      const leftKeys = layout.left.keys;
      
      // Check function row (visual positions for ESC, F1-F6)
      expect(leftKeys[0]).toContain(33); // First position in function row
      expect(leftKeys[0]).toContain(39); // Last position in function row
      
      // Check number row (visual positions for `, 1-6)
      expect(leftKeys[1]).toContain(0); // First position in number row
      expect(leftKeys[1]).toContain(6); // Last position in number row  
      
      // Check QWERTY row (visual positions for Tab, Q-T)
      expect(leftKeys[2]).toContain(7); // First position (Tab)
      expect(leftKeys[2]).toContain(12); // Last filled position (T)
    });

    it('should have correct key positions for right side', () => {
      const rightKeys = layout.right.keys;
      
      // Check function row (F7-F12 and special keys)  
      expect(rightKeys[0]).toContain(35); // F7 position (correct)
      expect(rightKeys[0]).toContain(40); // F12 position (correct)
      
      // Check number row (7-0, -, =, Backspace, Ins, Del)
      expect(rightKeys[1]).toContain(0); // 7 key position (correct)
      expect(rightKeys[1]).toContain(6); // Backspace position (correct)
      
      // Check home row (H, J, K, L, ;, ', Enter, End, PgDn)
      expect(rightKeys[3]).toContain(15); // H key position (correct)
      expect(rightKeys[3]).toContain(21); // Enter position (correct)
    });
  });

  describe('Key Labels', () => {
    it('should have correct labels for left side', () => {
      const leftLabels = KEY_LABELS.left;
      
      expect(leftLabels[0][0]).toBe('Esc');
      expect(leftLabels[1][1]).toBe('1');
      expect(leftLabels[2][1]).toBe('Q');
      expect(leftLabels[3][1]).toBe('A');
      expect(leftLabels[4][2]).toBe('Z');
    });

    it('should have correct labels for right side', () => {
      const rightLabels = KEY_LABELS.right;
      
      expect(rightLabels[0][0]).toBe('F7');
      expect(rightLabels[1][0]).toBe('7');
      expect(rightLabels[2][0]).toBe('Y');
      expect(rightLabels[3][0]).toBe('H');
      expect(rightLabels[4][0]).toBe('N');
    });
  });

  describe('Special Keys', () => {
    it('should have modifier keys in correct positions', () => {
      const leftLabels = KEY_LABELS.left;
      const rightLabels = KEY_LABELS.right;
      
      // Left modifiers
      expect(leftLabels[4][0]).toBe('LShift');
      expect(leftLabels[5][0]).toBe('LCtrl');
      expect(leftLabels[5][1]).toBe('LSuper');
      expect(leftLabels[5][2]).toBe('LAlt');
      
      // Right modifiers
      expect(rightLabels[4][5]).toBe('RShift');
      expect(rightLabels[5][2]).toBe('RAlt');
      expect(rightLabels[5][3]).toBe('RSuper');
      expect(rightLabels[5][4]).toBe('RCtrl');
    });

    it('should have function keys in correct positions', () => {
      const leftLabels = KEY_LABELS.left;
      const rightLabels = KEY_LABELS.right;
      
      // Left Fn keys
      expect(leftLabels[5][3]).toBe('Fn');
      expect(leftLabels[5][4]).toBe('Mod');
      expect(leftLabels[6][3]).toBe('Fn2');
      
      // Right Fn keys
      expect(rightLabels[5][1]).toBe('Fn');
      expect(rightLabels[6][0]).toBe('Mod');
      expect(rightLabels[6][1]).toBe('Fn2');
    });
  });
});