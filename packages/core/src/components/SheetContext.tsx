import React, { createContext, useContext } from 'react';
import { SheetContextValue } from '../types';

const SheetContext = createContext<SheetContextValue | null>(null);

export function useSheetContext() {
  const context = useContext(SheetContext);
  if (!context) {
    throw new Error('useSheetContext must be used within Sheet.Root');
  }
  return context;
}

export { SheetContext };

