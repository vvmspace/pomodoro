export class NotificationManager {
  private enabled: boolean = true;
  private permission: NotificationPermission = 'default';

  constructor() {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      this.permission = Notification.permission;
    }
  }

  async requestPermission(): Promise<boolean> {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return false;
    }

    if (this.permission === 'granted') {
      return true;
    }

    if (this.permission === 'denied') {
      return false;
    }

    try {
      const permission = await Notification.requestPermission();
      this.permission = permission;
      return permission === 'granted';
    } catch (e) {
      console.error('Failed to request notification permission:', e);
      return false;
    }
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  async notify(title: string, options?: NotificationOptions): Promise<void> {
    if (!this.enabled || this.permission !== 'granted') {
      return;
    }

    if (typeof window === 'undefined' || !('Notification' in window)) {
      return;
    }

    try {
      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.ready;
        await registration.showNotification(title, {
          badge: '/icon-192.png',
          icon: '/icon-192.png',
          ...options,
        });
      } else {
        new Notification(title, {
          icon: '/icon-192.png',
          ...options,
        });
      }
    } catch (e) {
      console.error('Failed to show notification:', e);
    }
  }

  getPermission(): NotificationPermission {
    return this.permission;
  }
}

