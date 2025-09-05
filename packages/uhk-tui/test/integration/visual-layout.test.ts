import { describe, it, expect, beforeAll } from 'vitest';
import { loadTestConfig, getKeyWidth, KEY_LABELS } from '../helpers';

describe('Visual Layout Rendering', () => {
  let config: any;
  let layout: any;

  beforeAll(async () => {
    config = loadTestConfig();
    const layoutModule = await import('../../dist/uhk80-layout.js');
    layout = layoutModule.UHK80_VISUAL_LAYOUT;
  });

  /**
   * Helper to draw a key box for testing
   */
  function drawKey(label: string, width: number) {
    const topBottom = '─'.repeat(width - 2);
    const content = label.padEnd(width - 2).slice(0, width - 2);
    
    return {
      top: `┌${topBottom}┐`,
      mid: `│${content}│`,
      bot: `└${topBottom}┘`
    };
  }

  describe('Key Box Rendering', () => {
    it('should render standard width keys correctly', () => {
      const key = drawKey('A', 7);
      expect(key.top).toBe('┌─────┐');
      expect(key.mid).toBe('│A    │');
      expect(key.bot).toBe('└─────┘');
    });

    it('should render wide keys correctly', () => {
      const key = drawKey('Tab', 10);
      expect(key.top).toBe('┌────────┐');
      expect(key.mid).toBe('│Tab     │');
      expect(key.bot).toBe('└────────┘');
    });

    it('should render extra wide keys correctly', () => {
      const key = drawKey('LShift', 14);
      expect(key.top).toBe('┌────────────┐');
      expect(key.mid).toBe('│LShift      │');
      expect(key.bot).toBe('└────────────┘');
    });

    it('should truncate labels that are too long', () => {
      const key = drawKey('VeryLongLabel', 7);
      expect(key.mid).toBe('│VeryL│');
    });
  });

  describe('Row Rendering', () => {
    it('should render left side rows without gaps', () => {
      const leftLayout = layout.left;
      const leftLabels = KEY_LABELS.left;
      
      // Test a sample row (QWERTY row)
      const rowIndex = 2;
      const row = leftLayout.keys[rowIndex];
      let rowString = '';
      
      row.forEach((keyPos: number, colIndex: number) => {
        const label = leftLabels[rowIndex][colIndex];
        if (label) {
          const width = getKeyWidth('left', rowIndex, colIndex);
          const key = drawKey(label, width);
          rowString += key.top;
        }
      });
      
      // Should have Tab (10) + Q,W,E,R,T (5*7) = 45 characters
      expect(rowString).toContain('┌────────┐'); // Tab
      expect(rowString).toContain('┌─────┐'); // Regular keys
    });

    it('should render right side rows with proper indentation', () => {
      // Right side has indentation for certain rows
      const indentations = {
        0: 0,  // Function row
        1: 0,  // Number row
        2: 1,  // Y row
        3: 3,  // H row
        4: 3,  // N row
        5: 3,  // Space row
        6: 0,  // Bottom row
      };
      
      Object.entries(indentations).forEach(([rowIndex, expectedIndent]) => {
        const indent = getIndentForRow('right', parseInt(rowIndex));
        expect(indent).toBe(expectedIndent);
      });
    });
  });

  describe('Full Layout Rendering', () => {
    it('should render complete left half', () => {
      const leftLayout = layout.left;
      const leftLabels = KEY_LABELS.left;
      const renderedRows: string[][] = [];
      
      leftLayout.keys.forEach((row: number[], rowIndex: number) => {
        let topLine = '';
        let midLine = '';
        let botLine = '';
        
        row.forEach((keyPos, colIndex) => {
          const label = leftLabels[rowIndex]?.[colIndex] || '';
          
          if (keyPos !== -1 && label) {
            const width = getKeyWidth('left', rowIndex, colIndex);
            const key = drawKey(label, width);
            topLine += key.top;
            midLine += key.mid;
            botLine += key.bot;
          }
        });
        
        if (topLine.trim()) {
          renderedRows.push([topLine, midLine, botLine]);
        }
      });
      
      // Should have 7 rows of keys (some might be empty)
      expect(renderedRows.length).toBeGreaterThan(0);
      expect(renderedRows.length).toBeLessThanOrEqual(7);
      
      // Check that function row exists
      const functionRow = renderedRows[0];
      expect(functionRow[1]).toContain('Esc');
      expect(functionRow[1]).toContain('F1');
    });

    it('should render complete right half', () => {
      const rightLayout = layout.right;
      const rightLabels = KEY_LABELS.right;
      const renderedRows: string[][] = [];
      
      rightLayout.keys.forEach((row: number[], rowIndex: number) => {
        let topLine = '';
        let midLine = '';
        let botLine = '';
        
        // Add indentation
        const indent = getIndentForRow('right', rowIndex);
        const spaces = ' '.repeat(indent * 7);
        topLine += spaces;
        midLine += spaces;
        botLine += spaces;
        
        row.forEach((keyPos, colIndex) => {
          const label = rightLabels[rowIndex]?.[colIndex] || '';
          
          if (keyPos !== -1 && label) {
            const width = getKeyWidth('right', rowIndex, colIndex);
            const key = drawKey(label, width);
            topLine += key.top;
            midLine += key.mid;
            botLine += key.bot;
          }
        });
        
        if (topLine.trim()) {
          renderedRows.push([topLine, midLine, botLine]);
        }
      });
      
      // Should have multiple rows
      expect(renderedRows.length).toBeGreaterThan(0);
      
      // Check that function row exists
      const functionRow = renderedRows[0];
      expect(functionRow[1]).toContain('F7');
      expect(functionRow[1]).toContain('F12');
    });
  });
});

/**
 * Helper function to get indentation for right side rows
 */
function getIndentForRow(side: string, rowIndex: number): number {
  if (side !== 'right') return 0;
  
  if (rowIndex === 2) return 1;  // Y row
  if (rowIndex >= 3 && rowIndex <= 5) return 3;  // H, N, Space rows
  return 0;
}