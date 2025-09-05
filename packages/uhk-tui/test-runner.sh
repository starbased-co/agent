#!/bin/bash
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}UHK TUI Test Runner${NC}"
echo "===================="
echo ""

# Function to print colored messages
print_status() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    print_warning "node_modules not found. Installing dependencies..."
    npm install
fi

# Check if dist directory exists
if [ ! -d "dist" ]; then
    print_warning "Build directory not found. Building project..."
    npm run build
fi

# Parse command line arguments
COMMAND=${1:-all}

case $COMMAND in
    setup)
        echo "Setting up test environment..."
        npm install
        npm run build
        print_status "Test environment ready"
        ;;
        
    unit)
        echo "Running unit tests..."
        npm run test:unit
        ;;
        
    integration)
        echo "Running integration tests..."
        npm run test:integration
        ;;
        
    coverage)
        echo "Running tests with coverage..."
        npm run test:coverage
        ;;
        
    watch)
        echo "Starting test watch mode..."
        npm run test:watch
        ;;
        
    ui)
        echo "Opening Vitest UI..."
        npm run test:ui
        ;;
        
    all)
        echo "Running all tests..."
        
        # Build first
        print_status "Building project..."
        npm run build
        
        # Run tests
        print_status "Running Vitest tests..."
        npm run test:run
        
        print_status "All tests completed!"
        ;;
        
    quick)
        echo "Running quick test suite (unit only)..."
        npm run test:unit
        ;;
        
    help)
        echo "Usage: ./test-runner.sh [command]"
        echo ""
        echo "Commands:"
        echo "  setup       - Install dependencies and build"
        echo "  all         - Run all tests (default)"
        echo "  unit        - Run unit tests only"
        echo "  integration - Run integration tests only"
        echo "  coverage    - Run tests with coverage report"
        echo "  watch       - Start test watch mode"
        echo "  ui          - Open Vitest UI in browser"
        echo "  quick       - Quick test run (unit only)"
        echo "  help        - Show this help message"
        ;;
        
    *)
        print_error "Unknown command: $COMMAND"
        echo "Run './test-runner.sh help' for usage information"
        exit 1
        ;;
esac