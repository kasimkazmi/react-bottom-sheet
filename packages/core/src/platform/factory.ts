import { PlatformAdapter, Platform } from './types';
import { detectPlatform } from './detection';
import { IOSAdapter } from './ios-adapter';
import { AndroidAdapter } from './android-adapter';
import { DesktopAdapter } from './desktop-adapter';

export function createPlatformAdapter(): PlatformAdapter {
  const platform = detectPlatform();
  
  switch (platform) {
    case 'ios':
      return new IOSAdapter();
    case 'android':
      return new AndroidAdapter();
    case 'desktop':
      return new DesktopAdapter();
    default:
      return new DesktopAdapter();
  }
}

