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

export type SheetDirection = 'bottom' | 'top' | 'left' | 'right';

export interface SheetConfig {
  direction: SheetDirection;
  snapPoints?: (number | string)[];
  dismissible: boolean;
  modal: boolean;
  closeThreshold?: number;
}

export interface SheetActions {
  open: (snapPoint?: number) => void;
  close: () => void;
  startDrag: () => void;
  updateDrag: (distance: number, velocity: number) => void;
  endDrag: (velocity: number) => void;
  snapTo: (point: number) => void;
}

export interface SheetRefs {
  contentRef: React.RefObject<HTMLDivElement>;
  overlayRef: React.RefObject<HTMLDivElement>;
}

export interface SheetContextValue {
  state: SheetState;
  actions: SheetActions;
  config: SheetConfig;
  refs: SheetRefs;
}

export interface PlatformAdapter {
  name: string;
  preventScroll(): () => void;
  handleKeyboard(): () => void;
  fixPosition(): () => void;
  optimizePerformance(): void;
}

export type Platform = 'ios' | 'android' | 'desktop';

