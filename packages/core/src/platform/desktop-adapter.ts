import { PlatformAdapter } from './types';

export class DesktopAdapter implements PlatformAdapter {
  name = 'desktop';

  preventScroll() {
    // Desktop scroll prevention
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }

  handleKeyboard() {
    // Desktop keyboard handling
    return () => {};
  }

  fixPosition() {
    // Desktop position fixes
    return () => {};
  }

  optimizePerformance() {
    // Desktop performance optimizations
    // No specific optimizations needed for desktop
  }
}

