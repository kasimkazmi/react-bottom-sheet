import { PlatformAdapter } from './types';

export class AndroidAdapter implements PlatformAdapter {
  name = 'android';

  preventScroll() {
    // Android scroll prevention
    const originalOverflow = document.body.style.overflow;
    const originalPosition = document.body.style.position;
    
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.position = originalPosition;
      document.body.style.width = '';
    };
  }

  handleKeyboard() {
    let keyboardHeight = 0;

    const handleResize = () => {
      const newKeyboardHeight = window.innerHeight - document.documentElement.clientHeight;
      
      if (Math.abs(newKeyboardHeight - keyboardHeight) > 100) {
        keyboardHeight = newKeyboardHeight;
        window.dispatchEvent(
          new CustomEvent('sheet:keyboard-change', {
            detail: { height: keyboardHeight }
          })
        );
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }

  fixPosition() {
    // Android-specific position fixes
    return () => {};
  }

  optimizePerformance() {
    // Android performance optimizations
    document.documentElement.style.setProperty(
      'touch-action',
      'manipulation'
    );
  }
}

