'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useSheetContext } from './SheetContext';

export interface SheetOverlayProps {
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export function SheetOverlay({ 
  className,
  style,
  onClick 
}: SheetOverlayProps) {
  const { state, actions, config, refs } = useSheetContext();
  
  const isOpen = state.status !== 'closed';

  const handleClick = () => {
    if (config.dismissible) {
      actions.close();
      onClick?.();
    }
  };

  return (
    <motion.div
      ref={refs.overlayRef}
      className={className}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        zIndex: 40,
        ...style,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: isOpen ? 1 : 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={handleClick}
      data-sheet-overlay=""
      data-sheet-state={isOpen ? 'open' : 'closed'}
    />
  );
}

SheetOverlay.displayName = 'Sheet.Overlay';

