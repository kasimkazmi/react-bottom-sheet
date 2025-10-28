import { SheetState, SheetEvent, SheetContext } from '../types';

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

    case 'SNAP_TO':
      if (state.status === 'open' || state.status === 'dragging') {
        return { 
          status: 'snapping', 
          targetPoint: event.point, 
          progress: 0 
        };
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
  if (context.snapPoints.length === 0) {
    return context.activeSnapPoint;
  }

  // Find closest snap point based on current position
  const currentPosition = context.activeSnapPoint || 0;
  
  return context.snapPoints.reduce((closest, point) => {
    return Math.abs(point - currentPosition) < 
           Math.abs(closest - currentPosition)
      ? point
      : closest;
  });
}

