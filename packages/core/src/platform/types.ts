export interface PlatformAdapter {
  name: string;
  preventScroll(): () => void;
  handleKeyboard(): () => void;
  fixPosition(): () => void;
  optimizePerformance(): void;
}

export type Platform = 'ios' | 'android' | 'desktop';

