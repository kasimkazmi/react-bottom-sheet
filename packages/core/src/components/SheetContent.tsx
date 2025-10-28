'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useDrag } from '@use-gesture/react';
import { useSheetContext } from './SheetContext';

export interface SheetContentProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  'data-testid'?: string;
}

export function SheetContent({ 
  children, 
  className,
  style,
  'data-testid': dataTestId
}: SheetContentProps) {
  const { state, actions, config, refs } = useSheetContext();
  
  const bind = useDrag(
    ({ movement: [, my], velocity: [, vy], last, first }) => {
      if (first) {
        actions.startDrag();
        return;
      }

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

  const gestureProps = bind();

  return (
    <motion.div
      ref={refs.contentRef}
      {...(gestureProps as any)}
      className={className}
      style={{
        position: 'fixed',
        ...getPositionStyles(config.direction),
        touchAction: 'none',
        zIndex: 50,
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
      data-testid={dataTestId}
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
    default:
      return { bottom: 0, left: 0, right: 0 };
  }
}

SheetContent.displayName = 'Sheet.Content';
