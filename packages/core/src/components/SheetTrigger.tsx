'use client';

import React from 'react';
import { useSheetContext } from './SheetContext';

export interface SheetTriggerProps {
  children: React.ReactNode;
  asChild?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function SheetTrigger({ 
  children, 
  asChild = false,
  className,
  style 
}: SheetTriggerProps) {
  const { actions } = useSheetContext();

  const handleClick = () => {
    actions.open();
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      onClick: handleClick,
      className: `${children.props.className || ''} ${className || ''}`.trim(),
      style: { ...children.props.style, ...style },
    });
  }

  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={handleClick}
      data-sheet-trigger=""
    >
      {children}
    </button>
  );
}

SheetTrigger.displayName = 'Sheet.Trigger';

