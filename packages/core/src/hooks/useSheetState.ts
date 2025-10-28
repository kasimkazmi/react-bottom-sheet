import { useReducer, useCallback, useRef, useEffect } from 'react';
import { sheetReducer } from '../state/reducer';
import { SheetState, SheetEvent, SheetContext, SheetActions } from '../types';

export function useSheetState(initialContext: Partial<SheetContext>) {
  const contextRef = useRef<SheetContext>({
    snapPoints: initialContext.snapPoints ?? [],
    activeSnapPoint: initialContext.activeSnapPoint ?? null,
    dismissible: initialContext.dismissible ?? true,
    velocity: 0,
    dragDistance: 0,
  });

  // Update context ref when props change
  useEffect(() => {
    contextRef.current = {
      snapPoints: initialContext.snapPoints ?? [],
      activeSnapPoint: initialContext.activeSnapPoint ?? null,
      dismissible: initialContext.dismissible ?? true,
      velocity: contextRef.current.velocity,
      dragDistance: contextRef.current.dragDistance,
    };
  }, [initialContext.snapPoints, initialContext.activeSnapPoint, initialContext.dismissible]);

  const [state, dispatch] = useReducer(
    (state: SheetState, event: SheetEvent) => 
      sheetReducer(state, event, contextRef.current),
    { status: 'closed' }
  );

  const open = useCallback((snapPoint?: number) => {
    if (snapPoint !== undefined) {
      dispatch({ type: 'OPEN', snapPoint });
    } else {
      dispatch({ type: 'OPEN' });
    }
  }, []);

  const close = useCallback(() => {
    dispatch({ type: 'CLOSE' });
  }, []);

  const startDrag = useCallback(() => {
    dispatch({ type: 'DRAG_START' });
  }, []);

  const updateDrag = useCallback((distance: number, velocity: number) => {
    // Update context with current drag data
    contextRef.current.velocity = velocity;
    contextRef.current.dragDistance = distance;
    dispatch({ type: 'DRAG_UPDATE', distance, velocity });
  }, []);

  const endDrag = useCallback((velocity: number) => {
    contextRef.current.velocity = velocity;
    dispatch({ type: 'DRAG_END', velocity });
  }, []);

  const snapTo = useCallback((point: number) => {
    dispatch({ type: 'SNAP_TO', point });
  }, []);

  const completeAnimation = useCallback(() => {
    dispatch({ type: 'ANIMATION_COMPLETE' });
  }, []);

  const actions: SheetActions = {
    open,
    close,
    startDrag,
    updateDrag,
    endDrag,
    snapTo,
  };

  return {
    state,
    actions,
    completeAnimation,
  };
}

