# UHK TUI Testing Framework

## Overview

The UHK TUI project uses Vitest as its testing framework, providing a modern, fast, and TypeScript-native testing experience. The tests are organized into unit and integration tests, with support for running legacy test scripts.

## Test Structure

```
tui/
├── test/
│   ├── helpers/          # Shared test utilities and fixtures
│   │   └── index.ts      # Common test helpers
│   ├── unit/            # Unit tests
│   │   ├── layout.test.ts
│   │   ├── dynamic-keys.test.ts
│   │   └── scancode-mapping.test.ts
│   ├── integration/     # Integration tests
│   │   └── visual-layout.test.ts
│   └── fixtures/        # Test data and mock configurations
├── vitest.config.ts     # Vitest configuration
```

## Running Tests

### All Tests
```bash
npm test              # Run tests in watch mode
npm run test:run     # Run tests once and exit
npm run test:all     # Build and run all tests
```

### Specific Test Suites
```bash
npm run test:unit         # Run only unit tests
npm run test:integration  # Run only integration tests
```

### Test Development
```bash
npm run test:watch       # Watch mode for TDD
npm run test:ui         # Open Vitest UI in browser
npm run test:coverage   # Generate coverage report
```


## Writing Tests

### Basic Test Structure
```typescript
import { describe, it, expect, beforeAll } from 'vitest';
import { loadTestConfig } from '../helpers';

describe('Feature Name', () => {
  let config: any;
  
  beforeAll(() => {
    config = loadTestConfig();
  });
  
  it('should do something', () => {
    expect(something).toBe(expected);
  });
});
```

### Available Test Helpers

The `test/helpers/index.ts` module provides common utilities:

- `loadTestConfig()` - Load test configuration file
- `getLayerKeyActions()` - Get key actions for a specific layer
- `getKeyWidth()` - Calculate key width for visual rendering
- `KEY_LABELS` - Standard key labels for testing
- `TEST_KEY_POSITIONS` - Common test key positions
- `SCANCODE_MAP` - USB HID scancode mappings

### Test Categories

#### Unit Tests
Focus on individual functions and components:
- Layout calculations
- Key mapping logic
- Scancode conversions
- Configuration parsing

#### Integration Tests
Test component interactions:
- Visual layout rendering
- Full keyboard configuration
- Layer switching behavior
- Module interactions

## Coverage

Generate and view test coverage:
```bash
npm run test:coverage
```

Coverage reports are generated in:
- Terminal output (text summary)
- `coverage/` directory (HTML report)
- Open `coverage/index.html` in a browser for detailed coverage

## CI/CD Integration

The test suite can be integrated into CI/CD pipelines:

```yaml
# Example GitHub Actions workflow
- name: Install dependencies
  run: cd tui && npm ci

- name: Build
  run: cd tui && npm run build

- name: Run tests
  run: cd tui && npm run test:run

- name: Generate coverage
  run: cd tui && npm run test:coverage
```

## Debugging Tests

### VS Code Integration
Add to `.vscode/launch.json`:
```json
{
  "type": "node",
  "request": "launch",
  "name": "Debug Vitest Tests",
  "runtimeExecutable": "npm",
  "runtimeArgs": ["run", "test:run"],
  "cwd": "${workspaceFolder}/tui",
  "console": "integratedTerminal"
}
```

### Interactive Debugging
```bash
# Run specific test file
npx vitest test/unit/layout.test.ts

# Run tests matching pattern
npx vitest -t "should map lowercase"

# Run with verbose output
npx vitest --reporter=verbose
```

## Best Practices

1. **Test Organization**
   - Keep unit tests focused and isolated
   - Use descriptive test names
   - Group related tests with `describe` blocks

2. **Test Data**
   - Use the helpers module for common test data
   - Store large fixtures in `test/fixtures/`
   - Mock external dependencies when appropriate

3. **Assertions**
   - Use specific matchers (`toBe`, `toEqual`, `toContain`)
   - Test both positive and negative cases
   - Verify edge cases and error conditions

4. **Performance**
   - Keep tests fast and independent
   - Use `beforeAll` for expensive setup
   - Avoid unnecessary file I/O in unit tests

## Test Organization

All tests have been organized into proper test suites:
- Unit tests in `test/unit/` for isolated functionality
- Integration tests in `test/integration/` for component interactions
- Shared utilities in `test/helpers/` for common test code

## Troubleshooting

### Common Issues

**Build required before testing:**
```bash
npm run build  # Ensure TypeScript is compiled
```

**Missing dependencies:**
```bash
npm install    # Install all dependencies
```

**Configuration not found:**
Ensure the test configuration file exists at `../docs/user-config-80.json`

**Import errors:**
Check that the build output exists in `dist/` directory

## Contributing

When adding new tests:
1. Follow the existing structure and naming conventions
2. Add appropriate test helpers if needed
3. Update this documentation
4. Ensure all tests pass before committing
5. Maintain or improve code coverage