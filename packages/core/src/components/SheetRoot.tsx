'use client';

import React, { useRef, useEffect } from 'react';
import { SheetContext } from './SheetContext';
import { useSheetState } from '../hooks/useSheetState';
import { createPlatformAdapter } from '../platform/factory';
import { SheetDirection, SheetState } from '../types';

export interface SheetRootProps {
  children: React.ReactNode;
  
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
  const platformAdapter = useRef(createPlatformAdapter());

  const { state, actions, completeAnimation } = useSheetState({
    snapPoints: snapPoints?.map(parseSnapPoint) ?? [],
    activeSnapPoint: activeSnapPoint ? parseSnapPoint(activeSnapPoint) : null,
    dismissible,
  });

  // Handle controlled state
  useEffect(() => {
    if (controlledOpen !== undefined) {
      if (controlledOpen && state.status === 'closed') {
        actions.open();
      } else if (!controlledOpen && state.status !== 'closed') {
        actions.close();
      }
    }
  }, [controlledOpen, state.status, actions]);

  // Handle callbacks
  const prevStatusRef = useRef<SheetState['status']>('closed');
  useEffect(() => {
    const currentStatus = state.status;
    const prevStatus = prevStatusRef.current;
    
    if ((currentStatus === 'opening' || currentStatus === 'open') && prevStatus === 'closed') {
      onOpen?.();
      onOpenChange?.(true);
    } else if (currentStatus === 'closed' && prevStatus !== 'closed') {
      onClose?.();
      onOpenChange?.(false);
    }
    
    prevStatusRef.current = currentStatus;
  }, [state.status, onOpen, onClose, onOpenChange]);

  // Handle drag callbacks
  useEffect(() => {
    if (state.status === 'dragging') {
      onDrag?.(state.distance, state.velocity);
    }
  }, [state.status, onDrag]);

  // Handle snap point changes
  useEffect(() => {
    if (state.status === 'open' && 'snapPoint' in state && state.snapPoint !== null) {
      onSnapPointChange?.(state.snapPoint);
    }
  }, [state.status, onSnapPointChange]);

  // Platform-specific optimizations
  useEffect(() => {
    if (state.status !== 'closed') {
      platformAdapter.current.optimizePerformance();
    }
  }, [state.status]);

  const contextValue = {
    state,
    actions,
    config: {
      direction,
      snapPoints: snapPoints?.map(parseSnapPoint) ?? [],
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
