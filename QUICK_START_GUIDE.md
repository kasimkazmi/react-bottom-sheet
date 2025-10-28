# Quick Start Guide - Building an Improved Web Bottom Sheet

> Inspired by [React Native Bottom Sheet](https://gorhom.dev/react-native-bottom-sheet/) but for web applications

## 🎯 Project Goal

Build **"React Bottom Sheet"** - A performant, accessible, feature-rich bottom sheet component for React web applications that surpasses Vaul in maintainability, performance, and developer experience.

---

## Phase 1: Foundation (Week 1-2)

### Day 1-2: Project Setup

#### Initialize Monorepo

```bash
# Create project
mkdir react-bottom-sheet
cd react-bottom-sheet

# Initialize pnpm workspace
pnpm init
```

**pnpm-workspace.yaml**:
```yaml
packages:
  - 'packages/*'
  - 'apps/*'
```

**Project Structure**:
```
react-bottom-sheet/
├── packages/
│   ├── core/              # Main package
│   ├── snap-points/       # Optional: Snap points
│   ├── nested/            # Optional: Nested sheets
│   └── virtualization/    # Optional: Virtual scrolling
│
├── apps/
│   ├── docs/              # Documentation site (VitePress)
│   ├── examples/          # Example applications
│   └── playground/        # Development playground
│
├── .github/
│   └── workflows/         # CI/CD
│
├── package.json
├── turbo.json
└── tsconfig.base.json
```

#### Setup Core Package

```bash
cd packages/core
pnpm init

# Install dependencies
pnpm add react react-dom
pnpm add -D typescript @types/react @types/react-dom
pnpm add -D tsup vitest @testing-library/react
pnpm add -D @use-gesture/react framer-motion
```

**packages/core/package.json**:
```json
{
  "name": "@react-bottom-sheet/core",
  "version": "0.0.1",
  "description": "Performant bottom sheet for React web apps",
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.mjs",
      "require": "./dist/index.js",
      "types": "./dist/index.d.ts"
    },
    "./styles": "./dist/styles.css"
  },
  "files": ["dist"],
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "type-check": "tsc --noEmit"
  },
  "peerDependencies": {
    "react": "^18.0.0 || ^19.0.0",
    "react-dom": "^18.0.0 || ^19.0.0"
  },
  "dependencies": {
    "@use-gesture/react": "^10.3.0",
    "framer-motion": "^11.0.0"
  },
  "keywords": [
    "react",
    "bottom-sheet",
    "drawer",
    "modal",
    "dialog",
    "sheet",
    "accessible"
  ],
  "license": "MIT"
}
```

**packages/core/tsup.config.ts**:
```ts
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom'],
  esbuildOptions(options) {
    options.banner = {
      js: '"use client";',
    };
  },
});
```

**packages/core/tsconfig.json**:
```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist", "**/*.test.ts", "**/*.test.tsx"]
}
```

### Day 3-4: State Machine Setup

**packages/core/src/state/types.ts**:
```ts
export type SheetState = 
  | { status: 'closed' }
  | { status: 'opening'; progress: number }
  | { status: 'open'; snapPoint: number | null }
  | { status: 'dragging'; distance: number; velocity: number }
  | { status: 'snapping'; targetPoint: number; progress: number }
  | { status: 'closing'; progress: number };

export type SheetEvent =
  | { type: 'OPEN'; snapPoint?: number }
  | { type: 'CLOSE' }
  | { type: 'DRAG_START' }
  | { type: 'DRAG_UPDATE'; distance: number; velocity: number }
  | { type: 'DRAG_END'; velocity: number }
  | { type: 'SNAP_TO'; point: number }
  | { type: 'ANIMATION_COMPLETE' };

export interface SheetContext {
  snapPoints: number[];
  activeSnapPoint: number | null;
  dismissible: boolean;
  velocity: number;
  dragDistance: number;
}
```

**packages/core/src/state/reducer.ts**:
```ts
import { SheetState, SheetEvent, SheetContext } from './types';

export function sheetReducer(
  state: SheetState,
  event: SheetEvent,
  context: SheetContext
): SheetState {
  switch (event.type) {
    case 'OPEN':
      if (state.status === 'closed') {
        return { status: 'opening', progress: 0 };
      }
      return state;

    case 'DRAG_START':
      if (state.status === 'open') {
        return { 
          status: 'dragging', 
          distance: 0, 
          velocity: 0 
        };
      }
      return state;

    case 'DRAG_UPDATE':
      if (state.status === 'dragging') {
        return {
          status: 'dragging',
          distance: event.distance,
          velocity: event.velocity,
        };
      }
      return state;

    case 'DRAG_END':
      if (state.status === 'dragging') {
        // Determine next state based on velocity and distance
        const shouldClose = shouldDismiss(context, event.velocity);
        
        if (shouldClose && context.dismissible) {
          return { status: 'closing', progress: 0 };
        }
        
        const targetPoint = findTargetSnapPoint(context);
        if (targetPoint !== null) {
          return { 
            status: 'snapping', 
            targetPoint, 
            progress: 0 
          };
        }
        
        return { status: 'open', snapPoint: context.activeSnapPoint };
      }
      return state;

    case 'ANIMATION_COMPLETE':
      if (state.status === 'opening') {
        return { status: 'open', snapPoint: context.activeSnapPoint };
      }
      if (state.status === 'snapping') {
        return { status: 'open', snapPoint: state.targetPoint };
      }
      if (state.status === 'closing') {
        return { status: 'closed' };
      }
      return state;

    case 'CLOSE':
      if (state.status !== 'closed' && state.status !== 'closing') {
        return { status: 'closing', progress: 0 };
      }
      return state;

    default:
      return state;
  }
}

function shouldDismiss(
  context: SheetContext, 
  velocity: number
): boolean {
  const VELOCITY_THRESHOLD = 0.4;
  const DISTANCE_THRESHOLD = 0.25;
  
  if (Math.abs(velocity) > VELOCITY_THRESHOLD && velocity < 0) {
    return true;
  }
  
  if (Math.abs(context.dragDistance) > DISTANCE_THRESHOLD) {
    return true;
  }
  
  return false;
}

function findTargetSnapPoint(context: SheetContext): number | null {
  // Logic to find closest snap point
  return context.activeSnapPoint;
}
```

**packages/core/src/hooks/useSheetState.ts**:
```ts
import { useReducer, useCallback } from 'react';
import { sheetReducer } from '../state/reducer';
import { SheetState, SheetEvent, SheetContext } from '../state/types';

export function useSheetState(initialContext: Partial<SheetContext>) {
  const context: SheetContext = {
    snapPoints: initialContext.snapPoints ?? [],
    activeSnapPoint: initialContext.activeSnapPoint ?? null,
    dismissible: initialContext.dismissible ?? true,
    velocity: 0,
    dragDistance: 0,
  };

  const [state, dispatch] = useReducer(
    (state: SheetState, event: SheetEvent) => 
      sheetReducer(state, event, context),
    { status: 'closed' }
  );

  const open = useCallback((snapPoint?: number) => {
    dispatch({ type: 'OPEN', snapPoint });
  }, []);

  const close = useCallback(() => {
    dispatch({ type: 'CLOSE' });
  }, []);

  const startDrag = useCallback(() => {
    dispatch({ type: 'DRAG_START' });
  }, []);

  const updateDrag = useCallback((distance: number, velocity: number) => {
    dispatch({ type: 'DRAG_UPDATE', distance, velocity });
  }, []);

  const endDrag = useCallback((velocity: number) => {
    dispatch({ type: 'DRAG_END', velocity });
  }, []);

  return {
    state,
    actions: { open, close, startDrag, updateDrag, endDrag },
  };
}
```

### Day 5-7: Core Components

**packages/core/src/components/SheetContext.tsx**:
```tsx
import React, { createContext, useContext } from 'react';
import { SheetState } from '../state/types';

interface SheetContextValue {
  state: SheetState;
  actions: {
    open: (snapPoint?: number) => void;
    close: () => void;
    startDrag: () => void;
    updateDrag: (distance: number, velocity: number) => void;
    endDrag: (velocity: number) => void;
  };
  config: {
    direction: 'bottom' | 'top' | 'left' | 'right';
    snapPoints?: number[];
    dismissible: boolean;
    modal: boolean;
  };
  refs: {
    contentRef: React.RefObject<HTMLDivElement>;
    overlayRef: React.RefObject<HTMLDivElement>;
  };
}

const SheetContext = createContext<SheetContextValue | null>(null);

export function useSheetContext() {
  const context = useContext(SheetContext);
  if (!context) {
    throw new Error('useSheetContext must be used within Sheet.Root');
  }
  return context;
}

export { SheetContext };
```

**packages/core/src/components/SheetRoot.tsx**:
```tsx
'use client';

import React, { useRef } from 'react';
import { SheetContext } from './SheetContext';
import { useSheetState } from '../hooks/useSheetState';

export interface SheetRootProps {
  children: React.ReactNode;
  
  /** Control open state */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  defaultOpen?: boolean;
  
  /** Direction */
  direction?: 'bottom' | 'top' | 'left' | 'right';
  
  /** Snap points (percentage or px) */
  snapPoints?: (number | string)[];
  activeSnapPoint?: number | string;
  onSnapPointChange?: (point: number | string) => void;
  
  /** Behavior */
  dismissible?: boolean;
  modal?: boolean;
  closeThreshold?: number;
  
  /** Callbacks */
  onClose?: () => void;
  onOpen?: () => void;
  onDrag?: (distance: number, velocity: number) => void;
}

export function SheetRoot({
  children,
  open: controlledOpen,
  onOpenChange,
  defaultOpen = false,
  direction = 'bottom',
  snapPoints,
  activeSnapPoint,
  onSnapPointChange,
  dismissible = true,
  modal = true,
  onClose,
  onOpen,
  onDrag,
}: SheetRootProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const { state, actions } = useSheetState({
    snapPoints: snapPoints?.map(parseSnapPoint),
    activeSnapPoint: activeSnapPoint ? parseSnapPoint(activeSnapPoint) : null,
    dismissible,
  });

  const contextValue = {
    state,
    actions,
    config: {
      direction,
      snapPoints: snapPoints?.map(parseSnapPoint),
      dismissible,
      modal,
    },
    refs: {
      contentRef,
      overlayRef,
    },
  };

  return (
    <SheetContext.Provider value={contextValue}>
      {children}
    </SheetContext.Provider>
  );
}

function parseSnapPoint(point: number | string): number {
  if (typeof point === 'number') return point;
  if (point.endsWith('px')) return parseInt(point);
  return parseFloat(point);
}

SheetRoot.displayName = 'Sheet.Root';
```

**packages/core/src/components/SheetContent.tsx**:
```tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useDrag } from '@use-gesture/react';
import { useSheetContext } from './SheetContext';

export interface SheetContentProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function SheetContent({ 
  children, 
  className,
  style 
}: SheetContentProps) {
  const { state, actions, config, refs } = useSheetContext();
  
  const bind = useDrag(
    ({ movement: [, my], velocity: [, vy], last }) => {
      if (!last) {
        actions.updateDrag(my, vy);
      } else {
        actions.endDrag(vy);
      }
    },
    {
      axis: config.direction === 'bottom' || config.direction === 'top' 
        ? 'y' 
        : 'x',
      from: () => [0, 0],
      filterTaps: true,
      threshold: 10,
    }
  );

  const variants = {
    closed: {
      [config.direction === 'bottom' ? 'y' : 'x']: '100%',
    },
    open: {
      [config.direction === 'bottom' ? 'y' : 'x']: 0,
    },
  };

  const isOpen = state.status !== 'closed';

  return (
    <motion.div
      ref={refs.contentRef}
      {...bind()}
      className={className}
      style={{
        position: 'fixed',
        ...getPositionStyles(config.direction),
        touchAction: 'none',
        ...style,
      }}
      variants={variants}
      initial="closed"
      animate={isOpen ? 'open' : 'closed'}
      transition={{
        type: 'spring',
        damping: 30,
        stiffness: 300,
      }}
      data-sheet-content=""
      data-sheet-state={isOpen ? 'open' : 'closed'}
    >
      {children}
    </motion.div>
  );
}

function getPositionStyles(direction: string) {
  switch (direction) {
    case 'bottom':
      return { bottom: 0, left: 0, right: 0 };
    case 'top':
      return { top: 0, left: 0, right: 0 };
    case 'left':
      return { left: 0, top: 0, bottom: 0 };
    case 'right':
      return { right: 0, top: 0, bottom: 0 };
  }
}

SheetContent.displayName = 'Sheet.Content';
```

### Day 8-10: Platform Adapters

**packages/core/src/platform/types.ts**:
```ts
export interface IPlatformAdapter {
  name: string;
  preventScroll(): () => void;
  handleKeyboard(): () => void;
  fixPosition(): () => void;
  optimizePerformance(): void;
}

export type Platform = 'ios' | 'android' | 'desktop';
```

**packages/core/src/platform/ios-adapter.ts**:
```ts
import { IPlatformAdapter } from './types';

export class IOSAdapter implements IPlatformAdapter {
  name = 'ios';
  private scrollY = 0;

  preventScroll() {
    // Store scroll position
    this.scrollY = window.scrollY;
    
    // Set body to fixed position
    document.body.style.position = 'fixed';
    document.body.style.top = `-${this.scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';

    return () => {
      // Restore scroll position
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      window.scrollTo(0, this.scrollY);
    };
  }

  handleKeyboard() {
    let keyboardHeight = 0;

    const handleResize = () => {
      if (!window.visualViewport) return;
      
      const newKeyboardHeight = 
        window.innerHeight - window.visualViewport.height;
      
      if (Math.abs(newKeyboardHeight - keyboardHeight) > 100) {
        keyboardHeight = newKeyboardHeight;
        // Dispatch custom event
        window.dispatchEvent(
          new CustomEvent('sheet:keyboard-change', {
            detail: { height: keyboardHeight }
          })
        );
      }
    };

    window.visualViewport?.addEventListener('resize', handleResize);

    return () => {
      window.visualViewport?.removeEventListener('resize', handleResize);
    };
  }

  fixPosition() {
    // iOS-specific position fixes
    return () => {};
  }

  optimizePerformance() {
    // Add CSS optimizations
    document.documentElement.style.setProperty(
      '-webkit-overflow-scrolling',
      'touch'
    );
  }
}
```

**packages/core/src/platform/factory.ts**:
```ts
import { IPlatformAdapter, Platform } from './types';
import { IOSAdapter } from './ios-adapter';
import { AndroidAdapter } from './android-adapter';
import { DesktopAdapter } from './desktop-adapter';

export function createPlatformAdapter(): IPlatformAdapter {
  const platform = detectPlatform();
  
  switch (platform) {
    case 'ios':
      return new IOSAdapter();
    case 'android':
      return new AndroidAdapter();
    case 'desktop':
      return new DesktopAdapter();
  }
}

function detectPlatform(): Platform {
  if (typeof window === 'undefined') return 'desktop';
  
  const ua = window.navigator.userAgent;
  
  if (/iPhone|iPad|iPod/i.test(ua)) {
    return 'ios';
  }
  
  if (/Android/i.test(ua)) {
    return 'android';
  }
  
  return 'desktop';
}
```

### Day 11-14: Testing Setup

**packages/core/vitest.config.ts**:
```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/__tests__/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/__tests__/',
      ],
    },
  },
});
```

**packages/core/src/__tests__/Sheet.test.tsx**:
```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { Sheet } from '../components';

describe('Sheet', () => {
  it('should render trigger', () => {
    render(
      <Sheet.Root>
        <Sheet.Trigger>Open</Sheet.Trigger>
      </Sheet.Root>
    );
    
    expect(screen.getByText('Open')).toBeInTheDocument();
  });

  it('should open on trigger click', async () => {
    const user = userEvent.setup();
    
    render(
      <Sheet.Root>
        <Sheet.Trigger>Open</Sheet.Trigger>
        <Sheet.Portal>
          <Sheet.Content>
            <div data-testid="content">Content</div>
          </Sheet.Content>
        </Sheet.Portal>
      </Sheet.Root>
    );
    
    await user.click(screen.getByText('Open'));
    
    expect(screen.getByTestId('content')).toBeVisible();
  });

  it('should close on overlay click', async () => {
    const user = userEvent.setup();
    
    render(
      <Sheet.Root defaultOpen>
        <Sheet.Portal>
          <Sheet.Overlay data-testid="overlay" />
          <Sheet.Content>Content</Sheet.Content>
        </Sheet.Portal>
      </Sheet.Root>
    );
    
    await user.click(screen.getByTestId('overlay'));
    
    await waitFor(() => {
      expect(screen.queryByText('Content')).not.toBeInTheDocument();
    });
  });
});
```

---

## Phase 2: Core Features (Week 3-4)

### Week 3: Gesture System

#### Install and Configure @use-gesture

```bash
pnpm add @use-gesture/react
```

**src/hooks/useGesture.ts**:
```ts
import { useDrag } from '@use-gesture/react';
import { useCallback } from 'react';

export function useSheetGesture({
  onDragStart,
  onDragUpdate,
  onDragEnd,
  direction,
}: {
  onDragStart: () => void;
  onDragUpdate: (distance: number, velocity: number) => void;
  onDragEnd: (velocity: number) => void;
  direction: 'bottom' | 'top' | 'left' | 'right';
}) {
  const isVertical = direction === 'bottom' || direction === 'top';
  const multiplier = direction === 'bottom' || direction === 'right' ? 1 : -1;

  const bind = useDrag(
    ({ 
      first, 
      last, 
      movement, 
      velocity,
      direction: gestureDirection 
    }) => {
      if (first) {
        onDragStart();
        return;
      }

      const [mx, my] = movement;
      const [vx, vy] = velocity;
      
      const distance = (isVertical ? my : mx) * multiplier;
      const vel = (isVertical ? vy : vx) * multiplier;

      if (last) {
        onDragEnd(vel);
      } else {
        onDragUpdate(distance, vel);
      }
    },
    {
      axis: isVertical ? 'y' : 'x',
      filterTaps: true,
      threshold: 10,
      rubberband: true,
    }
  );

  return bind;
}
```

### Week 4: Snap Points

**src/hooks/useSnapPoints.ts**:
```ts
import { useMemo, useCallback } from 'react';

export function useSnapPoints({
  snapPoints,
  containerHeight,
  direction,
}: {
  snapPoints?: (number | string)[];
  containerHeight: number;
  direction: string;
}) {
  const offsets = useMemo(() => {
    if (!snapPoints) return [];
    
    return snapPoints.map(point => {
      // Convert percentage/px to actual offset
      if (typeof point === 'number') {
        return containerHeight * point;
      }
      if (point.endsWith('px')) {
        return parseInt(point);
      }
      return containerHeight * parseFloat(point);
    });
  }, [snapPoints, containerHeight]);

  const findClosestSnapPoint = useCallback((
    currentOffset: number,
    velocity: number
  ): number => {
    if (offsets.length === 0) return 0;

    // Velocity-based selection
    if (Math.abs(velocity) > 0.5) {
      const direction = velocity > 0 ? 1 : -1;
      const currentIndex = offsets.findIndex(
        offset => Math.abs(offset - currentOffset) < 50
      );
      
      const nextIndex = currentIndex + direction;
      if (nextIndex >= 0 && nextIndex < offsets.length) {
        return offsets[nextIndex];
      }
    }

    // Find closest
    return offsets.reduce((closest, offset) => {
      return Math.abs(offset - currentOffset) < 
             Math.abs(closest - currentOffset)
        ? offset
        : closest;
    });
  }, [offsets]);

  return {
    offsets,
    findClosestSnapPoint,
  };
}
```

---

## Phase 3: Advanced Features (Week 5-6)

### Nested Sheets

**src/components/SheetNested.tsx**:
```tsx
import { SheetRoot, SheetRootProps } from './SheetRoot';
import { useSheetContext } from './SheetContext';

export function SheetNested(props: SheetRootProps) {
  const parentSheet = useSheetContext();
  
  // Scale parent when child opens
  const handleOpenChange = (open: boolean) => {
    if (open) {
      // Scale parent down
      parentSheet.actions.scale(0.95);
    } else {
      // Restore parent
      parentSheet.actions.scale(1);
    }
    
    props.onOpenChange?.(open);
  };

  return <SheetRoot {...props} onOpenChange={handleOpenChange} nested />;
}
```

### Virtual Scrolling

```bash
pnpm add @tanstack/react-virtual
```

**src/components/SheetVirtualList.tsx**:
```tsx
import { useVirtualizer } from '@tanstack/react-virtual';
import { useRef } from 'react';

export function SheetVirtualList<T>({
  items,
  renderItem,
  estimateSize = 50,
}: {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  estimateSize?: number;
}) {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => estimateSize,
    overscan: 5,
  });

  return (
    <div
      ref={parentRef}
      style={{
        height: '100%',
        overflow: 'auto',
      }}
    >
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          position: 'relative',
        }}
      >
        {virtualizer.getVirtualItems().map(virtualItem => (
          <div
            key={virtualItem.key}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: `${virtualItem.size}px`,
              transform: `translateY(${virtualItem.start}px)`,
            }}
          >
            {renderItem(items[virtualItem.index], virtualItem.index)}
          </div>
        ))}
      </div>
    </div>
  );
}
```

---

## Phase 4: Documentation (Week 7-8)

### Setup VitePress

```bash
cd apps/docs
pnpm add -D vitepress vue
```

**apps/docs/.vitepress/config.ts**:
```ts
import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'React Bottom Sheet',
  description: 'Performant bottom sheet for React',
  
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'API', link: '/api/sheet-root' },
      { text: 'Examples', link: '/examples/basic' },
    ],
    
    sidebar: {
      '/guide/': [
        {
          text: 'Introduction',
          items: [
            { text: 'Getting Started', link: '/guide/getting-started' },
            { text: 'Installation', link: '/guide/installation' },
          ],
        },
        {
          text: 'Core Concepts',
          items: [
            { text: 'Basic Usage', link: '/guide/basic-usage' },
            { text: 'Snap Points', link: '/guide/snap-points' },
            { text: 'Nested Sheets', link: '/guide/nested' },
          ],
        },
      ],
      '/api/': [
        {
          text: 'Components',
          items: [
            { text: 'Sheet.Root', link: '/api/sheet-root' },
            { text: 'Sheet.Content', link: '/api/sheet-content' },
            { text: 'Sheet.Overlay', link: '/api/sheet-overlay' },
          ],
        },
      ],
    },
  },
});
```

---

## Phase 5: Launch (Week 9)

### Pre-Launch Checklist

- [ ] ✅ All tests passing (90%+ coverage)
- [ ] ✅ Documentation complete
- [ ] ✅ Examples working
- [ ] ✅ Bundle size < 15kb
- [ ] ✅ Accessibility audit passed
- [ ] ✅ Performance benchmarks meet targets
- [ ] ✅ README with badges and examples
- [ ] ✅ CHANGELOG.md
- [ ] ✅ LICENSE file
- [ ] ✅ GitHub repo setup
- [ ] ✅ NPM organization created

### Publish to NPM

```bash
# Bump version
pnpm changeset

# Build all packages
pnpm build

# Publish
pnpm changeset publish
```

### Marketing

1. **Blog Post**: Write comprehensive launch post
2. **Twitter/X**: Announcement thread with demos
3. **Reddit**: r/reactjs, r/webdev
4. **Dev.to**: Cross-post blog
5. **Product Hunt**: Launch page
6. **GitHub**: Create release with notes

---

## Quick Reference Commands

```bash
# Development
pnpm dev                    # Start development
pnpm build                  # Build all packages
pnpm test                   # Run tests
pnpm test:watch             # Watch mode
pnpm type-check            # TypeScript check

# Documentation
pnpm docs:dev              # Start docs site
pnpm docs:build            # Build docs

# Release
pnpm changeset             # Create changeset
pnpm changeset version     # Bump versions
pnpm changeset publish     # Publish to NPM
```

---

## Key Differences from Vaul

| Aspect | Vaul | Our Package |
|--------|------|-------------|
| **State Management** | Refs everywhere | State machine |
| **Gestures** | Custom logic | @use-gesture |
| **Animation** | CSS + inline | Framer Motion |
| **Platform** | Ad-hoc hacks | Adapter pattern |
| **Testing** | E2E only | Unit + Integration + E2E |
| **Bundle** | 15kb | 12kb core, tree-shakeable |
| **Maintenance** | Unmaintained | Active |
| **TypeScript** | Good | Excellent |
| **Documentation** | Minimal | Comprehensive |

---

## Success Metrics

### Technical
- ✅ Bundle size < 12kb (core)
- ✅ 90%+ test coverage
- ✅ Lighthouse accessibility: 100
- ✅ 0 runtime errors in console
- ✅ 60fps animations

### Adoption
- 🎯 100 GitHub stars (Month 1)
- 🎯 1,000 GitHub stars (Month 6)
- 🎯 10,000 NPM downloads/month (Month 3)
- 🎯 50,000 NPM downloads/month (Month 12)

### Community
- 🎯 Active Discord/GitHub Discussions
- 🎯 Regular updates (bi-weekly)
- 🎯 Issue response time < 48 hours
- 🎯 PR review time < 7 days

---

## Resources

- [React Native Bottom Sheet](https://gorhom.dev/react-native-bottom-sheet/) - Inspiration
- [@use-gesture/react](https://use-gesture.netlify.app/) - Gesture handling
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [XState](https://xstate.js.org/) - State machines
- [Vitest](https://vitest.dev/) - Testing
- [VitePress](https://vitepress.dev/) - Documentation

**Next Steps**: Start with Phase 1, Day 1 setup and work through systematically!


