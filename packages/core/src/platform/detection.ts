import { Platform } from './types';

export function detectPlatform(): Platform {
  if (typeof window === 'undefined') return 'desktop';
  
  const ua = window.navigator.userAgent;
  
  if (/iPhone|iPad|iPod/i.test(ua)) {
    return 'ios';
  }
  
  if (/Android/i.test(ua)) {
    return 'android';
  }
  
  return 'desktop';
}

