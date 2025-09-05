// UHK80 key layout mapping
// This maps the visual keyboard position to the index in the keyActions array
// Based on the actual UHK80 configuration structure

export const UHK80_KEYMAP_INDICES = {
  // The keyActions array has a specific ordering that doesn't match visual layout
  // This mapping translates visual positions to keyActions indices
  
  left: {
    // Left half keys - visual position to keyActions index
    // Row 0 (Function row) - not in main keyActions, handled separately
    // Row 1 (Number row)
    '`': -1,  // Not mapped in this config
    '1': -1,
    '2': -1,
    '3': -1,
    '4': -1,
    '5': -1,
    '6': -1,
    
    // Row 2 (QWERTY row)
    'Tab': -1,
    'Q': -1,
    'W': -1,
    'E': 17,
    'R': -1,
    'T': -1,
    
    // Row 3 (Home row)
    'CapsLock': -1,
    'A': -1,
    'S': -1,
    'D': -1,
    'F': -1,
    'G': -1,
    
    // Row 4 (Bottom row)
    'LShift': 27,
    'ISO': -1,
    'Z': -1,
    'X': -1,
    'C': -1,
    'V': -1,
    'B': -1,
    
    // Row 5 (Modifier row)
    'LCtrl': 30,
    'LSuper': 31,
    'LAlt': 32,
    'LFn': 33,
    'Mod': 34,
  },
  
  right: {
    // Right half keys - visual position to keyActions index
    // Row 1 (Number row)
    '7': 0,
    '8': 1,
    '9': 2,
    '0': 3,
    '-': 4,
    '=': 5,
    'Backspace': 6,
    
    // Row 2 (QWERTY row)  
    'Y': 10,
    'U': 9,
    'I': 18,
    'O': 19,
    'P': -1,
    '[': 12,
    ']': 13,
    '\\': 14,
    
    // Row 3 (Home row)
    'H': 15,
    'J': 7,
    'K': 22,
    'L': 8,
    ';': 11,
    "'": 20,
    'Enter': 21,
    
    // Row 4 (Bottom row)
    'N': 16,
    'M': 23,
    ',': 24,
    '.': 25,
    '/': 26,
    'RShift': 27,
    
    // Row 5 (Space/Modifier row)
    'Space': 28,
    'Fn': 29,
    'RAlt': -1,
    'RSuper': -1,
    'RCtrl': -1,
    
    // Function row (F7-F12, etc.) - indices 35-45
    'F7': 35,
    'F8': 36,
    'F9': 37,
    'F10': 38,
    'F11': 39,
    'F12': 40,
    'Print': 41,
    'ScrollLock': 42,
    'Pause': 43,
    
    // Navigation cluster - indices 44-49
    'Insert': 44,
    'Delete': 45,
    'Home': 46,
    'PageUp': 47,
    'End': 48,
    'PageDown': 49,
    
    // Arrow keys - indices 50-55
    'Left': 53,
    'Up': 51,
    'Right': 55,
    'Down': 54,
    'DoubleLeft': 50,  // Extra left arrow
    'DoubleUp': 52,    // Extra up arrow
  }
};

// Create a simplified position mapping for the visualization
export const UHK80_VISUAL_LAYOUT = {
  left: {
    rows: 7,
    cols: 7,
    keys: [
      // Row 0: Function row (ESC, F1-F6)
      [33, 34, 35, 36, 37, 38, 39],
      // Row 1: Number row (`, 1-6)
      [0, 1, 2, 3, 4, 5, 6],
      // Row 2: QWERTY row (Tab, Q, W, E, R, T)
      [7, 8, 9, 10, 11, 12, -1],
      // Row 3: Home row (Mouse, A, S, D, F, G)
      [13, 14, 15, 16, 17, 18, -1],
      // Row 4: Bottom row (LShift, Z, X, C, V, B) - removed ISO key
      [19, -1, 21, 22, 23, 24, 25],
      // Row 5: Modifier row (LCtrl, LSuper, LAlt, Fn, Mod)
      [26, 27, 28, 29, 30, -1, -1],
      // Row 6: Bottom modifier row (Fn2, Space)
      [-1, -1, -1, 31, 32, -1, -1]
    ]
  },
  right: {
    rows: 7,
    cols: 10,
    keys: [
      // Row 0: Function row (F7-F12, Print, ScrLk, Pause)
      [35, 36, 37, 38, 39, 40, 41, 42, 43, -1],
      // Row 1: Number row (7, 8, 9, 0, -, =, BkSp, Ins, Del)
      [0, 1, 2, 3, 4, 5, 6, 44, 45, -1],
      // Row 2: QWERTY row (Y, U, I, O, P, [, ], \, Home, PgUp)
      [7, 8, 9, 10, 11, 12, 13, 14, 46, 47],
      // Row 3: Home row (H, J, K, L, ;, ', Enter, End, PgDn)
      [15, 16, 17, 18, 19, 20, 21, 48, 49, -1],
      // Row 4: Bottom row (N, M, ,, ., /, RShift, ←←, Up, →→)
      [22, 23, 24, 25, 26, 27, 50, 51, 52, -1],
      // Row 5: Modifier row (Space, Fn, RAlt, RSuper, RCtrl, Left, Down, Right)
      [28, 29, 30, 31, 32, 53, 54, 55, -1, -1],
      // Row 6: Bottom modifier row (Mod, Fn2)
      [33, 34, -1, -1, -1, -1, -1, -1, -1, -1]
    ]
  }
};