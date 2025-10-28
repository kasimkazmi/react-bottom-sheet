// Main components
export { SheetRoot } from './components/SheetRoot';
export { SheetContent } from './components/SheetContent';
export { SheetOverlay } from './components/SheetOverlay';
export { SheetTrigger } from './components/SheetTrigger';
export { SheetPortal } from './components/SheetPortal';

// Context and hooks
export { useSheetContext } from './components/SheetContext';
export { useSheetState } from './hooks/useSheetState';

// Types
export type {
  SheetState,
  SheetEvent,
  SheetContext,
  SheetDirection,
  SheetConfig,
  SheetActions,
  SheetRefs,
  SheetContextValue,
  PlatformAdapter,
  Platform,
} from './types';

// Platform adapters
export { createPlatformAdapter } from './platform/factory';
export { detectPlatform } from './platform/detection';

// State management
export { sheetReducer } from './state/reducer';

// Main Sheet component with compound pattern
import { SheetRoot } from './components/SheetRoot';
import { SheetContent } from './components/SheetContent';
import { SheetOverlay } from './components/SheetOverlay';
import { SheetTrigger } from './components/SheetTrigger';
import { SheetPortal } from './components/SheetPortal';

export const Sheet = {
  Root: SheetRoot,
  Content: SheetContent,
  Overlay: SheetOverlay,
  Trigger: SheetTrigger,
  Portal: SheetPortal,
};

