import * as react_jsx_runtime from 'react/jsx-runtime';
import React$1 from 'react';

type SheetState = {
    status: 'closed';
} | {
    status: 'opening';
    progress: number;
} | {
    status: 'open';
    snapPoint: number | null;
} | {
    status: 'dragging';
    distance: number;
    velocity: number;
} | {
    status: 'snapping';
    targetPoint: number;
    progress: number;
} | {
    status: 'closing';
    progress: number;
};
type SheetEvent = {
    type: 'OPEN';
    snapPoint?: number;
} | {
    type: 'CLOSE';
} | {
    type: 'DRAG_START';
} | {
    type: 'DRAG_UPDATE';
    distance: number;
    velocity: number;
} | {
    type: 'DRAG_END';
    velocity: number;
} | {
    type: 'SNAP_TO';
    point: number;
} | {
    type: 'ANIMATION_COMPLETE';
};
interface SheetContext {
    snapPoints: number[];
    activeSnapPoint: number | null;
    dismissible: boolean;
    velocity: number;
    dragDistance: number;
}
type SheetDirection = 'bottom' | 'top' | 'left' | 'right';
interface SheetConfig {
    direction: SheetDirection;
    snapPoints?: (number | string)[];
    dismissible: boolean;
    modal: boolean;
    closeThreshold?: number;
}
interface SheetActions {
    open: (snapPoint?: number) => void;
    close: () => void;
    startDrag: () => void;
    updateDrag: (distance: number, velocity: number) => void;
    endDrag: (velocity: number) => void;
    snapTo: (point: number) => void;
}
interface SheetRefs {
    contentRef: React.RefObject<HTMLDivElement>;
    overlayRef: React.RefObject<HTMLDivElement>;
}
interface SheetContextValue {
    state: SheetState;
    actions: SheetActions;
    config: SheetConfig;
    refs: SheetRefs;
}
interface PlatformAdapter$1 {
    name: string;
    preventScroll(): () => void;
    handleKeyboard(): () => void;
    fixPosition(): () => void;
    optimizePerformance(): void;
}
type Platform$1 = 'ios' | 'android' | 'desktop';

interface SheetRootProps {
    children: React$1.ReactNode;
    /** Control open state */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    defaultOpen?: boolean;
    /** Direction */
    direction?: SheetDirection;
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
declare function SheetRoot({ children, open: controlledOpen, onOpenChange, defaultOpen, direction, snapPoints, activeSnapPoint, onSnapPointChange, dismissible, modal, onClose, onOpen, onDrag, }: SheetRootProps): react_jsx_runtime.JSX.Element;
declare namespace SheetRoot {
    var displayName: string;
}

interface SheetContentProps {
    children: React$1.ReactNode;
    className?: string;
    style?: React$1.CSSProperties;
    'data-testid'?: string;
}
declare function SheetContent({ children, className, style, 'data-testid': dataTestId }: SheetContentProps): react_jsx_runtime.JSX.Element;
declare namespace SheetContent {
    var displayName: string;
}

interface SheetOverlayProps {
    className?: string;
    style?: React$1.CSSProperties;
    onClick?: () => void;
}
declare function SheetOverlay({ className, style, onClick }: SheetOverlayProps): react_jsx_runtime.JSX.Element;
declare namespace SheetOverlay {
    var displayName: string;
}

interface SheetTriggerProps {
    children: React$1.ReactNode;
    asChild?: boolean;
    className?: string;
    style?: React$1.CSSProperties;
    'data-testid'?: string;
}
declare function SheetTrigger({ children, asChild, className, style, 'data-testid': dataTestId }: SheetTriggerProps): react_jsx_runtime.JSX.Element;
declare namespace SheetTrigger {
    var displayName: string;
}

interface SheetPortalProps {
    children: React$1.ReactNode;
    container?: Element | null;
}
declare function SheetPortal({ children, container }: SheetPortalProps): React$1.ReactPortal | null;
declare namespace SheetPortal {
    var displayName: string;
}

declare function useSheetContext(): SheetContextValue;

declare function useSheetState(initialContext: Partial<SheetContext>): {
    state: SheetState;
    actions: SheetActions;
    completeAnimation: () => void;
};

interface PlatformAdapter {
    name: string;
    preventScroll(): () => void;
    handleKeyboard(): () => void;
    fixPosition(): () => void;
    optimizePerformance(): void;
}
type Platform = 'ios' | 'android' | 'desktop';

declare function createPlatformAdapter(): PlatformAdapter;

declare function detectPlatform(): Platform;

declare function sheetReducer(state: SheetState, event: SheetEvent, context: SheetContext): SheetState;

declare const Sheet: {
    Root: typeof SheetRoot;
    Content: typeof SheetContent;
    Overlay: typeof SheetOverlay;
    Trigger: typeof SheetTrigger;
    Portal: typeof SheetPortal;
};

export { type Platform$1 as Platform, type PlatformAdapter$1 as PlatformAdapter, Sheet, type SheetActions, type SheetConfig, SheetContent, type SheetContext, type SheetContextValue, type SheetDirection, type SheetEvent, SheetOverlay, SheetPortal, type SheetRefs, SheetRoot, type SheetState, SheetTrigger, createPlatformAdapter, detectPlatform, sheetReducer, useSheetContext, useSheetState };
