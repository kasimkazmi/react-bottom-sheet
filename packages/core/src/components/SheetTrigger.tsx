'use client';

import React from 'react';
import { useSheetContext } from './SheetContext';

export interface SheetTriggerProps {
  children: React.ReactNode;
  asChild?: boolean;
  className?: string;
  style?: React.CSSProperties;
  'data-testid'?: string;
}

export function SheetTrigger({ 
  children, 
  asChild = false,
  className,
  style,
  'data-testid': dataTestId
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
      'data-testid': dataTestId,
    });
  }

  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={handleClick}
      data-testid={dataTestId}
      data-sheet-trigger=""
    >
      {children}
    </button>
  );
}

SheetTrigger.displayName = 'Sheet.Trigger';

