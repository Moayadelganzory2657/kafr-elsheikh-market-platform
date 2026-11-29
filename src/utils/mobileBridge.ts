import { Capacitor, PluginListenerHandle } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { App as CapApp } from '@capacitor/app';
import { Network, ConnectionStatus } from '@capacitor/network';

export interface MobileBridgeOptions {
  onBackButton?: () => void;
  onNetworkChange?: (status: ConnectionStatus) => void;
}

export interface MobileBridgeHandle {
  cleanup: () => void;
}

/**
 * Checks whether the application is running inside a native mobile container (Android/iOS).
 * Always returns false in desktop and mobile web browsers.
 */
export const isNative = (): boolean => {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
};

/**
 * Safely sets the native status bar style and background color matching the dark platform theme.
 * Safely no-ops in web environments.
 */
export const setupStatusBar = async (): Promise<void> => {
  if (!isNative()) return;

  try {
    // Style.Dark indicates light text for dark background
    await StatusBar.setStyle({ style: Style.Dark });
    await StatusBar.setBackgroundColor({ color: '#0B0F17' });
  } catch (error) {
    // Gracefully handle any plugin issues without breaking the app
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[mobileBridge] Failed to configure native status bar:', error);
    }
  }
};

/**
 * Initializes mobile native platform features when running inside a native container.
 * In desktop or mobile web browsers, safely no-ops with zero console spam or exceptions.
 * 
 * Features enabled on native platforms:
 * 1. Status bar dark styling and theme background (#0B0F17).
 * 2. Android hardware back-button listener for navigation and exit management.
 * 3. Network connectivity status monitor for offline resilience.
 *
 * @returns Cleanup function or MobileBridgeHandle for idempotent tear-down.
 */
export const initializeMobileApp = (options?: MobileBridgeOptions): MobileBridgeHandle => {
  const handles: (PluginListenerHandle | { remove: () => void })[] = [];

  // Guard: if web browser, safely no-op
  if (!isNative()) {
    return {
      cleanup: () => {
        // Safe no-op for web
      },
    };
  }

  // Configure Status Bar asynchronously
  setupStatusBar().catch(() => {
    // Already guarded internally
  });

  // Listen to Android hardware back button
  try {
    CapApp.addListener('backButton', ({ canGoBack }) => {
      if (options?.onBackButton) {
        options.onBackButton();
      } else if (canGoBack) {
        window.history.back();
      } else {
        // If at the root/beginning, exit app or stay safe
        CapApp.exitApp();
      }
    }).then((handle) => {
      handles.push(handle);
    }).catch(() => {
      // Ignored
    });
  } catch {
    // Guarded
  }

  // Listen to network status changes
  try {
    Network.addListener('networkStatusChange', (status: ConnectionStatus) => {
      if (options?.onNetworkChange) {
        options.onNetworkChange(status);
      }
    }).then((handle) => {
      handles.push(handle);
    }).catch(() => {
      // Ignored
    });
  } catch {
    // Guarded
  }

  return {
    cleanup: () => {
      handles.forEach((handle) => {
        try {
          handle.remove();
        } catch {
          // Guarded
        }
      });
      handles.length = 0;
    },
  };
};

/**
 * Utility to inspect initial network status.
 * Returns connected by default if in web or if plugin query fails.
 */
export const getNetworkStatus = async (): Promise<ConnectionStatus> => {
  if (!isNative()) {
    return {
      connected: typeof navigator !== 'undefined' ? navigator.onLine : true,
      connectionType: 'unknown',
    };
  }

  try {
    return await Network.getStatus();
  } catch {
    return {
      connected: true,
      connectionType: 'unknown',
    };
  }
};
