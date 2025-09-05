import { describe, it, expect } from 'vitest';
import { SCANCODE_MAP } from '../helpers';

describe('Scancode Mapping', () => {
  describe('Alphabetic Keys', () => {
    it('should map lowercase letters correctly', () => {
      expect(SCANCODE_MAP[4]).toBe('a');
      expect(SCANCODE_MAP[5]).toBe('b');
      expect(SCANCODE_MAP[6]).toBe('c');
      expect(SCANCODE_MAP[29]).toBe('z');
    });

    it('should have continuous mapping for alphabet', () => {
      const alphabet = 'abcdefghijklmnopqrstuvwxyz';
      for (let i = 0; i < 26; i++) {
        const scancode = 4 + i;
        expect(SCANCODE_MAP[scancode]).toBe(alphabet[i]);
      }
    });
  });

  describe('Numeric Keys', () => {
    it('should map number keys correctly', () => {
      expect(SCANCODE_MAP[30]).toBe('1');
      expect(SCANCODE_MAP[31]).toBe('2');
      expect(SCANCODE_MAP[39]).toBe('0');
    });

    it('should have continuous mapping for numbers', () => {
      for (let i = 1; i <= 9; i++) {
        const scancode = 29 + i;
        expect(SCANCODE_MAP[scancode]).toBe(i.toString());
      }
      expect(SCANCODE_MAP[39]).toBe('0');
    });
  });

  describe('Special Keys', () => {
    const specialKeys = [
      { scancode: 40, expected: 'enter' },
      { scancode: 41, expected: 'escape' },
      { scancode: 42, expected: 'backspace' },
      { scancode: 43, expected: 'tab' },
      { scancode: 44, expected: 'space' },
    ];

    specialKeys.forEach(({ scancode, expected }) => {
      it(`should map scancode ${scancode} to ${expected}`, () => {
        expect(SCANCODE_MAP[scancode]).toBe(expected);
      });
    });
  });

  describe('Scancode to Action Mapping', () => {
    it('should provide valid scancode for basic keystrokes', () => {
      // Test that we can look up scancodes
      const testMappings = [
        { char: 'a', scancode: 4 },
        { char: 'z', scancode: 29 },
        { char: '1', scancode: 30 },
        { char: '0', scancode: 39 },
      ];

      testMappings.forEach(({ char, scancode }) => {
        expect(SCANCODE_MAP[scancode]).toBe(char);
      });
    });

    it('should handle undefined scancodes gracefully', () => {
      expect(SCANCODE_MAP[999]).toBeUndefined();
      expect(SCANCODE_MAP[-1]).toBeUndefined();
    });
  });

  describe('Reverse Mapping', () => {
    it('should be able to reverse lookup scancodes', () => {
      // Create reverse map
      const reverseMap: Record<string, number> = {};
      Object.entries(SCANCODE_MAP).forEach(([scancode, char]) => {
        reverseMap[char] = parseInt(scancode);
      });

      expect(reverseMap['a']).toBe(4);
      expect(reverseMap['enter']).toBe(40);
      expect(reverseMap['space']).toBe(44);
    });
  });
});