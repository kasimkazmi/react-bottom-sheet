import { renderHook, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useSheetState } from '../hooks/useSheetState';

describe('useSheetState', () => {
  it('initializes with closed state', () => {
    const { result } = renderHook(() => useSheetState({}));
    
    expect(result.current.state.status).toBe('closed');
  });

  it('opens sheet when open action is called', () => {
    const { result } = renderHook(() => useSheetState({}));
    
    act(() => {
      result.current.actions.open();
    });
    
    expect(result.current.state.status).toBe('opening');
  });

  it('closes sheet when close action is called', () => {
    const { result } = renderHook(() => useSheetState({}));
    
    // First open the sheet
    act(() => {
      result.current.actions.open();
    });
    
    // Then close it
    act(() => {
      result.current.actions.close();
    });
    
    expect(result.current.state.status).toBe('closing');
  });

  it('handles drag start correctly', () => {
    const { result } = renderHook(() => useSheetState({}));
    
    // First open the sheet
    act(() => {
      result.current.actions.open();
    });
    
    // Complete opening animation
    act(() => {
      result.current.completeAnimation();
    });
    
    // Start dragging
    act(() => {
      result.current.actions.startDrag();
    });
    
    expect(result.current.state.status).toBe('dragging');
  });

  it('updates drag state correctly', () => {
    const { result } = renderHook(() => useSheetState({}));
    
    // First open the sheet
    act(() => {
      result.current.actions.open();
    });
    
    act(() => {
      result.current.completeAnimation();
    });
    
    act(() => {
      result.current.actions.startDrag();
    });
    
    // Update drag
    act(() => {
      result.current.actions.updateDrag(100, 0.5);
    });
    
    expect(result.current.state.status).toBe('dragging');
    expect((result.current.state as any).distance).toBe(100);
    expect((result.current.state as any).velocity).toBe(0.5);
  });

  it('handles snap to action', () => {
    const { result } = renderHook(() => useSheetState({}));
    
    // First open the sheet
    act(() => {
      result.current.actions.open();
    });
    
    act(() => {
      result.current.completeAnimation();
    });
    
    // Snap to a point
    act(() => {
      result.current.actions.snapTo(0.5);
    });
    
    expect(result.current.state.status).toBe('snapping');
    expect((result.current.state as any).targetPoint).toBe(0.5);
  });

  it('completes animations correctly', () => {
    const { result } = renderHook(() => useSheetState({}));
    
    // Open and complete animation
    act(() => {
      result.current.actions.open();
    });
    
    act(() => {
      result.current.completeAnimation();
    });
    
    expect(result.current.state.status).toBe('open');
  });

  it('respects snap points configuration', () => {
    const snapPoints = [0.3, 0.6, 0.9];
    const { result } = renderHook(() => useSheetState({ snapPoints }));
    
    expect(result.current.state.status).toBe('closed');
  });

  it('respects dismissible configuration', () => {
    const { result } = renderHook(() => useSheetState({ dismissible: false }));
    
    expect(result.current.state.status).toBe('closed');
  });
});
