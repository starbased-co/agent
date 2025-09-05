#!/usr/bin/env node
import Pastel from 'pastel';

const app = new Pastel({
  importMeta: import.meta,
  name: 'uhk-tui',
  version: '1.0.0',
  description: 'UHK80 Keymap Visualizer TUI'
});

await app.run();