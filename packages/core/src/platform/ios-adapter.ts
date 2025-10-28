import { PlatformAdapter } from './types';

export class IOSAdapter implements PlatformAdapter {
  name = 'ios';
  private scrollY = 0;

  preventScroll() {
    // Store scroll position
    this.scrollY = window.scrollY;
    
    // Set body to fixed position
    document.body.style.position = 'fixed';
    document.body.style.top = `-${this.scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';

    return () => {
      // Restore scroll position
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      window.scrollTo(0, this.scrollY);
    };
  }

  handleKeyboard() {
    let keyboardHeight = 0;

    const handleResize = () => {
      if (!window.visualViewport) return;
      
      const newKeyboardHeight = 
        window.innerHeight - window.visualViewport.height;
      
      if (Math.abs(newKeyboardHeight - keyboardHeight) > 100) {
        keyboardHeight = newKeyboardHeight;
        // Dispatch custom event
        window.dispatchEvent(
          new CustomEvent('sheet:keyboard-change', {
            detail: { height: keyboardHeight }
          })
        );
      }
    };

    window.visualViewport?.addEventListener('resize', handleResize);

    return () => {
      window.visualViewport?.removeEventListener('resize', handleResize);
    };
  }

  fixPosition() {
    // iOS-specific position fixes
    return () => {};
  }

  optimizePerformance() {
    // Add CSS optimizations
    document.documentElement.style.setProperty(
      '-webkit-overflow-scrolling',
      'touch'
    );
  }
}

