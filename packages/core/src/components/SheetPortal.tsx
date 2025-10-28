'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useSheetContext } from './SheetContext';

export interface SheetPortalProps {
  children: React.ReactNode;
  container?: Element | null;
}

export function SheetPortal({ 
  children, 
  container 
}: SheetPortalProps) {
  const { state } = useSheetContext();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const portalContainer = container || document.body;
  const isOpen = state.status !== 'closed';

  if (!isOpen) {
    return null;
  }

  return createPortal(children, portalContainer);
}

SheetPortal.displayName = 'Sheet.Portal';

