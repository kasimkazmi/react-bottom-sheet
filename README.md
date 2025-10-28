# React Bottom Sheet

A performant, accessible, feature-rich bottom sheet component for React web applications built with modern technologies and best practices.

## Features

- 🚀 **High Performance** - Built with Framer Motion and optimized for smooth animations
- 📱 **Mobile-First** - Designed with mobile interactions in mind
- 🎯 **Accessible** - Full keyboard navigation and screen reader support
- 🔧 **Flexible** - Support for multiple directions, snap points, and customization
- 🧪 **Well Tested** - Comprehensive test coverage with Vitest, Testing Library, and Playwright
- 📦 **Modern Build** - TypeScript, modern bundling with tsup, and tree-shaking support
- 🏗️ **Monorepo** - Organized with Turborepo and pnpm workspaces

## Installation

```bash
pnpm add @react-bottom-sheet/core
```

## Quick Start

```tsx
import { Sheet } from '@react-bottom-sheet/core';

function App() {
  return (
    <Sheet.Root>
      <Sheet.Trigger>Open Sheet</Sheet.Trigger>
      <Sheet.Content>
        <div className="p-6">
          <h2>Sheet Content</h2>
          <p>Your content goes here</p>
        </div>
      </Sheet.Content>
      <Sheet.Overlay />
    </Sheet.Root>
  );
}
```

## API Reference

### Sheet.Root

The root component that manages the sheet state and configuration.

```tsx
<Sheet.Root
  open={boolean}
  onOpenChange={(open) => void}
  defaultOpen={boolean}
  direction="bottom" | "top" | "left" | "right"
  snapPoints={number[]}
  dismissible={boolean}
  modal={boolean}
>
  {children}
</Sheet.Root>
```

**Props:**
- `open` - Controlled open state
- `onOpenChange` - Callback when open state changes
- `defaultOpen` - Default open state (uncontrolled)
- `direction` - Direction the sheet slides from (default: "bottom")
- `snapPoints` - Array of snap points as percentages (0-1)
- `dismissible` - Whether the sheet can be dismissed by dragging/clicking overlay
- `modal` - Whether the sheet behaves as a modal

### Sheet.Content

The main content container that users interact with.

```tsx
<Sheet.Content className="custom-class">
  {children}
</Sheet.Content>
```

### Sheet.Overlay

The backdrop overlay that appears behind the sheet.

```tsx
<Sheet.Overlay className="bg-black/50" />
```

### Sheet.Trigger

A trigger element that opens the sheet when clicked.

```tsx
<Sheet.Trigger asChild>
  <button>Open Sheet</button>
</Sheet.Trigger>
```

### Sheet.Portal

Portal component for rendering the sheet outside the normal DOM hierarchy.

```tsx
<Sheet.Portal>
  <Sheet.Content>{children}</Sheet.Content>
  <Sheet.Overlay />
</Sheet.Portal>
```

## Advanced Usage

### Snap Points

```tsx
<Sheet.Root snapPoints={[0.3, 0.6, 0.9]}>
  <Sheet.Trigger>Open with Snap Points</Sheet.Trigger>
  <Sheet.Content>
    <div className="p-6">
      <button onClick={() => actions.snapTo(0.3)}>
        Snap to 30%
      </button>
      <button onClick={() => actions.snapTo(0.6)}>
        Snap to 60%
      </button>
      <button onClick={() => actions.snapTo(0.9)}>
        Snap to 90%
      </button>
    </div>
  </Sheet.Content>
</Sheet.Root>
```

### Non-dismissible Sheet

```tsx
<Sheet.Root dismissible={false}>
  <Sheet.Trigger>Open Non-dismissible</Sheet.Trigger>
  <Sheet.Content>
    <div className="p-6">
      <p>This sheet cannot be dismissed by dragging or clicking overlay.</p>
      <button onClick={() => actions.close()}>
        Close Sheet
      </button>
    </div>
  </Sheet.Content>
</Sheet.Root>
```

### Different Directions

```tsx
// Top sheet
<Sheet.Root direction="top">
  <Sheet.Content>Slides from top</Sheet.Content>
</Sheet.Root>

// Left sheet
<Sheet.Root direction="left">
  <Sheet.Content>Slides from left</Sheet.Content>
</Sheet.Root>

// Right sheet
<Sheet.Root direction="right">
  <Sheet.Content>Slides from right</Sheet.Content>
</Sheet.Root>
```

## Development

This project uses a monorepo structure with Turborepo and pnpm workspaces.

### Prerequisites

- Node.js 18+
- pnpm 8+

### Setup

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run development server
pnpm dev

# Run tests
pnpm test

# Run E2E tests
pnpm test:e2e
```

### Project Structure

```
├── packages/
│   └── core/                 # Main package
│       ├── src/
│       │   ├── components/    # React components
│       │   ├── hooks/        # Custom hooks
│       │   ├── state/        # State management
│       │   ├── platform/     # Platform adapters
│       │   ├── types/        # TypeScript types
│       │   └── test/         # Unit tests
│       └── dist/             # Built files
├── apps/
│   └── playground/           # Development playground
├── tests/
│   └── e2e/                  # E2E tests
└── docs/                     # Documentation
```

### Testing

The project includes comprehensive testing:

- **Unit Tests** - Vitest with Testing Library
- **Component Tests** - React component testing
- **E2E Tests** - Playwright for browser testing
- **Coverage** - Code coverage reporting

```bash
# Run unit tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with UI
pnpm test:ui

# Run tests with coverage
pnpm test:coverage

# Run E2E tests
pnpm test:e2e

# Run E2E tests with UI
pnpm test:e2e:ui
```

### Building

```bash
# Build all packages
pnpm build

# Build specific package
pnpm build --filter=@react-bottom-sheet/core
```

### Linting

```bash
# Lint all packages
pnpm lint

# Lint specific package
pnpm lint --filter=@react-bottom-sheet/core
```

## Architecture

### State Management

The sheet uses a reducer-based state machine for predictable state transitions:

- `closed` - Sheet is not visible
- `opening` - Sheet is animating in
- `open` - Sheet is visible and interactive
- `dragging` - User is dragging the sheet
- `snapping` - Sheet is animating to a snap point
- `closing` - Sheet is animating out

### Platform Adapters

The library includes platform-specific optimizations:

- **iOS** - Native-like spring animations and momentum scrolling
- **Android** - Material Design motion principles
- **Desktop** - Mouse and keyboard interactions

### Gesture Handling

Built on `@use-gesture/react` for smooth drag interactions with:

- Velocity-based snapping
- Momentum scrolling
- Touch-friendly interactions
- Accessibility support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Support

- 📖 [Documentation](https://react-bottom-sheet.dev)
- 🐛 [Issues](https://github.com/your-username/react-bottom-sheet/issues)
- 💬 [Discussions](https://github.com/your-username/react-bottom-sheet/discussions)
