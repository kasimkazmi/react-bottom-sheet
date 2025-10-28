import { describe, it, expect } from 'vitest';
import { sheetReducer } from '../state/reducer';
import { SheetState, SheetEvent, SheetContext } from '../types';

describe('sheetReducer', () => {
  const mockContext: SheetContext = {
    snapPoints: [0.3, 0.6, 0.9],
    activeSnapPoint: 0.6,
    dismissible: true,
    velocity: 0,
    dragDistance: 0,
  };

  it('handles OPEN event from closed state', () => {
    const initialState: SheetState = { status: 'closed' };
    const event: SheetEvent = { type: 'OPEN' };
    
    const newState = sheetReducer(initialState, event, mockContext);
    
    expect(newState.status).toBe('opening');
    expect(newState.progress).toBe(0);
  });

  it('ignores OPEN event when already open', () => {
    const initialState: SheetState = { status: 'open', snapPoint: 0.6 };
    const event: SheetEvent = { type: 'OPEN' };
    
    const newState = sheetReducer(initialState, event, mockContext);
    
    expect(newState).toBe(initialState);
  });

  it('handles DRAG_START event from open state', () => {
    const initialState: SheetState = { status: 'open', snapPoint: 0.6 };
    const event: SheetEvent = { type: 'DRAG_START' };
    
    const newState = sheetReducer(initialState, event, mockContext);
    
    expect(newState.status).toBe('dragging');
    expect(newState.distance).toBe(0);
    expect(newState.velocity).toBe(0);
  });

  it('handles DRAG_UPDATE event', () => {
    const initialState: SheetState = { 
      status: 'dragging', 
      distance: 50, 
      velocity: 0.2 
    };
    const event: SheetEvent = { 
      type: 'DRAG_UPDATE', 
      distance: 100, 
      velocity: 0.5 
    };
    
    const newState = sheetReducer(initialState, event, mockContext);
    
    expect(newState.status).toBe('dragging');
    expect(newState.distance).toBe(100);
    expect(newState.velocity).toBe(0.5);
  });

  it('handles DRAG_END with high velocity (should dismiss)', () => {
    const initialState: SheetState = { 
      status: 'dragging', 
      distance: 100, 
      velocity: -0.5 
    };
    const event: SheetEvent = { 
      type: 'DRAG_END', 
      velocity: -0.5 
    };
    
    const newState = sheetReducer(initialState, event, mockContext);
    
    expect(newState.status).toBe('closing');
    expect(newState.progress).toBe(0);
  });

  it('handles DRAG_END with low velocity (should snap)', () => {
    const initialState: SheetState = { 
      status: 'dragging', 
      distance: 50, 
      velocity: -0.1 
    };
    const event: SheetEvent = { 
      type: 'DRAG_END', 
      velocity: -0.1 
    };
    
    const newState = sheetReducer(initialState, event, mockContext);
    
    expect(newState.status).toBe('snapping');
    expect(newState.targetPoint).toBeDefined();
  });

  it('handles SNAP_TO event', () => {
    const initialState: SheetState = { status: 'open', snapPoint: 0.6 };
    const event: SheetEvent = { type: 'SNAP_TO', point: 0.3 };
    
    const newState = sheetReducer(initialState, event, mockContext);
    
    expect(newState.status).toBe('snapping');
    expect(newState.targetPoint).toBe(0.3);
  });

  it('handles ANIMATION_COMPLETE for opening', () => {
    const initialState: SheetState = { status: 'opening', progress: 0 };
    const event: SheetEvent = { type: 'ANIMATION_COMPLETE' };
    
    const newState = sheetReducer(initialState, event, mockContext);
    
    expect(newState.status).toBe('open');
    expect(newState.snapPoint).toBe(0.6);
  });

  it('handles ANIMATION_COMPLETE for snapping', () => {
    const initialState: SheetState = { 
      status: 'snapping', 
      targetPoint: 0.3, 
      progress: 0 
    };
    const event: SheetEvent = { type: 'ANIMATION_COMPLETE' };
    
    const newState = sheetReducer(initialState, event, mockContext);
    
    expect(newState.status).toBe('open');
    expect(newState.snapPoint).toBe(0.3);
  });

  it('handles ANIMATION_COMPLETE for closing', () => {
    const initialState: SheetState = { status: 'closing', progress: 0 };
    const event: SheetEvent = { type: 'ANIMATION_COMPLETE' };
    
    const newState = sheetReducer(initialState, event, mockContext);
    
    expect(newState.status).toBe('closed');
  });

  it('handles CLOSE event', () => {
    const initialState: SheetState = { status: 'open', snapPoint: 0.6 };
    const event: SheetEvent = { type: 'CLOSE' };
    
    const newState = sheetReducer(initialState, event, mockContext);
    
    expect(newState.status).toBe('closing');
    expect(newState.progress).toBe(0);
  });

  it('ignores CLOSE event when already closed', () => {
    const initialState: SheetState = { status: 'closed' };
    const event: SheetEvent = { type: 'CLOSE' };
    
    const newState = sheetReducer(initialState, event, mockContext);
    
    expect(newState).toBe(initialState);
  });

  it('respects dismissible configuration', () => {
    const nonDismissibleContext: SheetContext = {
      ...mockContext,
      dismissible: false,
    };
    
    const initialState: SheetState = { 
      status: 'dragging', 
      distance: 100, 
      velocity: -0.5 
    };
    const event: SheetEvent = { 
      type: 'DRAG_END', 
      velocity: -0.5 
    };
    
    const newState = sheetReducer(initialState, event, nonDismissibleContext);
    
    // Should snap instead of close when not dismissible
    expect(newState.status).toBe('snapping');
  });
});
